let count = 1;

const numberText = document.getElementById("lvl");
const button = document.getElementById("lvlup");

if (button) {  
    button.addEventListener("click", function() {
        
        if (count < 6) {
            count = count + 1;      
            numberText.innerText = count; 
        } else {
            alert("Max Level Reached!"); 
        }
    });
}

const myForm = document.querySelector('form');

if (myForm) {  
    myForm.addEventListener('submit', function(e) {
        e.preventDefault();
        document.getElementById('success').style.display = 'block';
    });
}

const resetButton = document.getElementById('resett');

if (resetButton) {
    resetButton.addEventListener('click', function() {
        document.getElementById('success').style.display = 'none';
    });
}

let coin = 0;

const numbertext2 = document.getElementById('coins');
const addcoin2 = document.getElementById('addcoin');

if (addcoin2) {
    addcoin2.addEventListener("click", function() {
        coin = coin + 1;
        numbertext2.innerText = coin;
    });
}

const numbertext3 = document.getElementById('coins');
const delcoin2 = document.getElementById('decreasecoin');

if (delcoin2) {
    delcoin2.addEventListener("click", function() {

        if (coin > 0) {
        coin = coin - 1;
        numbertext3.innerText = coin;
        }
    });
}

 const correctDoor = 2;

    function checkDoor(doorNumber) {
        const messageDiv = document.getElementById('message');
        const doorsDiv = document.getElementById('doors');

        if (doorNumber === correctDoor) {
        
            messageDiv.className = 'success';
            messageDiv.textContent = '🎉 Congratulations! You chose the correct door!';
        } else {
            
            messageDiv.className = 'error';
            messageDiv.textContent = '❌ Wrong door! Try again.';
        }

        messageDiv.classList.remove('hidden');

        doorsDiv.style.pointerEvents = 'none';
        doorsDiv.style.opacity = '0.6';
        
    }