function countTarget(arr, target) {
    let count = 0
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            count++
        }
    }

    return {success: count > 0, count: count}
}

let array = [1,1,1,8,7,2,3,4,5,6,7,8,9,0,1]
let number = 1

console.log(countTarget(array, number))