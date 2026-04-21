//promises in javascript are a way to handle asynchronous operations. A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. Promises allow you to write asynchronous code in a more synchronous and readable manner, avoiding callback hell.

// A promise can be in one of three states:
// 1. Pending: The initial state, neither fulfilled nor rejected.
// 2. Fulfilled: The operation completed successfully, and the promise has a value.
// 3. Rejected: The operation failed, and the promise has a reason for the failure.

const data={name:"John",age:30};

// Creating a promise
const myPromise = new Promise((resolve, reject) => {
    // Simulating an asynchronous operation using setTimeout
    setTimeout(() => {
        // Simulating success        resolve(data);
        // Simulating failure        // reject("An error occurred");
        resolve(data);
    }, 2000);
    console.log("Promise created, waiting for it to be fulfilled or rejected...");
});

// Consuming the promise
myPromise
    .then(result => {
        console.log("Promise fulfilled with data:", result);
    })
    .catch(error => {
        console.error("Promise rejected with error:", error);
    });