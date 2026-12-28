// execution context
//global execution context (this)
//Funtional executional context
//Eval execution context
//memory creation phase
//Execution phase

let val1 = 10
let val2 = 5
function addNum (num1, num2){
   let total = num1+ num2 
   return total
}
let result1 = addNum (val1,val2)
let result2 = addNum(10,2)


//LIFO last in first out in call stack
function one (){
    console.log("one")
}

function two(){
    console.log("two")
}

function three(){
    console.log("three")
}
one()
two()
three()