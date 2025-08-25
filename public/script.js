const daySelect = document.getElementById("daySelect");
const animationArea = document.getElementById("animationArea");
const quoteEl = document.getElementById("quote");

daySelect.addEventListener("change", async () => {
  const day = daySelect.value.toLowerCase();

  // Change background
  document.body.className = "";
  document.body.classList.add(day);

  // Reset states
  animationArea.innerHTML = '<div class="mountain"></div>'; // reset mountain
  animationArea.style.display = "block";
  quoteEl.style.display = "none";

  // Wait for mountain animation (3s) then fetch quote
  setTimeout(async () => {
    const res = await fetch(`/quote/${day}`);
    const data = await res.json();

    quoteEl.textContent = data.quote;
    quoteEl.style.display = "block";
  }, 3000);
});
