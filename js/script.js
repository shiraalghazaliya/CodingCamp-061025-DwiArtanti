console.log('Hello Word')

greetUser();

function greetUser(){
    let userName = prompt("Enter your name");
    document.getElementById("welcome-speech").innerHTML=userName;
}

function validateForm(){
    let name=document.getElementById("name-input").value.trim();
    let companyInput = document.querySelector('input[name="company"]:checked');
    let company = companyInput ? companyInput.value : ""; // Jika ada yang terpilih, ambil nilainya; jika tidak, nilainya kosong ("")
    let email=document.getElementById("email-input").value.trim();
    let message=document.getElementById("message-input").value.trim();

    console.log(name,company,email,message);
    if(name===""||company===""||email===""||message===""){
        alert("please fill in all fields.");
        return false; }// Mengembalikan false agar form tidak disubmit
    else{
        alert("thank you for your message, "+ name + "!");
    }
    return true;
}   
