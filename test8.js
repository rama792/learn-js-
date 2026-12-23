
// ==========================================
// DATE OBJECT IN JAVASCRIPT
// ==========================================

// Current date aur time return karta hai.
let myDate = new Date();


// 1. toString()

// Date ko readable string mein convert karta hai.
console.log(myDate.toString());


// 2. toJSON()

// Date ko JSON string format mein convert karta hai.
console.log(myDate.toJSON());


// 3. toISOString()

// Date ko ISO format mein return karta hai (UTC).
console.log(myDate.toISOString());


// 4. toLocaleString()

// Date aur time ko local format mein show karta hai.
console.log(myDate.toLocaleString());


// 5. toDateString()

// Sirf date show karta hai, time nahi.
console.log(myDate.toDateString());

console.log(typeof myDate); // object


// ==========================================
// CREATING CUSTOM DATE
// ==========================================

// Date create karne ka format: year, month, date
let myCreatedDate = new Date(2023, 0, 23);

// Month ki counting 0 se start hoti hai.
// 0 = January, 1 = February, etc.
console.log(myCreatedDate.toString());


// Date ke saath hours aur minutes bhi set kar sakte hain.
let myCreatedDate1 = new Date(2023, 0, 23, 5, 3);

// 5 = Hours, 3 = Minutes.
console.log(myCreatedDate1.toLocaleString());


// ==========================================
// TIMESTAMPS
// ==========================================

// Date.now() milliseconds mein timestamp deta hai.
let myTimestamp = Date.now();

console.log(myTimestamp);

// Created date ka timestamp milliseconds mein deta hai.
console.log(myCreatedDate1.getTime());

// Milliseconds ko seconds mein convert karta hai.
console.log(Math.floor(Date.now() / 1000));


// ==========================================
// CURRENT DATE METHODS
// ==========================================

let newDate3 = new Date();

// Current month return karta hai (0-11).
console.log(newDate3.getMonth());

// Current year return karta hai.
console.log(newDate3.getFullYear());

// Current date return karta hai (1-31).
console.log(newDate3.getDate());

// Current weekday return karta hai (0-6).
console.log(newDate3.getDay());

// Current hours return karta hai.
console.log(newDate3.getHours());

// Current minutes return karta hai.
console.log(newDate3.getMinutes());


// ==========================================
// LOCALE STRING OPTIONS
// ==========================================

// Current weekday ka full name return karta hai.
console.log(
    newDate3.toLocaleString("default", {
        weekday: "long"
    })
);
