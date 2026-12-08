import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Finish, Glass, WindowType } from "@/lib/content";

interface StudioState {
  type: WindowType;
  finish: Finish;
  glass: Glass;
  net: boolean;
}

const initialState: StudioState = { type: "sliding", finish: "black", glass: "reflective", net: true };

const studioSlice = createSlice({
  name: "studio",
  initialState,
  reducers: {
    setType: (s, a: PayloadAction<WindowType>) => { s.type = a.payload; },
    setFinish: (s, a: PayloadAction<Finish>) => { s.finish = a.payload; },
    setGlass: (s, a: PayloadAction<Glass>) => { s.glass = a.payload; },
    toggleNet: (s) => { s.net = !s.net; },
  },
});

export const { setType, setFinish, setGlass, toggleNet } = studioSlice.actions;
export default studioSlice.reducer;
