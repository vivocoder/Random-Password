const Button = document.querySelector('.btn');

const input = document.querySelector('input');

const copy = document.querySelector('.copy-icon')

const alertBox = document.querySelector('.alert-box');

copy.addEventListener('click', copyfunction);


function copyfunction(){
   navigator.clipboard.writeText(input.value);

    alertBox.classList.add('show');
    alertBox.innerText = "Copied";

    setTimeout(() => {
        alertBox.classList.remove('show');
    }, 2000);
}

Button.addEventListener('click', ()=>{
    createPassword();
})

function createPassword(){
    const chars = "0123456789abcdefghijk.mnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passlength = 14;
    let password = "";

for(let index =0 ;index <passlength; index++){
    const randomNim  = Math.floor(Math.random() * chars.length);
password += chars[randomNim] 
   // console.log(randomNim, password)

}
input.value = password
}