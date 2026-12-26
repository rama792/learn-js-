//scopes
// let a = 10
// const b = 20
//  var c = 30

//  {}// curly braces is almost scope
//  console.log(a)
//  console.log(b)
//  console.log(c)



// nested scope
function one(){
    const userName = "Ankit"

    function two (){// function nesting 

        const website = "Udemy"
        console.log(userName)// nested function ke andar main function ko access kar sakte hai 
    }
    //console.log(website);// refrence error
    //two()// function call
}
//one()



if (true){
    const userName = "Ankit"
    if(userName === "Ankit"){
        const website = " youtube"
        //console.log(userName + website) // Ankit youtube
    }
   // console.log(website); // error cannot accessed
}

//console.log(username);// error cannot accessed 


// types of two function 
console.log(addone(5))
function addone (num){
    return num+1
}



// addTwo(5) // returns an error addtwo(5) is not accesible by hoisting

const addTwo = function (num){// function expression
    return num + 2 

}
addTwo(5) // run easily
console.log(addTwo(5))//return 7


