document.getElementById('cash-out-btn').addEventListener('click',function(event){
    event.preventDefault();
    const inputNumber=inputValueById('cash-out-input-field');
    const pin=newPin('cash-out-pin-number');
    const newAmount=totalAmount('amount');
    if(pin===1234){
        const newBalance=newAmount-inputNumber;
        document.getElementById('amount').innerText=newBalance;
        

        // transaction history
        const p=document.createElement('p');
        p.innerText=`Cash Out balance : ${inputNumber} tk. Total balance ${newBalance} tk.`;
        p.classList.add('text-red-500','text-center')
        document.getElementById('transaction-section').appendChild(p)

    }
    else{
        alert('Wrong the pin number')
    }

})