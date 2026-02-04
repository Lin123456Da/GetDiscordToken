chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type === "SAVE_AUTH") {
    chrome.storage.local.set({
      authorization: msg.authorization,
      ts: msg.ts
    });
    sendResponse({ ok: true });
    return;
  }

  if (msg?.type === "CLEAR_AUTH") {
    chrome.storage.local.remove(["authorization", "ts"]);
    sendResponse({ ok: true });
    return;
  }
});
