import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Trade } from "@/lib/content";

interface HomeState {
  /** hero door and services tab share one value, as in the design */
  trade: Trade;
  projectFilter: Trade | "all";
  /** index of the open FAQ, -1 for none */
  openFaq: number;
}

const initialState: HomeState = { trade: "furniture", projectFilter: "all", openFaq: 0 };

const homeSlice = createSlice({
  name: "home",
  initialState,
  reducers: {
    setTrade: (s, a: PayloadAction<Trade>) => { s.trade = a.payload; },
    setProjectFilter: (s, a: PayloadAction<Trade | "all">) => { s.projectFilter = a.payload; },
    toggleFaq: (s, a: PayloadAction<number>) => { s.openFaq = s.openFaq === a.payload ? -1 : a.payload; },
  },
});

export const { setTrade, setProjectFilter, toggleFaq } = homeSlice.actions;
export default homeSlice.reducer;
