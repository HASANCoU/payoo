console.log("Js File Connected");
document.getElementById('login-btn').addEventListener("click",function(){
    //01. Get the Mobile Number

    const inputNumber = document.getElementById('input-number');
    const number =inputNumber.value;
    console.log(number);

    //02. Get the PIN

    const inputPIN = document.getElementById('input-pin');
    const pin =inputPIN.value;
    console.log(pin);

    //03. Check the Mobile NUmber and PIN

    if(number=="01234567890" && pin=="1234"){
        //03-1. If True; Give Alert "Successful" Chanhge the Location To Home Page
        alert("Login Successful.")
        inputPIN.value = '';
        window.location.assign("./home.html");
    
    }
        else {
            //03-2. If false; Give Alert "Login Faliled" and return.
            alert("Login Failed!!!");
            inputPIN.value = '';
            return;
        }
        
})