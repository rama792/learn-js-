// operations in js
let value = 4;
let negvalue = -value;
console.log(negvalue);


// tricky things 
let str1="hello";
let str2 = "Ankit";
let str3 = str1+str2;
console.log(str3);


// it is simple but we are getting problem in 
// console.log("1"+2);//12
// console.log(1+"2");//12
// console.log("1"+2+2);//122
// console.log(1+2+"2");//32 is line ko likhne ka tarika hota hai
// console.log((1+2)+"2");
// mainly ye hai yadi string pahle hai to sabhi characters string me convert honge 
//lekin yadi string last me hai to pahle suru ka operation perform hoga phir string me concat honga


console.log(true);//true
console.log(+true);//1 true is already a boolean
// console.log(true+);//error



let gameCounter = 100;
//gameCounter++;
++gameCounter;// return same op but prefix or postfix operator
console.log(gameCounter)//101

