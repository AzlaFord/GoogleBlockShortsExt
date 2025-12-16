

document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="/shorts"]');
  if (!a) return;

  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();

}, true);

if (location.href.includes("/shorts")){
  window.location.replace("https://www.youtube.com/")
}
