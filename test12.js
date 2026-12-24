// objects in depth
//with constructor (singleton)
const tinderUser = {}
 tinderUser.id = "123abc"
 tinderUser.name = "Ankit"
 tinderUser.isLoggedIn = false

// console.log(tinderUser)

const User1 = {
    email :"ankit7725@gmail.com",

    fullName:{//nested objects
        userfullName:{
            firstName:"Ankit",
            lastName:"Singh"
        }
    }
}
console.log(User1.fullName.userfullName.firstName)//Ankit


const obj1 = {
    1:"A",
    2:"B"
}

const obj2 ={
    3:"C",
    4:"D"
}

//const obj3 = {...obj1,...obj2}// concat array

const obj3 = Object.assign({},obj1,obj2)// with object.assign isme sari object value {} iske andar store hogi
console.log(obj3)



const users = [
    {
        id:1,
        email:"Ankit@gmail.com",


    },
     {
        id:2,
        email:"St@gmail.com",
        

    },
     {
        id:3,
        email:"Ft@gmail.com",
        

    },
     {
        id:4,
        email:"E@gmail.com",
        

    },
     {
        id:4,
        email:"Singh@gmail.com",
        

    }
]

users[1].email
console.log(tinderUser)

console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser))
console.log(tinderUser.hasOwnProperty('isloggedIn'))
