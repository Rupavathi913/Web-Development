// var n=5
// console.log(n);
// var n=10;
// console.log(n);

// let keyword
// let n=10;
// n=20;//the value can be changed
// //let n=30;//this will give error because we have already declared in line 1
// console.log(n);

//const keyword
// const n=10;
// n=20;//this will cause an error because n is a constant and cannot be reas
// console.log(n);

let password = document.getElementById("password");
let power = document.getElementById("power-point");
let message = document.getElementById("message");

password.oninput = function () {
    let value = password.value;
    let strength = 0;
    if (value.length >= 6) {
        strength++;
    }
    if (/[A-Z]/.test(value)) {
        strength++;
    }
    if (/[0-9]/.test(value)) {
        strength++;
    }
    if (/[\W]/.test(value)) {
        strength++;
    }
    if (strength == 1) {
        power.style.width = "25%";
        power.style.backgroundColor = "red";
        message.innerHTML = "Weak Password";
    }
    else if (strength == 2) {
        power.style.width = "50%";
        power.style.backgroundColor = "orange";
        message.innerHTML = "Medium Password";
    }
    else if (strength == 3) {
        power.style.width = "75%";
        power.style.backgroundColor = "yellowgreen";
        message.innerHTML = "Good Password";
    }
    else if (strength == 4) {
        power.style.width = "100%";
        power.style.backgroundColor = "green";
        message.innerHTML = "Strong Password";
    }
    else {
        power.style.width = "1%";
        message.innerHTML = "";
    }
};