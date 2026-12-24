/**
 * The page's end of the living field. One canvas and one worker for the whole
 * site; pages say which scene they want and the field does the rest.
 */
export type View = {
  /** a name from src/field/scenes */
  scene: string;
  /** a shorter entrance, for previews */
  quick?: boolean;
  /** what the cells spell */
  word?: string;
  /** across the whole width, instead of beside the words */
  full?: boolean;
  sat?: number;
  /** how far the field steps back behind the words, 0 to 1 */
  veil?: number;
  fx?: number;
  fy?: number;
  fyNarrow?: number;
};

let send: ((m: Record<string, unknown>) => void) | null = null;
let wanted: View | null = null;
let scrolled = 0;
let from: [number, number] | null = null;
let cut = false;
let waiting = false;

export function connect(fn: typeof send) {
  send = fn;
  if (fn && wanted) fn({ type: "show", view: wanted });
  tellDim();
}
/** remember where the hand was: the old scene comes apart from there */
export function touched(x: number, y: number) {
  from = [x, y];
}
/** while the screen is covered the next scene starts at once, with nobody to see the old one leave */
export const covered = (on: boolean) => {
  cut = on;
  waiting = on && !!send;
};
/** the new scene has been drawn */
export const shown = () => void (waiting = false);
export const settled = () => !waiting;
export function show(view: View) {
  wanted = view;
  send?.({ type: "show", view, from, cut });
  from = null;
  tellDim();
}
// the field goes quiet as words scroll over it on a small screen
const tellDim = () => send?.({ type: "dim", to: wanted?.full ? 0 : scrolled });
export const scrolledTo = (share: number) => {
  if (share === scrolled) return;
  scrolled = share;
  tellDim();
};
export const pin = (i: number) => send?.({ type: "pin", i });
export const press = (x: number, y: number) => send?.({ type: "press", x, y });

/** scenes drawn for one project; it asks for its own by name in projects.json */
const OWN = ["shells", "split", "loop", "maze", "plates", "strands", "halves", "pair", "cube"];
/** prototype only: the directions to choose from, by repo. Goes away with the choice. */
export const LOOKS: Record<string, string[]> = {
  ultron: ["shells", "split"],
  dithergrain: ["loop", "maze"],
  interlude: ["plates", "strands"],
  ostra: ["halves", "pair", "cube"],
};
/** any other project gets the visual of its place in the list; a fifth starts again */
const SLOTS = ["prism", "gimbal", "ribbon", "cube"];
export const projectView = (p: { scene?: string }, i: number): View => ({
  scene: p.scene && OWN.includes(p.scene) ? p.scene : SLOTS[i % SLOTS.length],
});
