const html = document.documentElement;
function zetModus(donker) {
    html.classList.toggle("dark", donker);
    const knop = document.getElementById("modus-knop");
    if (knop) {
        const tekst = donker ? "Schakel over naar de lichte modus" : "Schakel over naar de donkere modus";
        knop.setAttribute("aria-label", tekst);
        knop.setAttribute("title", tekst);
    }
}
const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

document.addEventListener("DOMContentLoaded", () => {
    zetModus(html.classList.contains("dark"));
    const knop = document.getElementById("modus-knop");
    if (knop) {
        knop.addEventListener("click", () => {
            const donker = !html.classList.contains("dark");
            zetModus(donker);
            localStorage.setItem("modus", donker ? "donker" : "licht");
        });
    }
});