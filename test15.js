// functions 
//rest operator
// rest and spread operator same hote hai unke use case se humm define kr pate hai ki ye reat operator hai spread operator

// function addCartPrice (...num1) {
// return num1
// }
// console.log(addCartPrice(100,200,400)) // [100,200,400]

function addCartPrice (val1,val2,...num1) {
return num1
}
// console.log(addCartPrice(100,200,400)) // [400] kyuki 100val1 me aur 200 val2 me store ho gyi hai

const user = {
    username:"Ankit",
    price:199
}

function handleObject (anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`)
}
// handleObject(user)
handleObject({
    username:"Ankit",
    price:299
})



// arrays
const myNewArr = [200,400,600,100]
function returnSecondValue  (getArr){
return getArr[1]
}
console.log(returnSecondValue(myNewArr))