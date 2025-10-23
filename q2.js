// 2. Find the largest number in an array (using a loop)
function findLargest(array) {
    let highest = "undefined";
    for (n in array) {
        if (highest == "undefined") {
            highest = array[n];
        }
        else if (highest < array[n]) { 
            highest = array[n];
        }
    }
    return highest
}

// Test for find largest
let testArray2 = [1, 4, 5, 4, 3]; // 5

// TODO: display the largest number in the array in the console
console.log(findLargest(testArray2));