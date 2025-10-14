select = document.querySelector(".header-select");

select.addEventListener("change", function() {
    const selectedPage = this.value;
    window.location.href = selectedPage;
})