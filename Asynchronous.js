// Asynchronous - asynchronous means multitasking 
// js is bydefault synchrounous in nature we can make in asynchronous nature 

// synchronous 

// console.log("task 1 ");
// console.log('task 2 ');
// console.log(" tsak 3 ");


// asynchronous 

console.log("start");
setTimeout(function(){
  console.log(" async task done ") // it will not block another task
},3000)
console.log("end")


// why do we get promise instead of data 

// API calls are asynchronous in nature 

// fetching data maybe take time like 200ms , 2s or more 
// javascript doesnt want to stop everything thats why it takes promise instead of API data


async function fetchdata(){
let response = await  fetch("https://jsonplaceholder.typicode.com/posts");
console.log( await response.json())
}
fetchdata();