/**
 * The page's end of the living field. One canvas and one worker for the whole
 * site; pages say which scene they want and the field does the rest.
 */
export type View = {
  /** a name from src/field/scenes */
  scene: string;
  /** a shorter entrance, for previews */
  quick?: boolean;
  /** what the metal spells */
  word?: string;
  /** across the whole width, instead of beside the words */
  full?: boolean;
  /** metal that cannot hold its shape */
  drip?: boolean;
  sat?: number;
  /** how far the field steps back behind the words, 0 to 1 */
  veil?: number;
  fx?: number;
  fy?: number;
  fyNarrow?: number;
};

let send: ((m: Record<string, unknown>) => void) | null = null;
let wanted: View | null = null;
let covered = 0;
let scrolled = 0;
let from: [number, number] | null = null;

export function connect(fn: typeof send) {
  send = fn;
  if (fn && wanted) fn({ type: "show", view: wanted });
  tellDim();
}
/** remember where the hand was: the old scene comes apart from there */
export function touched(x: number, y: number) {
  from = [x, y];
}
export function show(view: View) {
  wanted = view;
  document.documentElement.dataset.tone = view.scene;
  send?.({ type: "show", view, from });
  from = null;
  tellDim();
}
// the field goes quiet under a picture, and as words scroll over it on a small screen
const tellDim = () => send?.({ type: "dim", to: Math.max(covered, wanted?.full ? 0 : scrolled) });
export const dim = (on: boolean) => {
  covered = on ? 1 : 0;
  tellDim();
};
export const scrolledTo = (share: number) => {
  if (share === scrolled) return;
  scrolled = share;
  tellDim();
};
export const pin = (i: number) => send?.({ type: "pin", i });
export const press = (x: number, y: number) => send?.({ type: "press", x, y });
export const point = (on: boolean, x = 0, y = 0) => send?.({ type: "point", on, x, y });
export const drag = (dy: number) => send?.({ type: "drag", dy });

/** the visual belongs to the place in the list, not to the project; a fifth starts again */
const SLOTS = ["prism", "magnet", "ribbon", "skyline"];
export const slotView = (i: number): View => ({ scene: SLOTS[i % SLOTS.length] });
