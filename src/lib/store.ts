'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  CellPosition,
  Clash,
  Day,
  HistorySnapshot,
  TimeSlot,
  TimetableData,
  TimetableEntry,
  ALL_DAYS,
} from './types';
import { cellKey, generateId, parseCellKey } from './utils';
import {
  COURSES,
  OFFERINGS,
  getCourse,
  getOffering,
  getLabForCourse,
  getOfferingsForCourse,
  STANDARD_TIME_SLOTS,
} from './courseData';

const MAX_HISTORY = 50;

interface TimetableState {
  // ─── Course Selection (subject-first workflow) ───
  selectedCourseIds: string[];
  chosenOfferings: Record<string, string>; // courseId -> offeringId
  clashes: Clash[];

  // ─── Timetable ───
  currentTimetable: TimetableData | null;
  savedTimetables: TimetableData[];

  // ─── History ───
  history: HistorySnapshot[];
  historyIndex: number;

  // ─── UI ───
  selectedCell: CellPosition | null;
  showInspector: boolean;
  clipboard: TimetableEntry | null;

  // ─── Course Selection Actions ───
  toggleCourse: (courseId: string) => void;
  chooseOffering: (courseId: string, offeringId: string) => void;
  removeOffering: (courseId: string) => void;
  buildTimetableFromSelections: () => void;

  // ─── Timetable Actions ───
  selectCell: (pos: CellPosition | null) => void;
  setEntry: (day: string, slotIndex: number, entry: TimetableEntry) => void;
  clearEntry: (day: string, slotIndex: number) => void;
  updateSectionName: (name: string) => void;

  // ─── Undo/Redo ───
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;

  // ─── Clipboard ───
  copyEntry: () => void;
  pasteEntry: () => void;

  // ─── Inspector ───
  toggleInspector: () => void;

  // ─── Persistence ───
  saveTimetable: () => void;
  deleteSavedTimetable: (id: string) => void;

  // ─── Import/Export ───
  importTimetable: (data: TimetableData) => void;
  loadTimetable: (data: TimetableData) => void;

