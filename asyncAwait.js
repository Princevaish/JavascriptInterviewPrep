// async/await is a syntactic sugar over promises in JavaScript, making asynchronous code look more like synchronous code. It allows you to write asynchronous code in a more readable and maintainable way.

// async keyword is used to declare an asynchronous function.
// await keyword is used to pause the execution of an async function until a promise is resolved or rejected.

async function fetchData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

fetchData();