const menu = document.querySelector<HTMLButtonElement>("#menu")!;
const nav = document.querySelector("nav")!;
function setMenu(open: boolean) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => setMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!(e.target as Element).closest("header")) setMenu(false);
});
const dialog = document.querySelector("dialog")!;
const query = dialog.querySelector("input")!;
const results = [...dialog.querySelectorAll("a")];
function filter() {
  const terms = query.value.toLowerCase().trim().split(/\s+/);
  results.forEach(
    (a) =>
      (a.hidden = !terms.every((s) =>
        a.dataset.text!.toLowerCase().includes(s),
      )),
  );
  dialog.querySelector("p")!.hidden = results.some((a) => !a.hidden);
}
function search() {
  setMenu(false);
  query.value = "";
  filter();
  dialog.showModal();
  query.focus();
  dialog.querySelector(".matches")!.scrollTop = 0;
}
query.oninput = filter;
query.onkeydown = (e) => {
  if (e.key === "Enter" && !e.isComposing) {
    e.preventDefault();
    results.find((a) => !a.hidden)?.click();
  }
};
dialog.onclick = (e) => {
  if (e.target === dialog || (e.target as Element).closest("a")) dialog.close();
};
document.querySelector<HTMLButtonElement>("[data-search]")!.onclick = search;
if (!/Mac/.test(navigator.platform))
  document.querySelector("kbd")!.textContent = "Ctrl K";
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    search();
  }
  if (e.key === "Escape") setMenu(false);
});
document.querySelector<HTMLButtonElement>("#theme")!.onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("clear-theme", root.dataset.theme);
  } catch {}
};
