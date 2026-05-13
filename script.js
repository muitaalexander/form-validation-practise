//select the form and error message 
const form = document.getElementById("registration_form");
const errorMessage = document.getElementById("error_message");

//adding an event listener to form
form.addEventListener("submit", (e) => {
    e.preventDefault()

//get form input values
let username = document.getElementById("username").value.trim();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value.trim();

//clear previous error messages
errorMessage.innerHTML = "";

//validating logins
if(username === ""){
    errorMessage.innerHTML = "username is required!";
   

     setTimeout(function() {
     errorMessage.style.display = "none";
    }, 5000);

     return;
}

if(email===""){
    errorMessage.innerHTML = "email address is required!";
    

     setTimeout(function() {
     errorMessage.style.display = "none";
    }, 5000);

    return ;

}
if(password===""){
    errorMessage.innerHTML = "Password required";
    

     setTimeout(function() {
     errorMessage.style.display = "none";
    }, 5000);

    return ;
}
if(password.length < 6){
    errorMessage.innerHTML = "password must be at least 6 characters long!";
    

     setTimeout(function() {
     errorMessage.style.display = "none";
    }, 5000);

    return ;

}


//success message
alert("Form submitted successfully")

})

//email validation function