// // filter and reduce methods 


// // const languages = ["js","rust","java","python","scala","html"]
// // const values = languages.forEach((item) => {
// //     //console.log(item);
// //     return item //forEach kabhyi bhi value return nhi karta ye undefined return karta hai
// // })


// const myNums = [1,2,3,4,5,6,7,8,9,10]
// const newNums=myNums.filter((num)=>  {
   
//      return num > 4
   
// }

// )
// console.log(newNums)




// const books = [
//     {
//         title: "The Alchemist",
//         genre: "Fiction",
//         publicationYear: 1988,
//         modificationYear: 2005
//     },
//     {
//         title: "Atomic Habits",
//         genre: "Self-Help",
//         publicationYear: 2018,
//         modificationYear: 2023
//     },
//     {
//         title: "Rich Dad Poor Dad",
//         genre: "Finance",
//         publicationYear: 1997,
//         modificationYear: 2022
//     },
//     {
//         title: "Wings of Fire",
//         genre: "Biography",
//         publicationYear: 1999,
//         modificationYear: 2015
//     },
//     {
//         title: "The Psychology of Money",
//         genre: "Finance",
//         publicationYear: 2020,
//         modificationYear: 2024
//     },
//     {
//         title: "Ikigai",
//         genre: "Self-Help",
//         publicationYear: 2016,
//         modificationYear: 2022
//     },
//     {
//         title: "Harry Potter",
//         genre: "Fantasy",
//         publicationYear: 1997,
//         modificationYear: 2018
//     },
//     {
//         title: "The Great Gatsby",
//         genre: "Fiction",
//         publicationYear: 1925,
//         modificationYear: 2010
//     },
//     {
//         title: "Sapiens",
//         genre: "History",
//         publicationYear: 2011,
//         modificationYear: 2020
//     },
//     {
//         title: "Deep Work",
//         genre: "Self-Help",
//         publicationYear: 2016,
//         modificationYear: 2021
//     }
// ];

// // 1. Filter books by genre
// const userBooks = books.filter((bk) => bk.genre === "Finance");
// console.log(userBooks);

// // 2. Books published after 2000
// const publishedBooks = books.filter((bk) => bk.publicationYear > 2000);
// console.log(publishedBooks);

// // 3. Books modified after 2020
// const modifiedBooks = books.filter((bk) => bk.modificationYear > 2020);
// console.log(modifiedBooks);

// // 4. Books published before 2000
// const oldBooks = books.filter((bk) => bk.publicationYear < 2000);
// console.log(oldBooks);

// // 5. Self-help books published after 2015
// const selectedBooks = books.filter((bk) => {
//     return bk.genre === "Self-Help" && bk.publicationYear > 2015;
// });

// console.log(selectedBooks);




//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++//
// const myNUmbers = [1,2,3,4,56,7,88,10]
//  const newNums =myNUmbers.map((num) =>{ return num +10})// dono console me output same ayega lekin jab bhi hum kisi method ya function me scope{} open karenge to return manually karana padega

//  //const newNums = myNUmbers.map ((num) => num+10)//bina scope ke automatically return mil jata hai
//  console.log(newNums)



//chaining means do teen methods aap ek sath use sakte hai
//  const myNUmbers = [1,2,3,4,56,7,88,10]
// const newNums = myNUmbers
// .map((num)=> {return num*10})
// .map((num)=>{return num+1})
// .filter((num)=>{return num>=40})
//  console.log(newNums)


 //reduce
//  const myNums = [1,2,3,4,5,6,7,8,9]
//  const myTotal = myNums.reduce(function(acc,currval){
//     console.log(`acc: ${acc} and currval : ${currval}`)
//     return acc +currval},0)
// console.log(myTotal)



//reduce by arrow function
// const myNums1 = [1,2,3,4,5,6,7,8,9]
// const myTotal1 = myNums1.reduce((acc,currval) => {return acc +currval},0)
// console.log(myTotal1)



const shoppingCart = [
    {
        itemName:"jsCOurse",
        price:2999,

    },
     {
        itemName:"Data Science",
        price:6999,

    },
     {
        itemName:"Java",
        price:8999,

    },
     {
        itemName:"PYthon",
        price:7999,

    }

]

const priceTopay =shoppingCart.reduce((acc,item) =>{ return acc+item.price},0)
console.log(priceTopay)