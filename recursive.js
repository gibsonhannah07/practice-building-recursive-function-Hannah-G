// Write a function named reverseString that takes a string as input 
// Function should:
// Return the string itself if it contains only one character (base case).
// Use recursion to reverse the string by concatenating the last character of the string with the result of the recursive call on the remaining part of the string (recursive case).
// Test the function 


function reverseString(str) {
    //Base case: Stop when string only contains one character
    if (str.length <= 1) {
        "String only contains one character.";
        return str;
    }
    //Recursive case: last character plus reverse of remaining string
    return str.charAt(str.length - 1) + reverseString(str.slice(0, -1));
}
//test with various string inputs
console.log(reverseString("hello")); // expected output "olleh"
console.log(reverseString("3")); //expected output: "String only contains one character", string length is less than 1
console.log(reverseString("hannah")); //expected output: "hannah", i love a palindrome
