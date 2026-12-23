// Floating particles: a for loop creates them
const symbols = document.body.classList.contains("game") ? ["⚡", "1", "+", "✦"] : ["✦", "●", "✓", "◆"];
for (let i = 0; i < 24; i++) {
  const dot = document.createElement("span");
  dot.className = "particle";
  dot.textContent = symbols[i % symbols.length];
  dot.style.left = Math.random() * 98 + "%";
  dot.style.animationDuration = 8 + Math.random() * 12 + "s";
  dot.style.animationDelay = -Math.random() * 20 + "s";
  document.body.appendChild(dot);
}

// Show sections when they scroll into view
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
});
document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

// Banner art follows the mouse (parallax)
const art = document.querySelector("[data-parallax]");
document.addEventListener("mousemove", function (event) {
  const x = (event.clientX / window.innerWidth - 0.5) * 30;
  const y = (event.clientY / window.innerHeight - 0.5) * 30;
  art.style.translate = x + "px " + y + "px";
});
