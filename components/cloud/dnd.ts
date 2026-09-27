/**
 * Native drag and drop for the logo cloud builder (same model as the
 * Blockforge builder): a "move" carries the dragged index, a "new" carries a
 * slug dragged in from the picker. Drop targets resolve to an insertion index.
 */
export const DND_MOVE = "application/x-logoforge-move";
export const DND_NEW = "application/x-logoforge-new";

export type DropTarget = { zone: "list" | "preview"; index: number; position: "before" | "after" } | null;

/** Where the dragged item lands, as an index to insert at. */
export function insertionIndex(target: DropTarget, length: number) {
  if (!target) return length;
  return target.position === "before" ? target.index : target.index + 1;
}

/** Move `from` so it ends up at insertion index `to` (indices of the original list). */
export function moveItem<T>(list: T[], from: number, to: number) {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to > from ? to - 1 : to, 0, item);
  return next;
}

/** Before/after the hovered element: vertical halves in a list, horizontal in a grid. */
export function sideOf(event: React.DragEvent, axis: "x" | "y"): "before" | "after" {
  const rect = event.currentTarget.getBoundingClientRect();
  return axis === "y"
    ? event.clientY < rect.top + rect.height / 2
      ? "before"
      : "after"
    : event.clientX < rect.left + rect.width / 2
      ? "before"
      : "after";
}
