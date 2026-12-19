// first class function 
//  higher order function
// callback function

function name(){
    return "priyanshi kumari vishwakarma"  // first class function
}
function education(){
    return "btech 3rd year"// first class function 
}
function student(fn,str){      // wo function jo apne andr another function  ko as a parameter le higher order function kehlata hai
  return fn() + " "+  str;
}
let result = student(name,"age -20years"); // jo function andr pass ho jaise abbi name wohh callback function kehlata h
console.log(result)
