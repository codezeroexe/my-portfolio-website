/** Copies text. Browsers inside other apps often refuse the clipboard, so there is an older way behind it. */
export async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const from = document.activeElement as HTMLElement | null;
    const box = document.createElement("textarea");
    box.value = text;
    box.readOnly = true;
    box.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
    document.body.append(box);
    box.focus({ preventScroll: true });
    box.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    box.remove();
    from?.focus({ preventScroll: true });
    return ok;
  }
}
