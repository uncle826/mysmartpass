/* Sign-in screens: ask people to put SmartPass on their bookmarks bar.
   A web page can't read or add bookmarks, so this shows the shortcut and
   remembers once they say they've done it (on this browser only). */
(function () {
  const KEY = "smartpass_bookmarked";
  const LATER = "smartpass_bookmark_later"; // "Not now" lasts until the tab is closed

  if (localStorage.getItem(KEY) || sessionStorage.getItem(LATER)) return;
  // phones and tablets have no bookmarks bar, and neither does the installed app
  if (!matchMedia("(any-pointer: fine)").matches || matchMedia("(display-mode: standalone)").matches) return;

  const mac = /Mac/i.test(navigator.platform);
  const addKeys = mac ? "⌘ + D" : "Ctrl + D";
  const barKeys = mac ? "⌘ + Shift + B" : "Ctrl + Shift + B";

  const modal = document.createElement("div");
  modal.className = "cam-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "bookmark-title");
  modal.innerHTML = `
    <div class="cam-card">
      <div class="cam-icon bookmark-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
      </div>
      <h2 id="bookmark-title">Bookmark SmartPass</h2>
      <p class="cam-lead">Put SmartPass on your bookmarks bar so it's one click away:</p>
      <ol class="cam-steps">
        <li>Press <b>${addKeys}</b></li>
        <li>Set the folder to <b>Bookmarks bar</b>, then click <b>Done</b></li>
        <li>Don't see the bar? Press <b>${barKeys}</b></li>
      </ol>
      <button type="button" class="next-btn" data-done>I bookmarked it</button>
      <button type="button" class="cam-link" data-later>Not now</button>
    </div>`;

  function close(store, key) {
    store.setItem(key, "1");
    modal.remove();
    document.removeEventListener("keydown", onKey);
    const first = document.querySelector("#login-form input");
    if (first) first.focus();
  }

  function onKey(e) {
    if (e.key === "Escape") close(sessionStorage, LATER);
  }

  modal.querySelector("[data-done]").addEventListener("click", () => close(localStorage, KEY));
  modal.querySelector("[data-later]").addEventListener("click", () => close(sessionStorage, LATER));
  document.addEventListener("keydown", onKey);
  document.body.appendChild(modal);
  modal.querySelector("[data-done]").focus();
})();
