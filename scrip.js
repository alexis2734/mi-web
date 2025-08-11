// Botón modo oscuro
document.getElementById("modoOscuroBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Animación scroll al contacto
document.getElementById("btnContact").addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector("#contacto").scrollIntoView({ behavior: "smooth" });
});
