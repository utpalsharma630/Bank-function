document.getElementById('add-money-btn').addEventListener('click', function(event){
    event.preventDefault();
    const inputNumber=inputValueById('add-money-input-field')
    const Pin=newPin('add-money-pin-number')
    const newAmount=totalAmount('amount')
    if(Pin===1234){
        const newBalance=inputNumber+newAmount;
        document.getElementById('amount').innerText=newBalance;

        // transaction history

        const p= document.createElement('p');
        p.innerText=`Add balance: ${inputNumber} tk. Total balance: ${newBalance}`;
        p.classList.add('text-center')
        document.getElementById('transaction-section').appendChild(p);
    }
    else{
        alert('worng the pin')
    }
    
    
    

})

