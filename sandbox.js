const chk = document.querySelector("#chk");
const links = document.querySelectorAll(".links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        chk.checked = false;
    });
});

chk.addEventListener("change", () => {
    document.body.classList.toggle("menu-open", chk.checked);
});

links.forEach(link => {
    link.addEventListener("click", () => {
        chk.checked = false;
        document.body.classList.remove("menu-open");
    });
});