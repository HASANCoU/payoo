document.getElementById('pay-bill-btn').addEventListener("click",function(){

    //01- Get Bank Name
    const billerName = getValueFromInput('payment-sector');
    if(billerName == "Select a Bill"){
        alert("Please Select a Bill Sector");
        return;
    }
    //02- Get Bank Account Number and Validate
    const accountNumber = getValueFromInput('bill-account-number');
    if(accountNumber.length != 11){
        alert("Invalid Account Number !!!");
        return;
    }
    //02- Get Amount
    const billAmount = Number(getValueFromInput('bill-amount'));
    if(billAmount==''){
        alert("Invalid Amount");
        return;
    }
    
    //03-1 True: get balance and set Balance
    const currentAmount = getBalance();
    

    //03- get Pin Number and Validate
    const inputPin = getValueFromInput('bill-pin');
    if(inputPin !="1234"){
        alert("Invalid Pin");
        return;
    }
    else{
        const remainAmount = currentAmount - billAmount;
        if(remainAmount){
        setBalance(remainAmount);
        alert(`Pay Bill ${billAmount} Taka for ${billerName} Account Number: ${accountNumber} at ${new Date()}.`)

        //Create Transaction history

       //01 - Catch History container
       const historyContainer = document.getElementById('history-container');

       //02- create Element
       const history = document.createElement('div');

       //03- set Innertext or InnerHTML
       history.innerHTML = ` <div class="transaction-card bg-base-100 p-4">
          <strong>Pay Bill ${billAmount} Taka</strong> for <strong> ${billerName}.</strong> <b>Account Number: ${accountNumber}</b> at ${new Date()}.
        </div>`;

       //04- append
       historyContainer.append(history);
        }
        else{
            alert("Insufficient Amount to Pay Bill!!!");
            return;
        }
    }
    
    
    
})
