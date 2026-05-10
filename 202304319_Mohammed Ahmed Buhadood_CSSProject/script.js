
/* Menu Filter Function */
/* =========================
 Get Elements
========================= */
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");
const topBtn = document.getElementById("topBtn");

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formSuccess = document.getElementById("formSuccess");

const quizOptions = document.querySelectorAll(".quiz-option");
const quizFeedback = document.getElementById("quiz-feedback");

const audioToggle = document.getElementById("audioToggle");
const restaurantAudio = document.getElementById("restaurantAudio");

/* =========================
   Mobile Menu
========================= */
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

/* =========================
   Close Menu On Click
========================= */
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

/* =========================
   Active Link + Top Button
========================= */
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

/* =========================
   Back To Top
========================= */
topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* =========================
   Menu Filter
========================= */
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active-filter"));
    button.classList.add("active-filter");

    const filter = button.getAttribute("data-filter");

    menuCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

/* =========================
   Audio Button
========================= */
audioToggle.addEventListener("click", () => {
  if (restaurantAudio.paused) {
    restaurantAudio.play();
    audioToggle.textContent = "❚❚ Pause";
    audioToggle.classList.add("playing");
  } else {
    restaurantAudio.pause();
    audioToggle.textContent = "▶ Play";
    audioToggle.classList.remove("playing");
  }
});

restaurantAudio.addEventListener("ended", () => {
  audioToggle.textContent = "▶ Play";
  audioToggle.classList.remove("playing");
});

/* =========================
   Form Validation
========================= */
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  formSuccess.textContent = "";

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Enter your name.";
    isValid = false;
  }

  if (emailInput.value.trim() === "") {
    emailError.textContent = "Enter your email.";
    isValid = false;
  } else if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
    emailError.textContent = "Invalid email.";
    isValid = false;
  }

  if (messageInput.value.trim() === "") {
    messageError.textContent = "Enter your message.";
    isValid = false;
  }

  if (isValid) {
    formSuccess.textContent = "Message sent!";
    contactForm.reset();
  }
});

/* =========================
   Quiz
========================= */
quizOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const answer = option.getAttribute("data-answer");

    if (answer === "correct") {
      quizFeedback.textContent = "Correct!";
      quizFeedback.className = "quiz-feedback correct-answer";
    } else {
      quizFeedback.textContent = "Try again.";
      quizFeedback.className = "quiz-feedback wrong-answer";
    }
  });
});