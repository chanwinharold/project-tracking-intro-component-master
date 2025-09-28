const menuOpen = document.getElementById("menu-open")
const menuClose = document.getElementById("menu-close")
const menuNav = document.getElementById("menu-nav")

window.onload = () => {
    menuClose.classList.add("hidden")
    menuNav.classList.add("hidden")
}

menuOpen.addEventListener("click", (e) => {
    menuClose.classList.remove("hidden")
    menuNav.classList.remove("hidden")
    e.target.classList.add("hidden")
})

menuClose.addEventListener("click", (e) => {
    menuOpen.classList.remove("hidden")
    menuNav.classList.add("hidden")
    e.target.classList.add("hidden")
})

