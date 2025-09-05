document.getElementById('login-btn').addEventListener('click',function(event){
    event.preventDefault();

    const phoneNumber=document.getElementById('login-input-field').value;
    const number=parseFloat(phoneNumber);
    const pinNumber=document.getElementById('login-pin-number').value;
    const pin=parseFloat(pinNumber)
    
    if(pin===1234 && number===number){
        window.location.href='/home.html';
        
    }
    else{
        alert('Wrong your phone number or pin number')
    }
    
})