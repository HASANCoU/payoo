document.getElementById('transfer-btn').addEventListener("click",function(){

     //1 - get the agent Number and Validate
    const userNumber = getValueFromInput('user-account-number')
    if(userNumber.length != "11"){
        alert("Invalid  Number");
        return;
    }

    //2- get the pin and validate
    const inputPin = getValueFromInput('transfer-pin');
     if(inputPin !="1234"){
        alert("Invalid Pin");
        return;
    }

    //3- get the amount, validate, convert to number
    const transferAmount = Number(getValueFromInput('transfer-amount'));


    //3- get the Current Balance, validate, conver to number
    const currentAmount = getBalance() ;

    //4- calculate new Balance
    const newBalance = currentAmount-transferAmount;
    if(newBalance>=0){
        alert("Send Money Successful");
        setBalance(newBalance);


        //Create Transaction history

       //01 - Catch History container
       const historyContainer = document.getElementById('history-container');

       //02- create Element
       const history = document.createElement('div');

       //03- set Innertext or InnerHTML
       history.innerHTML = ` <div class="transaction-card bg-base-100 p-4">
          <strong>Transfer  ${transferAmount} Taka</strong> to ${userNumber} at ${new Date()}.
        </div>`;

       //04- append
       historyContainer.append(history);



    }
    else {
        alert("Insufficient Balance!!!")
        return;
    }


})


// console.log("Cashout js Clicked")
// document.getElementById('cashout-btn').addEventListener('click',function(){
//     //1 - get the agent Number and Validate
//     const agentNumberInput = document.getElementById('agent-number');
//     const agentNumber = agentNumberInput.value;
//     if(agentNumber != "01234567890"){
//         alert("Invalid Number");
//         return;
//     }

//     //2- get the pin and validate
//     const inputPin = document.getElementById('input-pin').value;
//     if(inputPin !="1234"){
//         alert("Invalid Pin");
//         return;
//     }

//     //2- get the amount, validate, convert to number
//     const widthdrawAmountInput = document.getElementById('widthdraw-amount');
//     const widthdrawAmount = Number(widthdrawAmountInput.value);

//     //3- get the Current Balance, validate, conver to number
//     const currentAmountInput = document.getElementById('balance');
//     const currentAmount = Number(currentAmountInput.innerText);

//     //4- calculate new Balance
//     const newBalance = currentAmount-widthdrawAmount;
//     if(newBalance>0){
//         alert("Cashout Successful");
//         currentAmountInput.innerText=newBalance;
//     }
//     else {
//         alert("Insufficient Balance!!!")
//         return;
//     }





// })


// //3- get the Current Balance, validate, conver to number

// //5- get the pin and varify
// //5-1 true: show an alert > set Balance
// //5-2 false: show an error alert > return