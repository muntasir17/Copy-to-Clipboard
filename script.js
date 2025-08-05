let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});
let copyBtn = document.querySelector(".copyBtn");
let text = document.querySelector(".text")
copyBtn.addEventListener("click",()=>{
navigator.clipboard.writeText(text.innerHTML);
document.querySelector(".copyText").innerHTML = `✅ Copied!`
});






