document.getElementById('bonus-btn').addEventListener("click",function(){
    //Get Bonus Coupon
    const bonusCoupon = getValueFromInput('bonus-coupon');
    if(bonusCoupon=="hasan10"){
        const currentBalance = getBalance();
        const bonusBalance = currentBalance*0.1;
        setBalance(currentBalance+bonusBalance);

        const historyContainer = document.getElementById('history-container');

       //02- create Element
       const history = document.createElement('div');

       //03- set Innertext or InnerHTML
       history.innerHTML = ` <div class="transaction-card bg-base-100 p-4">
          <strong>Get Bonus ${bonusBalance} Taka</strong> at ${new Date()}.
        </div>`;

       //04- append
       historyContainer.append(history);
    }
    else{
        alert("Invalid Coupon!!");
        return;
    }
})