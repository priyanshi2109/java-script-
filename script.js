// programming paradigm = a  programmin,g paradigm is a style or way of programming

// let arr = [1,2,3,4,7,9];

// for(let i=0;i<arr.length;i++){
//     console.log(arr[i])
// }

//  let arrval = arr.map((val)=>{
//     return val=val*2;
// })
// console.log(arrval)



// imparative programming - program step  by step kaise karna hai 
// declarative programming - what you want only

// functional programming immutability pe focus karta hai

// exmaple 

let arr = [1,2,3,4,5];
function doublearray(){
   let result = arr.map((val)=>{
        return val=val*2;
    })
    return result;
}
console.log(doublearray())
console.log(arr)



