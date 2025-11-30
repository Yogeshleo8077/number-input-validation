const numInput = document.getElementById("numInput");

numInput.addEventListener("keydown", (e) => {
  const invalidKeys = ["e", "E", "+", "-"];

  if (invalidKeys.includes(e.key)) {
    e.preventDefault(); // block those keys
  }
});
