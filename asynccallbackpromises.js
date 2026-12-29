// async js
// js is a single threaded language.it means it does one thing at a time 
// callback 
//  callback is always is a function
// function jo as a argument pass kr rhe hote hain callback function kehlate hain
// HOD (higher order function ) wo function hote hai jo apne andr callback function le raha hota h as a argument



// function HOD(name,callback){
//    callback(name);
// }
// function printname(name){
//     console.log("hello " ,name)
// }
// HOD("prianshiii " ,printname)


// promises

// a promise is a special object to represent a task that will finish in the future
// agr promise pending hai toh catch or then dono nahi chalnge
let p1 = new Promise((resolve,reject)=>{
    //  resolve("data fetched successfully....");
    reject("something went wrong...")
     
})
 console.log(p1)
 p1.then((data)=>{                   // if promise is  resolve then p1.then will run 
   console.log(data)
 }) .catch((error)=>{                   // if promise is reject then cath will cath the error 
   console.log(error)
})



