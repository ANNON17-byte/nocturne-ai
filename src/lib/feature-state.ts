import { createStore } from "./store";

// Shared active index for Bento (desktop hover) ↔ Accordion (mobile open)
export const activeFeatureStore = createStore<number>(0);
