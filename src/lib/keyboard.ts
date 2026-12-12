// The page answers the real keyboard:
// - any key that exists on screen goes down while you hold it
// - 1–4 open the matching tool
// - j / k move between links, Esc goes up a level

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

const keyName = (e: KeyboardEvent) => (e.key === " " ? "space" : e.key.toLowerCase());

const keysFor = (name: string) =>
  document.querySelectorAll<HTMLElement>(`[data-key="${CSS.escape(name)}"]`);

function moveFocus(step: 1 | -1) {
  const items = [...document.querySelectorAll<HTMLElement>("[data-nav]")];
  if (!items.length) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  const next =
    current === -1
      ? step === 1
        ? 0
        : items.length - 1
      : (current + step + items.length) % items.length;
  items[next].focus();
  items[next].scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function syncCapsLock(e: KeyboardEvent) {
  const on = e.getModifierState?.("CapsLock") ?? false;
  document.querySelectorAll("[data-caps-led]").forEach((led) => led.classList.toggle("off", !on));
}

export function installKeyboard() {
  if ((window as unknown as { __keyboard?: boolean }).__keyboard) return;
  (window as unknown as { __keyboard?: boolean }).__keyboard = true;

  window.addEventListener("keydown", (e) => {
    syncCapsLock(e);
    if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
    const name = keyName(e);

    keysFor(name).forEach((k) => k.classList.add("is-down"));
    if (e.repeat) return;

    if (name === "j" || name === "k") {
      e.preventDefault();
      moveFocus(name === "j" ? 1 : -1);
      return;
    }

    if (name === "escape") {
      const up = document.querySelector<HTMLAnchorElement>("[data-escape]");
      if (up) up.click();
      return;
    }

    const shortcut = document.querySelector<HTMLAnchorElement>(
      `a[data-shortcut="${CSS.escape(name)}"]`,
    );
    if (shortcut) {
      e.preventDefault();
      shortcut.click();
    }
  });

  const release = (e: KeyboardEvent) => {
    syncCapsLock(e);
    releaseKey(e);
  };
  const releaseKey = (e: KeyboardEvent) =>
    keysFor(keyName(e)).forEach((k) => k.classList.remove("is-down"));
  window.addEventListener("keyup", release);
  window.addEventListener("blur", () =>
    document.querySelectorAll(".is-down").forEach((k) => k.classList.remove("is-down")),
  );

  // pointer presses on decorative keys
  document.addEventListener("pointerdown", (e) => {
    const key = (e.target as HTMLElement).closest<HTMLElement>("[data-press]");
    if (!key) return;
    key.classList.add("is-down");
    const up = () => {
      key.classList.remove("is-down");
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  });
}
