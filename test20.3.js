// for truthy or falsy value
const userEmail = "A@ankitsingh.ai"
if (userEmail){
    console.log("Got user email")
}else{
    console.log("Dont have user email")
}

//falsy values === false,0,-0,bigInt(0n),"",null,undefined,NaN,
//truthy values === [],true,"0","false"," ",{},function(){},
//for detect empty array
const array = []
if (array.length === 0){
    console.log("Array is empty")
}

//for detect empty objects
const Obj = {}
if (Object.keys(Obj).length ===0){
    console.log("Object is empty")
}


console.log(false == 0) // true // lekin === false de dega
console.log(false== "")//true    lekin === false de dega
console.log(0 == "")// ture   lekin === false de dega



// Nulish Coalescing Operator (??): null undefined 

let val ;
// val1 = 5 ?? 10 // return 5 first value assign hogi 
// val1 = null ?? 10 // return 10 //value assign hoti hai yadi value response nhi hai to null assign hoga
// val1 = undefined ?? 15 // 15
val1 = null ??10 ??15 //first value assign hogi matlab 10
console.log(val1)


// ternary operator
//condition? true :false
const teaPrice =100
teaPrice <= 80 ? console.log("less than 80"): console.log("more than 80")
