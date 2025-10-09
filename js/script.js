console.log('Hello Word')

greetUser();

function greetUser(){
    let userName = prompt("Enter your name");
    document.getElementById("welcome-speech").innerHTML=userName;
}

function validateForm(){
    let name=document.getElementById("name-input").value;
    let email=document.getElementById("email-input").value;
    let message=document.getElementById("message-input").value;

    console.log(name,email,message);
    if(name===""|| email===""||message===""){
        alert("please fill in all fields.");}
    else{
        alert("thank you for your message, "+ name+ "!");
    }
}   