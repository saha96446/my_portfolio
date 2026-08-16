//body Star
const stars = document.getElementById("stars");

for (let i = 0; i < 75; i++) {
    const star = document.createElement("span");
    star.className = "star";

    const size = Math.random();

    if (size < 0.70) {
        star.classList.add("tiny");
    } else if (size < 0.94) {
        star.classList.add("medium");
    } else {
        star.classList.add("big");
    }

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        (Math.random() * 5) + "s";

    stars.appendChild(star);
}