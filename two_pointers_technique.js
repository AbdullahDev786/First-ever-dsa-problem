// What is the Two-Pointer Technique? (Plain English)

// Two pointers means using two indexes to solve a problem instead of one.

// Usually:

// One pointer starts at the beginning

// One pointer starts at the end

// They move toward each other

// You’ve already done one pointer (single loop).


// Reversing an array
let arr = ["one","two","three","four","five"];

let left = 0
let right = arr.length -1

while (left <  right) {
    let temp = arr[left]; 
    arr[left] = arr[right]; 
    arr[right] = temp; 

    left++; 
    right--
}
console.log(arr);