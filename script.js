const btn = document.getElementById("fullscreenBtn");

btn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  }
});

document.addEventListener("fullscreenchange", () => {
  if (document.fullscreenElement) {
    btn.style.display = "none";
  } else {
    btn.style.display = "flex";
  }
});