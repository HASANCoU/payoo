

// machine: id -> input value
function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}

//machine: get Balance
function getBalance(){
    const currentAmountInput = document.getElementById('balance');
    const currentAmount = Number(currentAmountInput.innerText);
    return currentAmount;
}

//machine: set valance
function setBalance(balance){
    document.getElementById('balance').innerText=balance;
}

//id->hide->show()
function showOnly(id){
    const cashOut = document.getElementById('cash-out');
    const addMoney = document.getElementById('add-money');
    const transactionHistory = document.getElementById('history');
    const transferMoney = document.getElementById('transfer-money');
    const getBonus = document.getElementById("get-bonus");
    const payBill = document.getElementById("pay-bill");

    cashOut.classList.add("hidden");
    addMoney.classList.add("hidden");
    transactionHistory.classList.add("hidden");
    transferMoney.classList.add("hidden");
    getBonus.classList.add("hidden");
    payBill.classList.add("hidden");

    document.getElementById(id).classList.remove("hidden");
}