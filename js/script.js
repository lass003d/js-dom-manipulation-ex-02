"use strict";

const nightColorBtn = document.querySelector("#nightColorBtn");
const lightColorBtn = document.querySelector("#lightColorBtn");

nightColorBtn.addEventListener("click", () => {
    document.body.style.backgroundColor = "#121212";

});
lightColorBtn.addEventListener("click", () => {
    document.body.style.backgroundColor = "white";
});


