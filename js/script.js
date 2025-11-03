// Cambiar color del header al hacer scroll
window.addEventListener("scroll", () => {
    const header = document.getElementById("header");

    if (window.scrollY > 80) {
        header.style.background = "#e66000";
    } else {
        header.style.background = "#ff6f00";
    }
});
