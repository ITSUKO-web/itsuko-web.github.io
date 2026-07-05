function toggleTheme() {
  if (document.body.style.background === "white") {
    document.body.style.background = "#0f0f0f";
    document.body.style.color = "white";
  } else {
    document.body.style.background = "white";
    document.body.style.color = "black";
  }
}