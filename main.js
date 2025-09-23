// Part B: Page Interaction
// Build a basic page in index.html. Handle logic in main.js.

// The page should:
// Display the current count
// Have two buttons: Increment and Reset
// Include a form with a text input and a submit button
// When the form is submitted:
// If the input has at least 3 characters, show a welcome message below the form
// If not, show an error message in red below the input
// Clear the input if valid


import {increment, reset} from './counter.js';

const counterDisplay= document.getElementById('counter-display');
const incrementBtn= document.getElementById("increment-btn");
const resetBtn= document.getElementById('reset-btn');

const myForm= document.getElementById('my-form');
const myInput=document.getElementById('my-input');
const messageDisplay= document.getElementById('message-display');

incrementBtn.addEventListener('click', ()=>{
    counterDisplay.textContent= increment();
}
);

resetBtn.addEventListener('click', ()=>{
    counterDisplay.textContent= reset();
});

myForm.addEventListener('submit',(event)=>{
    event.preventDefault();
    const inputValue= myInput.value;
    if(inputValue.length>=3){
        messageDisplay.textContent=`Welcome, ${inputValue}`;
        messageDisplay.classList.add('success');
        // messageDisplay.style.color='green';
        myInput.value='';
    }
    else{
        messageDisplay.textContent='Error: Input must be at least 3 characters long';
        // messageDisplay.style.color='red';
        messageDisplay.classList.add('error');
    }
});