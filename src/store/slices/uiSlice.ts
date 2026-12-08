import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  menuOpen: boolean;
  /** id of the project shown in the Projects drawer, or null */
  openProjectId: number | null;
}

const initialState: UiState = { menuOpen: false, openProjectId: null };

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openMenu: (s) => { s.menuOpen = true; },
    closeMenu: (s) => { s.menuOpen = false; },
    openProject: (s, a: PayloadAction<number>) => { s.openProjectId = a.payload; },
    closeProject: (s) => { s.openProjectId = null; },
  },
});

export const { openMenu, closeMenu, openProject, closeProject } = uiSlice.actions;
export default uiSlice.reducer;
