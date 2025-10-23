/* 4. Write a program that checks if a given string is a palindrome (using a loop).
A palindrome is a word, number, or other sequence of characters that reads the same forward and backward (assume there will be no spaces, tabs or punctuation).
*/

function checkPalindrome(textInput) {
    for(n in textInput) {
        var endChar = textInput.length - 1 - n;
        if(textInput.charAt(n) != textInput.charAt(endChar)) {
            console.log(`End character ${textInput.charAt(endChar)} | Start character ${textInput.charAt(n)}`)
            return false
        }
    }
    return true
}

// Test for palindrome

let testString = "racecar"; // true
let testString2 = "hello"; // false

// TODO: display the result of the test strings in the console
console.log("Is testString a palindrome? | " + checkPalindrome(testString))
console.log("Is testString2 a palindrome? | " + checkPalindrome(testString2))