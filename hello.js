// class rectangle{
//     constructor(width, height, color){
//         this.width=width;
//         this.height=height;
//         this.color=color;
//     }

const { readFile } = require("fs");

// const { resolve } = require("path");

//     area(){
//         const area =this.width*this.height;
//         return area;
//     }

//     paint(){
//         console.log('painting with color - ' + this.color);
        
//     }
// }


// const rect = new rectangle(4,4, "red");
// const area = rect.area();
// console.log(area);
// rect.paint();


// const map= new Map();
// map.set("name", "sourav");
// map.set("age",21);
// console.log(map.get("name"));

// const age=map.get("age");
// console.log(age);

// simple call back **************

// function main(){
//     console.log("hi theere");
// }

// setTimeout(main,3000);

// promisified setTimeout ******************


// function setTimeoutpromidified(ms){ 
//     return new Promise(resolve => setTimeout(resolve, ms));
    
// }

// function main(){
//     console.log("hello how are you");
// }
// setTimeoutpromidified(3000).then(main);


// &&&&&&&&&&&&&&&&&&&&&&&&&&&&&
// Q: Write code that
// logs hi after 1 second
// logs hello 3 seconds after step 1
// logs hello there 5 seconds after step 2

// // ########### has callback hell ########

// setTimeout(function(){
//     console.log("hi");
// setTimeout(function(){
//     console.log("hello");
// setTimeout(function(){
//     console.log("hello there")
// },5000);
// },3000);
// },1000);


// ############### does not have callback hell #####################

// function step3Done() {
//     console.log("hello there");
//   }
  
//   function step2Done() {
//     console.log("hello");
//     setTimeout(step3Done, 5000);
//   }
  
//   function step1Done() {
//     console.log("hi");
//     setTimeout(step2Done, 3000);
//   }
  
//   setTimeout(step1Done, 1000);
  

// ################# promisified ssetTimeout with callback hell ######################


// function setTimeoutpromisified(ms){
//     return new Promise(resolve=>setTimeout(resolve,ms));

// }

// setTimeoutpromisified(1000).then(function(){
//     console.log("hi");
//     setTimeoutpromisified(3000).then(function(){
//         console.log("hello");
//         setTimeoutpromisified(5000).then(function(){
//             console.log("hello there");

//         });
//     });
// });


// ############# promisified withouut  callback hell #################


// function setTimeoutpromisified(ms){
//     return new Promise(resolve=>setTimeout(resolve,ms));
// }


// setTimeoutpromisified(1000)
// .then(function(){
//     console.log("hi");
//     return setTimeoutpromisified(3000);
// })
// .then(function(){
//     console.log("hello");
//     return setTimeoutpromisified(5000);
// })
// .then(function(){
//     console.log("hello there");
// });

const fs=require("fs");


function readfile( f){
   
        fs.readFile("a.txt","utf-8", function(err,data){
            f(data);
        })
    };

function read(fileName){
    return new Promise(readfile);
}

function callback(contents){
        console.log(contents);
    }


const p=read("a.txt");

p.then(callback);