// set time out is used to execute a function after a specified delay, while set interval is used to execute a function repeatedly at specified intervals.

// setTimeout example
setTimeout(function() {
    console.log("This message is displayed after 2 seconds");
}, 2000);

// To stop the setInterval, you can use clearInterval and pass the interval ID returned by setInterval
let intervalId = setInterval(function(){
    console.log("This message is displayed every 3 seconds");
}, 3000);
// To stop the interval after 10 seconds
setTimeout(function() {
    clearInterval(intervalId);
    console.log("Interval stopped");
}, 20000);