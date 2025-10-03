// Load components
function loadComponent(id, file, animationClass) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;

      // Add reveal + custom animation class
      const section = document.getElementById(id);
      section.classList.add("reveal", animationClass);
    });
}


// Assign different animations to each section
loadComponent("navbar", "components/navbar.html", "fade-down");
loadComponent("hero", "components/hero.html", "fade-up");
loadComponent("about", "components/about.html", "fade-left");
loadComponent("process", "components/process.html", "fade-up"); 
loadComponent("skills", "components/skills.html", "fade-up");
loadComponent("testimonials", "components/testimonials.html", "fade-right");
loadComponent("cta", "components/cta.html", "zoom-in");
loadComponent("projects", "components/projects.html", "fade-right");
loadComponent("footer", "components/footer.html", "zoom-in");



// ===== Scroll Animation Logic =====
window.addEventListener("scroll", revealOnScroll);

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}





























function openModal(id) {
  document.getElementById(id).style.display = "block";
  // Prevent scrolling on body
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
  // Restore scrolling
  document.body.style.overflow = "auto";
}



// Mobile Navbar Toggle
document.addEventListener("click", function (e) {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && e.target.closest("#hamburger")) {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("open");
  }
});
