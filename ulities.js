// add money btn click and show the add money form 

function inputValueById(id){
    const inputValue=document.getElementById(id).value;
    const inputNumber=parseFloat(inputValue); 
    return inputNumber;
}

function newPin(id){
    const inputPin=document.getElementById(id).value;
    const newPin=parseFloat(inputPin);
    return newPin;
}

function totalAmount(id){
    const newAmount=document.getElementById('amount').innerText;
    return parseFloat(newAmount);
}


function buttonClick(id){
    document.getElementById('add-form').classList.add('hidden');
    document.getElementById('cash-form').classList.add('hidden');
    document.getElementById('transaction-section').classList.add('hidden');

    document.getElementById(id).classList.remove('hidden');
    
}