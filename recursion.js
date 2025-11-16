const readline = require('readline-sync'); // required for user input

function reverseString(str) {
    // defining the base case so the function does not run infinatly 
    if (str.length <= 1) {
        return str;
    }

    // Recursive case:
    // Take the last character + recursively reverse the rest of the string
    return str[str.length - 1] + reverseString(str.slice(0, -1));
}
let userInput = readline.question("Enter a string of your choice:") // this will get the user imput
let reversedUserString = reverseString(userInput) // storing the reversed string in a variable
console.log(reversedUserString); //prints out reversed string