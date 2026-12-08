import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { QuoteWhen, ReplyPref } from "@/lib/content";

export interface QuoteState {
  step: 1 | 2 | 3;
  who: "home" | "org";
  services: string[];
  area: string;
  when: QuoteWhen;
  budget: string;
  details: string;
  visit: boolean;
  name: string;
  phone: string;
  email: string;
  pref: ReplyPref;
  /** set after a failed Continue / Send, so errors only show once tried */
  tried1: boolean;
  tried2: boolean;
}

type TextField = "area" | "details" | "name" | "phone" | "email";

const initialState: QuoteState = {
  step: 1,
  who: "home",
  services: ["Windows", "Wardrobes"],
  area: "",
  when: "month",
  budget: "",
  details: "",
  visit: true,
  name: "",
  phone: "",
  email: "",
  pref: "whatsapp",
  tried1: false,
  tried2: false,
};

export const phoneDigits = (p: string) => p.replace(/\D/g, "").length;
export const step1Valid = (s: QuoteState) => s.services.length > 0 && s.area.trim().length > 0;
export const step2Valid = (s: QuoteState) => s.name.trim().length > 0 && phoneDigits(s.phone) >= 10;

const quoteSlice = createSlice({
  name: "quote",
  initialState,
  reducers: {
    setWho: (s, a: PayloadAction<QuoteState["who"]>) => { s.who = a.payload; },
    toggleService: (s, a: PayloadAction<string>) => {
      const i = s.services.indexOf(a.payload);
      if (i >= 0) s.services.splice(i, 1);
      else s.services.push(a.payload);
    },
    setField: (s, a: PayloadAction<{ field: TextField; value: string }>) => { s[a.payload.field] = a.payload.value; },
    setWhen: (s, a: PayloadAction<QuoteWhen>) => { s.when = a.payload; },
    toggleBudget: (s, a: PayloadAction<string>) => { s.budget = s.budget === a.payload ? "" : a.payload; },
    toggleVisit: (s) => { s.visit = !s.visit; },
    setPref: (s, a: PayloadAction<ReplyPref>) => { s.pref = a.payload; },
    next: (s) => {
      if (!step1Valid(s)) { s.tried1 = true; return; }
      s.step = 2;
      s.tried1 = false;
    },
    back: (s) => { s.step = 1; },
    send: (s) => {
      if (!step2Valid(s)) { s.tried2 = true; return; }
      s.step = 3;
      s.tried2 = false;
    },
    restart: (s) => ({ ...initialState, services: [], who: s.who, pref: s.pref }),
  },
});

export const { setWho, toggleService, setField, setWhen, toggleBudget, toggleVisit, setPref, next, back, send, restart } = quoteSlice.actions;
export default quoteSlice.reducer;
