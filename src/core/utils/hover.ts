/**
 * ## Init Hover
 * Receives an element and add event listeners for the **hover** works perfectly
 * @param element The `HTMLElement` to receive the listeners
 * @param cursor Represents if when the `element` is being hovered the cursor must change for the `pointer`
 * @returns void
 */
export function initHover(element: HTMLElement, cursor: boolean = false): void {
    const oldColor = element.style.background;
    const oldCursor = element.style.cursor;
    
    element.addEventListener("mouseenter", () => {
        element.style.background = "var(--onSurfaceColor)";
        cursor && (element.style.cursor = "pointer");
    });
    element.addEventListener("mouseleave", () => {
        element.style.background = oldColor;
        cursor && (element.style.cursor = oldCursor);
    });
}