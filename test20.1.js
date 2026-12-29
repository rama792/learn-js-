// Control flow in js
//if statement
// if (condition){// jo condition hogi wo true hona chahiye tabhi if statement ke andar scope ko execute kr payege 
//  //false hai to code execute nhi hoga  

// }


//<, >, <=,>=,==,===,!=,!==

// if (2 =="2"){
//     console.log("executed")
// }

// if ( 2==="2"){
//     console.log("executed")
// } //never executed


// if (2 !=3){
//     console.log("execute")
// }


// const temprature = 41
// if (temprature <50){
//     console.log("less than 50");

// }
// console.log("temprature is greater than 50")// ab is case hoga kya ki dono console print ho jayege isi ko hatane ke liye hum else ka use karte hai 

// const temprature = 41
// if (temprature <50){
//     console.log("less than 50");

// }else{
// console.log("temprature is greater than 50")// ab ya to if statement consolehogi ya phie else statement
// }

//console.log("execute")// aur scope ke bahar hai to ye to hamesha hi execute hogi


// const score = 200
// if (score >100){
// const power = "fly"
// console.log(`User power: ${power}`)
// }
// //console.log(`User power: ${power}`) // power variable ko access nhi kar payega throw error


// const score1 = 200
// if (score1 >100){
// var power = "fly"
// console.log(`User power: ${power}`)
// }
// console.log(`User power: ${power}`) //var ke case me ye power wala variable scope ke bahar bhi access ho jayega
//kyuki var ka scope totally global rahta hai 
//best coding kya hai ki scope ke andar ka variable kabhi bhi accessible nhi hona chahiye
// hum isiliye let and const use karte hai


//shorthand notation
// const balance = 1000
// if (balance >500) console.log("test") // isme scope automatic aa jata hai isko imlicit scope bolte hai 
// isme single line consolehi perfom kar sakte hai lekin ye bilkul kabhi bhi use nhi karni chahiye
  


// nesting conditions for multiple conditions
// const balance = 1000
// if (balance < 500){
// console.log("less than 500")
// }else if(balance < 750){
//     console.log("less than 750")
// }else if(balance < 900){
//     console.log("less than 900")
// }else {
//     console.log("less than 1200")
// }// less than 1200


// const userLoggedIn = true
// const debitCard = true

// if (userLoggedIn && debitCard){ // is case me dono conditions true hona chahiye left or right wali 
//     console.log("Allowed for buy something")
// }


// const userLoggedIn = true
// const debitCard = true

// if (userLoggedIn && debitCard && 2 ==3 ){ // is case me yadi ek bhi condition false hui to hum us statement ko kabhi execute nhi kar payege
//     console.log("Allowed for buy something")
// }


const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2===3  ){ // is case me yadi ek bhi condition false hui to hum us statement ko kabhi execute nhi kar payege
    console.log("Allowed for buy something")
}
if (loggedInFromGoogle ||  loggedInFromEmail){ // is case me atleast ek condition true hona chahiye ||(left condition true ya fir right condition true)
     console.log("userLogged in")
}



