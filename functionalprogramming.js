// functional programming is a paradigm programing where functions are first class citizens,and the focus is on pure functions ,
// immutability,and function composition

// let obj = {
//     name: "priyanshi"
// }
// function changename(name){
//     let newobj = obj.name = (name)
//     return newobj;
// }
// console.log(changename("shrustii"))
// console.log(obj)

// avoid side effects 

// function changefirstletter(str){
//  let newstr = str[0].toUpperCase()+str.slice(1);
//  return newstr;
// }
//  let newstr = changefirstletter("hello");
//  console.log(newstr);

// reuseand or compose logic  compose = in this we built small reusable function and compose them

// generate username 


// let tolower = (str)=>{
//    return str.toLowerCase();
// }

// let replacespace = (str)=>{
//    return str.replaceAll(" ","");
// }

// let attherate = (str)=>{
//    return str = `@${str};`
// }
// function generateusername(str){
//     return attherate(replacespace(tolower(str)))
// }
// let result = generateusername("Priyanshi vishwakarma");
// console.log(result)




// don't iterate = avoid for,while use map,filter 

// return only even numbers of an array


let arr = [1,2,3,4,5,6,7,8];
let even =[];
for(let i=0;i<arr.length;i++){
    if(arr[i]%2 == 0){
        even.push(arr[i])
    }
}
console.log(even)

let evenarr = arr.filter((val)=>{
    return val%2 ==0;
})
console.log(evenarr)

 