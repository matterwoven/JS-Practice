// 1. Calculate the sum of all numbers in an array (using a loop)

function sumArray(array) {
    let result = 0;
    for (n in array) {
        if (Number.isInteger(array[n])){
            result += array[n];
        }
    }
    return result;
}

// Test for sum array
let testArray = [1, 2, 3, 4, 5]; // 15

// TODO: display the sum of the array in the console
console.log(sumArray(testArray))