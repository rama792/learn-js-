//IIFE Immediately Invoked Function Expression 
(function one (){ //function definition // named iife
    console.log(`DB CONNECTED`)
}
)(); //function call

// do iife ek file me likhna hai to ; (semicolon lagana bahut jaroori hai nhi to kabhi bhi iife execute hi nhi hoga)


((name) =>{ // unnamed iife
    console.log(`DB CONNECTED TWO ${name}`);
})("Ankit")






