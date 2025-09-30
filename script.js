// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Dynamic year in footer
const yearSpan = document.querySelector("#year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Typing effect for tagline (optional)
const typeEffect = (element, text, speed = 100) => {
  let i = 0;
  const typing = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(typing);
    }
  }, speed);
};

const tagline = document.querySelector("#tagline");
if (tagline) {
  const text = tagline.getAttribute("data-text");
  tagline.textContent = "";
  typeEffect(tagline, text, 80);
}
