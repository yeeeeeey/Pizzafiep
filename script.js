const toggle=document.getElementById("menu-toggle");
const menu=document.getElementById("menu");
const overlay=document.getElementById("overlay");

toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
    overlay.classList.toggle("active");
});
overlay.addEventListener("click", () => {
    menu.classList.remove("active");
    overlay.classList.remove("active");
});

const whatsappForm = document.getElementById("whatsappForm");

if (whatsappForm) {
    whatsappForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const phone = "5541999999999"; // número em formato internacional sem sinais
        const text = `Olá! Meu nome é ${name}.%0AEmail: ${email}.%0AMensagem: ${message}`;
        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

        window.open(whatsappUrl, "_blank");
    });
}