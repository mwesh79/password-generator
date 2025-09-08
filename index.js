const passwordBox = document.getElementById('password');

const Uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const Lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_+=/~|{}[]<>?,.";

const length = 10;

const allChars = Uppercase + Lowercase + numbers + symbols 

function createPassword(){
    let password = ""

    password += Uppercase[Math.floor(Math.random() * Uppercase.length)];
    password += Lowercase[Math.floor(Math.random() * Lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];

    while (length > password.length){
        password = allChars[Math.floor(Math.random() * allChars.length)];
    }

    passwordBox.value = password;
}

function copyText(){
    password.select();
    document.exeCommand('copy');
}




