const validateform = (event) => {
    event.preventDefault();

    let msg = document.getElementById("message");

    let username = event.target.username;
    let password = event.target.password;

    if (username.value === "") {
        msg.innerHTML = "Please enter username";
        username.style.borderColor = "red";
        return;
    }

    if (password.value === "") {
        msg.innerHTML = "Please enter password";
        password.style.borderColor = "red";
        return;
    }

    msg.innerHTML = "Login Successful";
    msg.style.color = "green";
};