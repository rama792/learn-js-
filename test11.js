// objects in js
//object literals
 const mySym = Symbol("key1")
const JsUser = {
    name:"Ankit",
   "fullName":"AnkitSingh",
   [mySym]:"mykey1",
    age:24,
    location:"Rajkot",
    email:"Ankit@gmail.com",
    isLoggedIn:false,
    lastLoginDays:["Monday","Saturday"]

}

// console.log(JsUser.email)//acces with keys
// console.log(JsUser["email"])//acces with keys
// console.log(JsUser["fullName"])//acces with square notation
// console.log(JsUser[mySym])
// console.log(typeof mySym)// symbol



// JsUser.email = "AnkitSingh7787@gmail.com"
// Object.freeze(JsUser)// ab object me koi changes apply nhi honge
// JsUser.email = "AnkitSingh7725@gmail.com"
// console.log(JsUser)




JsUser.greeting = function(){
   console.log("Hello Js User") 
}

JsUser.greetingTwo = function(){
    console.log(`Hello Js user ${this.name}`)// access value with this keyword
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo())
