const buttons = document.querySelector('.btn');

buttons.addEventListener('click', function () {

    const inputVal = Number(document.querySelector('.input-box').value);
    const tags = document.querySelector('.h4tag');

    const chars =
        "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:'\",.<>?/";

    let password = "";

    for (let i = 0; i < inputVal; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    tags.textContent = "Password: " + password;
   
});