  // ─── Hydration ───
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

function detectClashes(chosenOfferings: Record<string, string>): Clash[] {
  const clashes: Clash[] = [];
  const offeringIds = Object.values(chosenOfferings);

  const slotMap: Record<string, { courseId: string; offeringId: string }[]> = {};

  for (const offeringId of offeringIds) {
    const offering = getOffering(offeringId);
    if (!offering) continue;
    for (const entry of offering.schedule) {
      const key = `${entry.day}-${entry.slotIndex}`;
      if (!slotMap[key]) slotMap[key] = [];
      slotMap[key].push({ courseId: offering.courseId, offeringId });
    }
  }

  const seen = new Set<string>();
  for (const [key, occupants] of Object.entries(slotMap)) {
    if (occupants.length > 1) {
      for (let i = 0; i < occupants.length; i++) {
        for (let j = i + 1; j < occupants.length; j++) {
          const pairKey = [occupants[i].offeringId, occupants[j].offeringId].sort().join('|');
          if (seen.has(pairKey)) continue;
          seen.add(pairKey);
          const [dayStr, slotStr] = key.split('-');
          const c1 = getCourse(occupants[i].courseId);
          const c2 = getCourse(occupants[j].courseId);
          clashes.push({
            id: generateId(),
            courseId1: occupants[i].courseId,
            courseId2: occupants[j].courseId,
            offeringId1: occupants[i].offeringId,
            offeringId2: occupants[j].offeringId,
            day: dayStr as Day,
            slotIndex: parseInt(slotStr),
            message: `${c1?.shortName || 'Course'} and ${c2?.shortName || 'Course'} clash on ${dayStr} at Slot ${parseInt(slotStr) + 1}`,
          });
        }
      }
    }
  }

  return clashes;
}

/**
 * Build timetable entries from chosen offerings.
 * Merges consecutive same-day slots (labs) into single entries with slotSpan > 1.
 */
function buildEntriesFromOfferings(chosenOfferings: Record<string, string>): Record<string, TimetableEntry> {
  const entries: Record<string, TimetableEntry> = {};

  for (const [courseId, offeringId] of Object.entries(chosenOfferings)) {
    const offering = getOffering(offeringId);
    const course = getCourse(courseId);
    if (!offering || !course) continue;

    // Group schedule entries by day to detect consecutive slots
    const dayGroups: Record<string, typeof offering.schedule> = {};
    for (const sched of offering.schedule) {
      if (!dayGroups[sched.day]) dayGroups[sched.day] = [];
      dayGroups[sched.day].push(sched);
    }

    for (const dayEntries of Object.values(dayGroups)) {
      // Sort by slot index
      dayEntries.sort((a, b) => a.slotIndex - b.slotIndex);

      let i = 0;
      while (i < dayEntries.length) {
        const startEntry = dayEntries[i];
        let span = 1;

        // Check for consecutive slots on same day
        while (
          i + span < dayEntries.length &&
          dayEntries[i + span].slotIndex === startEntry.slotIndex + span
        ) {
          span++;
        }

        const key = cellKey(startEntry.day, startEntry.slotIndex);
        entries[key] = {
          id: generateId(),
          courseTitle: course.name,
          shortName: course.shortName,
          teacher: offering.teacher,
          room: startEntry.room,
          type: course.isLab ? 'lab' : 'lecture',
          notes: offering.section,
          slotSpan: span,
          offeringId,
          courseId,
        };

        i += span;
      }
    }
  }

  return entries;
}

function pushHistory(state: TimetableState): Partial<TimetableState> {
  if (!state.currentTimetable) return {};
  const snapshot: HistorySnapshot = {
    entries: JSON.parse(JSON.stringify(state.currentTimetable.entries)),
    timestamp: Date.now(),
  };
  const newHistory = state.history.slice(0, state.historyIndex + 1);
  newHistory.push(snapshot);
  if (newHistory.length > MAX_HISTORY) newHistory.shift();
  return { history: newHistory, historyIndex: newHistory.length - 1 };
}

export const useTimetableStore = create<TimetableState>()(
  persist(
    (set, get) => ({
      // ─── Initial State ───
      selectedCourseIds: [],
      chosenOfferings: {},
      clashes: [],
      currentTimetable: null,
      savedTimetables: [],
      history: [],
      historyIndex: -1,
      selectedCell: null,
      showInspector: true,
      clipboard: null,
      _hasHydrated: false,

      setHasHydrated: (val) => set({ _hasHydrated: val }),

      // ─── Course Selection ───
      toggleCourse: (courseId) => {
        const state = get();
        const isSelected = state.selectedCourseIds.includes(courseId);
        let newSelected: string[];
        let newChosen = { ...state.chosenOfferings };

        if (isSelected) {
          // Deselecting — remove course + its lab + their offerings
          newSelected = state.selectedCourseIds.filter((id) => id !== courseId);
          delete newChosen[courseId];
          const lab = getLabForCourse(courseId);
          if (lab) {
            newSelected = newSelected.filter((id) => id !== lab.id);
            delete newChosen[lab.id];
          }
        } else {
          // Selecting — add course + auto-add lab
          newSelected = [...state.selectedCourseIds, courseId];
          const lab = getLabForCourse(courseId);
          if (lab && !newSelected.includes(lab.id)) {
            newSelected.push(lab.id);
          }
        }

        const clashes = detectClashes(newChosen);
        set({
          selectedCourseIds: newSelected,
          chosenOfferings: newChosen,
          clashes,
        });

        // Rebuild timetable to reflect removed entries
        get().buildTimetableFromSelections();
      },

      chooseOffering: (courseId, offeringId) => {
        const state = get();
        const newChosen = { ...state.chosenOfferings, [courseId]: offeringId };

        // ── Auto-select matching lab for the same section ──
        const offering = getOffering(offeringId);
        if (offering) {
          const course = getCourse(courseId);
          if (course && !course.isLab) {
            const lab = getLabForCourse(courseId);
            if (lab && state.selectedCourseIds.includes(lab.id)) {
              const labOfferings = getOfferingsForCourse(lab.id);
              const matchingLab = labOfferings.find((lo) => lo.section === offering.section);
              if (matchingLab) {
                newChosen[lab.id] = matchingLab.id;
              }
            }
          }
        }

        const clashes = detectClashes(newChosen);
        set({ chosenOfferings: newChosen, clashes });
        get().buildTimetableFromSelections();
      },

      removeOffering: (courseId) => {
        const state = get();
        const newChosen = { ...state.chosenOfferings };
        delete newChosen[courseId];

        // Also remove matching lab offering
        const course = getCourse(courseId);
        if (course && !course.isLab) {
          const lab = getLabForCourse(courseId);
          if (lab) delete newChosen[lab.id];
        }

        const clashes = detectClashes(newChosen);
        set({ chosenOfferings: newChosen, clashes });
        get().buildTimetableFromSelections();
      },

      buildTimetableFromSelections: () => {
        const state = get();

        // If nothing is chosen, clear the timetable entirely
        if (Object.keys(state.chosenOfferings).length === 0) {
          set({
            currentTimetable: null,
            history: [],
            historyIndex: -1,
          });
          return;
        }

        const entries = buildEntriesFromOfferings(state.chosenOfferings);
        const timetable: TimetableData = {
          id: state.currentTimetable?.id || generateId(),
          sectionName: state.currentTimetable?.sectionName || 'My Schedule',
          templateName: 'Smart Builder',
          days: ALL_DAYS,
          timeSlots: STANDARD_TIME_SLOTS,
          entries,
          createdAt: state.currentTimetable?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set({
          currentTimetable: timetable,
          history: [{ entries: JSON.parse(JSON.stringify(entries)), timestamp: Date.now() }],
          historyIndex: 0,
        });
      },

      // ─── Timetable Actions ───
      selectCell: (pos) => set({ selectedCell: pos, showInspector: pos !== null ? true : get().showInspector }),

      setEntry: (day, slotIndex, entry) => {
        const state = get();
        if (!state.currentTimetable) return;
        const historyUpdate = pushHistory(state);
        const key = cellKey(day, slotIndex);
        const newEntries = { ...state.currentTimetable.entries };
        for (let i = 0; i < entry.slotSpan; i++) {
          const sk = cellKey(day, slotIndex + i);
          if (sk !== key && newEntries[sk]) delete newEntries[sk];
        }
        newEntries[key] = entry;
        set({
          ...historyUpdate,
          currentTimetable: {
            ...state.currentTimetable,
            entries: newEntries,
            updatedAt: new Date().toISOString(),
          },
        });
      },

      clearEntry: (day, slotIndex) => {
        const state = get();
        if (!state.currentTimetable) return;
        const historyUpdate = pushHistory(state);
        const key = cellKey(day, slotIndex);
        const newEntries = { ...state.currentTimetable.entries };
        delete newEntries[key];
        set({
          ...historyUpdate,
          currentTimetable: {
            ...state.currentTimetable,
            entries: newEntries,
            updatedAt: new Date().toISOString(),
          },
        });
      },

      updateSectionName: (name) => {
        const state = get();
        if (!state.currentTimetable) return;
        set({
          currentTimetable: {
            ...state.currentTimetable,
            sectionName: name,
            updatedAt: new Date().toISOString(),
          },
        });
      },

      // ─── Undo/Redo ───
      undo: () => {
        const state = get();
        if (!state.currentTimetable || state.historyIndex <= 0) return;
        const newIndex = state.historyIndex - 1;
        set({
          historyIndex: newIndex,
          currentTimetable: {
            ...state.currentTimetable,
            entries: JSON.parse(JSON.stringify(state.history[newIndex].entries)),
          },
        });
      },

      redo: () => {
        const state = get();
        if (!state.currentTimetable || state.historyIndex >= state.history.length - 1) return;
        const newIndex = state.historyIndex + 1;
        set({
          historyIndex: newIndex,
          currentTimetable: {
            ...state.currentTimetable,
            entries: JSON.parse(JSON.stringify(state.history[newIndex].entries)),
          },
        });
      },

      canUndo: () => get().historyIndex > 0,
      canRedo: () => get().historyIndex < get().history.length - 1,

      // ─── Clipboard ───
      copyEntry: () => {
        const state = get();
        if (!state.currentTimetable || !state.selectedCell) return;
        const key = cellKey(state.selectedCell.day, state.selectedCell.slotIndex);
        const entry = state.currentTimetable.entries[key];
        if (entry) set({ clipboard: JSON.parse(JSON.stringify(entry)) });
      },

      pasteEntry: () => {
        const state = get();
        if (!state.currentTimetable || !state.selectedCell || !state.clipboard) return;
        const newEntry = { ...JSON.parse(JSON.stringify(state.clipboard)), id: generateId() };
        get().setEntry(state.selectedCell.day, state.selectedCell.slotIndex, newEntry);
      },

      toggleInspector: () => set({ showInspector: !get().showInspector }),

      // ─── Persistence ───
      saveTimetable: () => {
        const state = get();
        if (!state.currentTimetable) return;
        const saved = [...state.savedTimetables];
        const idx = saved.findIndex((t) => t.id === state.currentTimetable!.id);
        const toSave = JSON.parse(JSON.stringify(state.currentTimetable));
        if (idx >= 0) saved[idx] = toSave;
        else saved.push(toSave);
        set({ savedTimetables: saved });
      },

      deleteSavedTimetable: (id) => {
        set({ savedTimetables: get().savedTimetables.filter((t) => t.id !== id) });
      },

      importTimetable: (data) => {
        set({
          currentTimetable: data,
          history: [{ entries: JSON.parse(JSON.stringify(data.entries)), timestamp: Date.now() }],
          historyIndex: 0,
          selectedCell: null,
          clashes: [],
        });
      },

      loadTimetable: (data) => {
        set({
          currentTimetable: JSON.parse(JSON.stringify(data)),
          history: [{ entries: JSON.parse(JSON.stringify(data.entries)), timestamp: Date.now() }],
          historyIndex: 0,
          selectedCell: null,
          clashes: [],
        });
      },
    }),
    {
      name: 'uol-timetable-v2',
      partialize: (state) => ({
        currentTimetable: state.currentTimetable,
        savedTimetables: state.savedTimetables,
        selectedCourseIds: state.selectedCourseIds,
        chosenOfferings: state.chosenOfferings,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
