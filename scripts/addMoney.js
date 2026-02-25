document.getElementById('add-money-btn').addEventListener("click",function(){

    //01- Get Bank Name
    const bankName = getValueFromInput('bank-name');
    if(bankName == "Select a Bank"){
        alert("Please Select a bank");
        return;
    }
    //02- Get Bank Account Number and Validate
    const accountNumber = getValueFromInput('bank-account-number');
    if(accountNumber.length != 11){
        alert("Invalid Account Number !!!");
        return;
    }
    //02- Get Amount
    const addAmount = Number(getValueFromInput('add-amount'));
    if(addAmount==''){
        alert("Invalid Amount");
        return;
    }
    
    //03-1 True: get balance and set Balance
    const currentAmount = getBalance();
    

    //03- get Pin Number and Validate
    const inputPin = getValueFromInput('input-pin');
    if(inputPin !="1234"){
        alert("Invalid Pin");
        return;
    }
    else{
        setBalance(addAmount+currentAmount);
        alert(` Add Money ${addAmount} Taka from ${bankName} Account Number: ${accountNumber} at ${new Date()}.`)

        //Create Transaction history

       //01 - Catch History container
       const historyContainer = document.getElementById('history-container');

       //02- create Element
       const history = document.createElement('div');

       //03- set Innertext or InnerHTML
       history.innerHTML = ` <div class="transaction-card bg-base-100 p-4">
          <strong>Add Money ${addAmount} Taka</strong> from <strong> ${bankName}.</strong> <b?<b>Account Number: ${accountNumber}</b> at ${new Date()}.
        </div>`;

       //04- append
       historyContainer.append(history);
    }
    
    
    
})

//03-2 False: return and alert
