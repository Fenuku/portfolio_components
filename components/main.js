// Mobile Navbar Toggle
document.addEventListener("click", function (e) {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (e.target.closest("#hamburger")) {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("open");
  }
});