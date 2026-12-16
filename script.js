const divGreet = document.getElementById("divGreet");
const divRedBox = document.getElementById("divRedBox");
const divBlueBox = document.getElementById("divBlueBox");
const divGreenBox = document.getElementById("divGreenBox");
const divYellowBox = document.getElementById("divYellowBox");
const txtGreet = document.getElementById("txtGreet");
const btnGreet = document.getElementById("btnGreet");

btnGreet.addEventListener("click", ()=>{
    divGreet.innerHTML = txtGreet.value === "" ? `<p>Hello</p>` : `<p>Hello, ${txtGreet.value}</p>`;
});

divRedBox.addEventListener("click", ()=>{
    divRedBox.style.backgroundColor = "red";
    divRedBox.style.color ="white";
});

divBlueBox.addEventListener("click", ()=>{
    divBlueBox.style.backgroundColor = "blue";
    divBlueBox.style.color ="white";
});

divGreenBox.addEventListener("click", ()=>{
    divGreenBox.style.backgroundColor = "green";
    divGreenBox.style.color ="white";
});

divYellowBox.addEventListener("click", ()=>{
    divYellowBox.style.backgroundColor = "yellow";
});