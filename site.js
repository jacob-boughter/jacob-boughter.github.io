// Shows an image slot once its file exists. Add ?draft to any page address
// to see every empty slot and the file name it is waiting for.
const draft = new URLSearchParams(location.search).has("draft");
if (draft) {
  document.documentElement.classList.add("draft");
  document.querySelectorAll('a[href*=".html"]:not([href^="http"])').forEach(a => { a.search = "?draft"; });
}
document.querySelectorAll("figure.slot").forEach(fig => {
  const img = fig.querySelector("img");
  fig.dataset.file = img.getAttribute("src").split("/").pop();
  const show = () => {
    if (!img.naturalWidth) return;
    fig.classList.add("ready");
    fig.closest(".if-images")?.classList.add("ready");
  };
  img.complete ? show() : img.addEventListener("load", show);
});
