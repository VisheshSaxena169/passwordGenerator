const uppercase=document.querySelector("#uppercase");
const lowercase=document.querySelector("#lowercase");
const numbers=document.querySelector("#numbers");
const symbols=document.querySelector("#symbols");
const generateBtn=document.querySelector("#generateBtn");
const length=document.querySelector("#length");
const passwordOutput=document.querySelector("#passwordOutput")
const copyBtn=document.querySelector("#copyBtn");


function createPassword(){
    let str="";
    let lower="abcdefghijklmnopqrstuvwxz";
    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let number="0123456789";
    let symbol = "!@#$%^&*()_+[]{}|;:,.<>?/`~";
    let pass="";
    if(lowercase.checked)
        str+=lower;
    if(uppercase.checked)
        str+=upper;
    if(numbers.checked)
        str+=number;
    if(symbols.checked)
        str+=symbol;
  
     if (str.length === 0) {
        alert("⚠️ Please select at least one option to generate a password!");
        return;
    }

    for(let i=0;i<length.value;i++){
    let index=  Math.floor(Math.random()*str.length);
    pass+=str[index];
    }
    
    
        passwordOutput.value=pass;
    
}


generateBtn.addEventListener('click',createPassword)

copyBtn.addEventListener('click',()=>{
    passwordOutput.select();
    document.execCommand("copy");
})




