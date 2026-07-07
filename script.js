const password = document.getElementById("password");

const generate = document.getElementById("generate");

const copy = document.getElementById("copy");

const length = document.getElementById("length");

const lengthValue = document.getElementById("lengthValue");

const upper = document.getElementById("uppercase");

const lower = document.getElementById("lowercase");

const numbers = document.getElementById("numbers");

const symbols = document.getElementById("symbols");

const strengthBar = document.getElementById("strengthBar");

const strengthText = document.getElementById("strengthText");

const upperLetters="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lowerLetters="abcdefghijklmnopqrstuvwxyz";

const nums="0123456789";

const sym="!@#$%&*()_-+=<>?/{}[]";

length.oninput=()=>{

    lengthValue.innerText=length.value;

}

generate.onclick=()=>{

    let chars="";

    if(upper.checked) chars+=upperLetters;

    if(lower.checked) chars+=lowerLetters;

    if(numbers.checked) chars+=nums;

    if(symbols.checked) chars+=sym;

    if(chars===""){

        alert("Escolha pelo menos uma opção.");

        return;
    }

    let pass="";

    for(let i=0;i<length.value;i++){

        pass+=chars[Math.floor(Math.random()*chars.length)];

    }

    password.value=pass;

    checkStrength(pass);

}

copy.onclick=()=>{

    navigator.clipboard.writeText(password.value);

    alert("Senha copiada!");

}

function checkStrength(pass){

    let score=0;

    if(pass.length>=8) score++;

    if(pass.length>=12) score++;

    if(/[A-Z]/.test(pass)) score++;

    if(/[a-z]/.test(pass)) score++;

    if(/[0-9]/.test(pass)) score++;

    if(/[^A-Za-z0-9]/.test(pass)) score++;

    if(score<=2){

        strengthBar.style.width="25%";

        strengthBar.style.background="red";

        strengthText.innerHTML="Força: Fraca";

    }

    else if(score<=4){

        strengthBar.style.width="55%";

        strengthBar.style.background="orange";

        strengthText.innerHTML="Força: Média";

    }

    else if(score==5){

        strengthBar.style.width="80%";

        strengthBar.style.background="#4CAF50";

        strengthText.innerHTML="Força: Forte";

    }

    else{

        strengthBar.style.width="100%";

        strengthBar.style.background="#00C853";

        strengthText.innerHTML="Força: Muito Forte";

    }

}