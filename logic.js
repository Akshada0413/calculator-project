// Select all buttons and the display input
const buttons = document.querySelectorAll('.button');
const display = document.getElementById('display');

// Memory variable for M+ and M-
let memory = 0;

// Loop through all buttons and listen for clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.innerText; // Get the text on the button clicked

        // Clear button 'C'
        if(value === 'C'){
            display.value = '';
        } 
        // Equals button '='
        else if(value === '='){
            try {
                // Evaluate the expression in display
                display.value = eval(display.value);
            } catch {
                display.value = 'Error'; // Show error if invalid expression
            }
        } 
        // Memory Add button 'M+'
        else if(value === 'M+'){
            memory += Number(display.value) || 0; // Add current display value to memory
            display.value = ''; // Clear display
        } 
        // Memory Subtract button 'M-'
        else if(value === 'M-'){
            memory -= Number(display.value) || 0; // Subtract current display value from memory
            display.value = ''; // Clear display
        } 
        // Percentage button '%'
        else if(value === '%'){
            display.value = display.value / 100; // Convert number to percentage
        } 
        // All other buttons (numbers and operators)
        else {
            display.value += value; // Append clicked value to display
        }

        // Debugging: Check current memory value in console
        console.log('Memory:', memory);
    });
});
