// Linear Traversal (Array Traversal)
// Going through an array one element at a time using a loop.
// Status: ✅ Mastered (Beginner level)

// What is Big-O? (In One Line)

// Big-O tells us how the running time of our code grows when input size grows.

// Not exact time.
// Not seconds.
// Just growth behavior.





// let Array = [32, 54, 36, 1, 4, 78]

// // find smallest number in array
// let smallest = Array[0]
// for (let i = 1; i < Array.length; i++) {
//     if (Array[i] < smallest) {
//         smallest = Array[i]
//     }
// }
// console.log(`The smallest number in array is ${smallest}`)


// // find the greatest number in array
// let greatest = Array[0]
// for (let i = 1; i < Array.length; i++) {
//     if (Array[i] > greatest) {
//         greatest = Array[i]
//     }
// }
// console.log(`The greatest number in array is ${greatest}`)


// // find the second largest number in array
// // let arr = [7, 7, 3, 9, 9, 5]
// let arr = [5,5,5]
// let largest = arr[0]
// let secondLargest = -Infinity

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//         secondLargest = largest
//         largest = arr[i]
//     }
//     else if (arr[i] > secondLargest && arr[i] < largest) {
//         secondLargest = arr[i]
//     }
    
// }
// if (secondLargest === -Infinity) {
//         console.log("Second largest number doesnot exists in array")
//     }
//     else {
//         console.log(`The second largest number is ${secondLargest}`)
//     }



// // Reverse the array
// let a = [1,2,3,4,5]
// let b;





// practice

// find the largest number in an array
let array = [23,43,54,3,2,87,41]

let largest = array[0]

for (let i = 1; i < array.length; i++) {
    if (array[i] > largest) {
        largest = array[i]
    }
}
console.log(`The largest number in this array ${array} is ${largest}`)

// find the second largest number in an array
let arr = [1,2,4,5]
let largest2 = arr[0]
let secondLargest = -Infinity

for (let i =1; i < arr.length; i++) {
    if (arr[i] > largest2) {
        secondLargest = largest2
        largest2 = arr[i]
    }
    else if (arr[i] > secondLargest && arr[i] < largest2){
        secondLargest = arr[i]
    }
}

console.log(`The second largest number in array ${arr} is ${secondLargest}`)


// finding smallest number in an array
let arr2 = [12,34,5,67,89,1,4]
let smallest = arr2[0]

for (let i = 1; i < arr2.length; i++) {
    if (arr2[i] < smallest) {
        smallest = arr2[i]
    }
}

console.log(`The smallest number in array ${arr2} is ${smallest}`)