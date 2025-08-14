const display= document.getElementById('display');
// const buttons = document.querySelectorAll('button');

function appendToDisplay(input) {
    display.value += input;
}

function Backspace() {
    display.value=display.value.slice(0,-1);
}

function clearDisplay() {
    display.value = '';
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }       
}