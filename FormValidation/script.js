let pwd = document.getElementById("pwd");
let c_pwd = document.getElementById("c_pwd");
let submit = document.getElementById("submit");
let name = document.getElementById("name");
let email = document.getElementById("email");

function isValidEmail(emailValue) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
}

submit.addEventListener('click', (e)=>{
    e.preventDefault();

    if (name.value.trim() === "") {
        alert("Fill name");
    }
    else if (email.value.trim() === "") {
        alert("Fill email");
    }
    else if (!isValidEmail(email.value)) {
        alert("Enter a valid email");
    }
    else if (pwd.value.trim() === "" || c_pwd.value.trim() === "") {
        alert("Fill Password");
    }
    else if (pwd.value !== c_pwd.value) {
        alert("Passwords do not match");
    }
    else {
        alert("Account Created !!!");
        document.querySelector("form").reset();
    }
});