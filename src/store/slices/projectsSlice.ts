import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Space, Trade } from "@/lib/content";

interface ProjectsState {
  trade: Trade | "all";
  space: Space | "all";
}

const initialState: ProjectsState = { trade: "all", space: "all" };

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setTradeFilter: (s, a: PayloadAction<Trade | "all">) => { s.trade = a.payload; },
    setSpaceFilter: (s, a: PayloadAction<Space | "all">) => { s.space = a.payload; },
    clearFilters: () => initialState,
  },
});

export const { setTradeFilter, setSpaceFilter, clearFilters } = projectsSlice.actions;
export default projectsSlice.reducer;
