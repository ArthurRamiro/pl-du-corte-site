const botao = document.querySelector(".btn");

botao.addEventListener("click", function(event) {
  event.preventDefault();
  window.open("https://chat.inbarberapp.com/?id=706e01b4-8eb1-4d76-81d2-b2dc73fff278", "_blank");
});

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);