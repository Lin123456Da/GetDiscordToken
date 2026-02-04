const tokenBox = document.getElementById("tokenBox");
const copyBtn = document.getElementById("copyBtn");
const metaEl = document.getElementById("meta");
const statusEl = document.getElementById("status");

let token = "";
let revealed = false;

function maskToken(t) {
  if (t.length < 15) return "********";
  return t.slice(0, 10) + " ....... " + t.slice(-8);
}

function render() {
  statusEl.textContent = "";
  if (!token) {
    tokenBox.textContent = "尚未捕获 Token，请先打开 Discord 页面。";
    tokenBox.classList.add("placeholder");
    copyBtn.disabled = true;
    metaEl.textContent = "";
    return;
  }
  tokenBox.classList.remove("placeholder");
  tokenBox.textContent = revealed ? token : maskToken(token);
  copyBtn.disabled = false;
}

async function load() {
  const { authorization, ts } = await chrome.storage.local.get([
    "authorization",
    "ts"
  ]);
  token = authorization || "";
  revealed = false;
  metaEl.textContent = ts
    ? new Date(ts).toLocaleString()
    : "";
  render();
}

tokenBox.addEventListener("click", () => {
  if (!token) return;
  revealed = !revealed;
  render();
});

copyBtn.addEventListener("click", async () => {
  if (!token) return;
  await navigator.clipboard.writeText(token);
  statusEl.textContent = "已复制✅";
  setTimeout(() => {
    statusEl.textContent = "";
  }, 1200);
});

chrome.storage.onChanged.addListener(load);

load();
