/**
 * The page's end of the living field. One canvas and one worker for the whole
 * site; pages say which scene they want and the field does the rest.
 */
export type View = {
  /** a scene name; anything unknown falls back to the name scene */
  scene: string;
  /** a shorter entrance, for previews */
  quick?: boolean;
  /** what the lantern lights, the rings spell or the label says */
  word?: string;
  palette?: string;
  sat?: number;
  /** how far the field steps back behind the words, 0 to 1 */
  veil?: number;
  fx?: number;
  fy?: number;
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
  send?.({ type: "show", view, from });
  from = null;
}
// the field goes quiet under a picture, and as words scroll over it on a small screen
const tellDim = () => send?.({ type: "dim", to: Math.max(covered, scrolled) });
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

/** a project's own scene if it has one; any other is drawn from its name */
export const projectView = (p: { name: string; scene?: string }): View => ({ scene: p.scene || "name", word: p.name });
