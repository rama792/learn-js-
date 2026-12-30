//for each loop 
// const coding = ["ruby","swift","scala","rust","java","javascript"]

// coding.forEach(function (val){
// console.log((val))
// })


const coding = ["ruby","swift","scala","rust","java","javascript"]

coding.forEach((val) => { // by arrow function
   // console.log(val)
})

const arr =["lorven","finecast","cyzen","Angel"]
function printME (item){
    //console.log(item)
}
arr.forEach(printME)


arr.forEach((item,index,arr)=>{
   // console.log(item,index,arr)
})




const myCoding = [
    {
        langName:"JAvascript",
        langFilename:"js"
    },
     {
        langName:"Java",
        langFilename:"java"
    },
     {
        langName:"python",
        langFilename:"py"
    }
]
myCoding.forEach((item) =>{
    console.log(item.langName);
})


