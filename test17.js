// Arrow functions & This keyword
const user = {
    username :"Ankit",
    price:999,
    welcomeMessage:function (){
        console.log(`${this.username} , welcome to website`) // for access current context
        console.log(this)
    }

}
// user.welcomeMessage()
// user.username = "Dev"// current conetxt changed
// user.welcomeMessage()

// console.log(this) // {}



// function one (){
//     let username = "Ankit"
//     console.log(this.username)//undefined
// }
// one()



// const one = function (){
//     let username = "Ankit"
//     console.log(this.username); // undefined
// }
// one()

//Arrow function 
// const one = ()=>{
//     let username = "Ankit"
//     console.log(this)
// }
// one()


// const addTwo = (num1,num2) =>{
// return num1 + num2
// }
// console.log(addTwo(3,5))


// const addTwo = (num1,num2) =>{
// return num1 + num2 // this is explicit return 
// }
// console.log(addTwo(3,5))



// arrow function me curly braces use kiya to return likhna hi padega otherwise nhi lukna padega
// const addTwo = (num1, num2) => (num1 + num2)
// console.log(addTwo(3,4)) // this is called implicit return 



//same as for objects 
const addTwo = (num1, num2) => ({username: "Ankit"})
console.log(addTwo(3,4)) // {username: "Ankit"}


