// Array in js
const MyArr = [0,1,2,3,5,2]
// console.log(MyArr[1])



// const myHeros = ["shaktiman", "iron-man"]

// const myArr2 = new Array(1,2,3,4)


// // Array methods
// // MyArr.push(6)// add at the end and change the array
// // MyArr.push(7)
// // MyArr.pop()//remove element from the end
// // console.log(MyArr)

// MyArr.unshift(8)//add at the begining the array iska break point kya ki ye sari array elements ko shift karni hoti hai small arrays me thik hai lekin bade and complex array me problem hoti hai

//  MyArr.shift()
// console.log(MyArr)



// console.log(MyArr.includes(9))
// console.log(MyArr.indexOf(9))//-9 because 9 is not exist in the array
// console.log(MyArr.indexOf(3))



// const newArr = MyArr.join()// converts array into strings
// console.log(MyArr)
// console.log(newArr)
// console.log(typeof newArr)// string


// slice and splice
// console.log("A",MyArr);
// const myn1 = MyArr.slice(1,3)
// console.log(myn1)// last index never added

console.log("B" , MyArr);

const myn2 = MyArr.splice(1,3)
console.log(myn2)//last range includes but changes the ariginal array
console.log(MyArr)// returns [0,5,2] print rest elements
