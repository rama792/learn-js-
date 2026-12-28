//For loop with break and continue(iterations)
for (let i =0; i<=10;i++){
    const element = i;
    if (element == 6){
        console.log("6 is best number")
    }
    //console.log(element);
}
//console.log(element) ye kabhi execute hi nhi hoga because it is not accessible in outer scope


for (let i = 0; i <= 20; i++) {
    //console.log(`outer loop value:${i}`)
   for (let j = 0; j <=10; j++) {
   //console.log(`inner loop value${j} and inner loop{i}`)
    
   }
    
}


let myArray = ["Ankit", "Sahil","praveen"]
//console.log(myArray.length)
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    //console.log(element)
}

//break and continue
// for (let i = 0; i <=10; i++) {
//   if (i==6){
//     console.log(`Detected 6`)
//     break // ye break 5 print karne ke baad loop ko break kar dega jaise hi 6 print hoga aur scope se bahar nikal jayega
//   }
//     console.log((`value of i is ${i}`))
// }


for (let i = 0; i <=10; i++) {
  if (i==6){
    console.log(`Detected 6`)
    continue //di gyi condition ko ek bar ke liye skip kar dega aur baki sab print kar dega 6 ke alawa

  }
    console.log((`value of i is ${i}`))
}