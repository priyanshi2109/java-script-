// oops in js 


// the differen t ways to create and use object in js
// object literals 
// factory functions 
// cunstruction functions
// class syntax (ES6)

// object literal is a way to create an object we also say singleton object


// let obj = {
//     name: "priyanshi",
//     education : " btech 3Rd year", // properties 
//     clgname : function(){
//         console.log("baderia global institute of engineering and management") // method
//     }
// }
// console.log(obj)


// factory function - we can pas different keys in same object we dont have to use different objects for different keys 

// example

// function Student(name,education){
//      return {
//     myname:name ,
//     education, // properties 
//     clgname : function(){
//         console.log(` ${this.myname}  ${this.education}`) // method
//     }
//      }
// }
// let result = Student("priyanshi","4thyear");
// console.log(result)
// result.clgname()

//cunstructor function

// js , new keyword is used to create an instance of an object from a constructor function or class


function Student(name ,age,course){
    this.name = name,
    this.age = age ,
    this.course = course
}
const s1 = new Student("priyanshi",20,"btech");
const s2 = new Student("priyanshi",20,"btech");
console.log(s1)
console.log(s2)