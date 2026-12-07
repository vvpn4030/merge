const myH1 = document.getElementById("myH1");
const myInput = document.getElementById("myInput");

function handleChange(){
    myH1.textContent = "welcome " + myInput.value;
}