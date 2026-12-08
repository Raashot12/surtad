import { configureStore } from "@reduxjs/toolkit";
import ui from "./slices/uiSlice";
import home from "./slices/homeSlice";
import studio from "./slices/studioSlice";
import projects from "./slices/projectsSlice";
import quote from "./slices/quoteSlice";

/** One store per request on the server, one per tab in the browser. */
export const makeStore = () =>
  configureStore({
    reducer: { ui, home, studio, projects, quote },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
