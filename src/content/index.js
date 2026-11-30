import { featured, shorts } from "./projects";

export { articles } from "./articles";
export { profile } from "./profile";
export { featured, shorts };

/** Every project in display order. */
export const projects = [...featured, ...shorts];
