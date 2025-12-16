setTimeout(() => {
  console.log("content script loaded", location.href)
  yts = document.querySelectorAll('ytm-shorts-lockup-view-model-v2')
 
}, 2000)


document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="/shorts"]');
  if (!a) return;

  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();

}, true);
