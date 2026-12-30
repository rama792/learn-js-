// high order loops in js
//high order loops mostly array specific loops hote hai
//for of 

// const arr = [1,2,3,4,5,6]
// for (const num of arr) {
//    console.log(num) 
// }


// const greetings = "Hello Ankit"
// for (const greet of greetings){
//     console.log(`Each char is ${greet}`)
// }



//Maps
const map = new Map ()
map.set('IN',"INDIA") // map me value unique hoti hai isko hum do same entries nhi de sakte hai 
map.set('USA',"United states of America")
map.set('Fr',"France")
console.log(map)// jis order me entries dete hai usi order me print bhi hota hai

for (const[key,value]of map){
    console.log(key,':-',value);
}

// const myObject = {
//     'game1':'NFS',
//     'game2':'bgmi'
// }
// for (const [key,value] of myObject){ // ye object syntax kabhi iterate nhi hoga objects ke liye
//     console.log(key,':-',value);
// }

