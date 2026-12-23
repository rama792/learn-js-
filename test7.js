// // Numbers And Maths
// const salary = 2000;
// console.log(salary); // js already detected is num because it dynamic type language

// const balance = new Number(100)
//  console.log(balance);// there we are already defined its a number
//  console.log(typeof balance)//obj
// console.log(balance.toString()); //return as string for check also console with typeOf
// console.log(typeof balance.toString());


// // console.log(balance.toFixed(2))// give us two digits after . like 100.00 mainly used in ecommerce app calculate like gst percentage 
   


// // const number = 12.46956
// // console.log(number.toPrecision(3))//interesting priority jo haina wo decimal ke pahle hai 



// // const num2= 1000000;
// // //console.log(num2.toLocaleString())//maan lo kabhi kisi value ke 0 count karne me problem face hoti hai to usko lacaleString ke through hum commas se seprate kr sakte hai(us number system)
// // console.log(num2.toLocaleString('en-IN'));// return indian num system



// // maths
// console.log(Math);
// //math is predefined keyword in js is object type

// console.log(Math.abs(-4));
// // to return absolute value means jo bhi minus ki value hogi wo plus ki ho jayegi aur jo value plus ki hogi wo already plus ki rahegi usme no change

// console.log(Math.round(4.6));//return 5 mean 4.6 ka round of perform hoga
// console.log(Math.ceil(4.2));// isme bhi round of hi perform honga lekin 4 ke baad wala number print hoga 5 (ceil= ceilling=top)
// console.log(Math.floor(4.9));//ab ye bottm wali value lega 4 (floor = down= bottom)
// console.log(Math.min(-4,2,3,4,5,6));//-4
// console.log(Math.max(-4,2,3,4,5,6));//6

// console.log(Math.random());// it gives us random number between 0 to 1 always in decimals

// ==========================================
// 10. RANDOM NUMBER BETWEEN 1 TO 11 (DECIMAL)
// ==========================================

// Math.random() * 10 se 0 se lekar 10 se chhoti value milti hai.
// +1 karne se range 1 se lekar 11 se chhoti ho jati hai.
// Isme decimal values bhi aa sakti hain.

console.log(Math.random()*10+1);

// ==========================================
// 11. RANDOM INTEGER BETWEEN 1 TO 10
// ==========================================

// Math.random() * 10 se 0 se lekar 10 se chhoti decimal value milti hai.
// Math.floor() decimal ko neeche wale integer me convert karta hai.
// +1 karne se minimum value 1 aur maximum value 10 ho jati hai.
console.log(Math.floor(Math.random()*10)+1);


// ==========================================
// 12. RANDOM INTEGER BETWEEN CUSTOM MIN AND MAX
// ==========================================

// Jab hume apni choice ki range me random number generate karna ho.

// min = Starting value
// max = Ending value
const min = 10
const max = 20
// (max - min + 1) = Total possible integers ki range.
// Math.random() = Random decimal generate karta hai.
// Math.floor() = Decimal ko integer banata hai.
// + min = Random number ko minimum range se start karata hai.

// Output: 10 se 20 ke beech koi bhi random integer.
// 10 aur 20 dono included hain.
console.log(Math.floor(Math.random() * (max -min +1)) + min)



