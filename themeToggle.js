const themeToggle = document.querySelector("#themeToggle");

themeToggle.addEventListener("click", ()=>{
    document.documentElement.classList.toggle("dark-theme");
    const isDark = document.documentElement.classList.contains("dark-theme");
    if (isDark) {
        themeToggle.innerHTML = '<i class="ri-moon-line"></i>';
    } else {
        themeToggle.innerHTML = '<i class="ri-sun-line"></i>';
    }
});
