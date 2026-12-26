// JSON 

// json stands for javascript object notation 
// it is lightweight data format 

// let json ={
//     "name" : "priyanshi vishwakarma ",
//     "year" : 3,
//     "course " : "btech"
// }
 
// all datatypes it allows - number,string,null,boolean,object ,array
// json - too strict
// we write  keys and values inside " "

// API stands for application programming interface 

 async function fetchdata(){
    let response = await fetch(`https://jsonplaceholder.typicode.com/posts`) // await - jab tak data n aa jaye 
console.log( await response.json())
}
fetchdata();
