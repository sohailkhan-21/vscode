//function
/*1.function   
  2.anonymous function 
  3.immediate invoke function  
  4.arrow function */


//syntax
//function name (){}

function box(){

     var a= 12;
    var a=22;
 
 console.log(a);

 let b=25;
 b=35;
 console.log(b);

const c="javascript";

console.log(c);
};
box();
//////////////////////////////////////////////////////////////////////
//function statment declaration-parameter & argument
function box3(wishes){
    console.log(wishes);
    
}
box3("hello world calling function");
//////////////////////////////////////////////////////////////////////
//anonymous function 
let js=function (hi)
{
    console.log(hi);
}
js("hello world anonymous function");

const tg=function(telugu){
    console.log("capital of telangana ==>",telugu);
}
tg("hyderabad")

/////////////////////////////////////////////////////////////////////
//immediate invoke function expression

//(function(parameter){})(value_for_function_parameter)
(function(life){
console.log(life);
})("hello invoke function");


(function (tamil){
    console.log("capital of tamilnadu ==>",tamil);
})("chennai ");

///////////////////////////////////////////////////////

//arrow function
//syntax        (function_parameter)=>{}   call function outside
let arrow_variable =(out)=>{console.log(out)}
arrow_variable("arrow function called")

////////////////////////////////normal function////////////////////////////////////
function veg(){
    console.log("call for veg only");
    
}
function non_veg(biryani){
    console.log("call for non veg only",biryani);
    
}
non_veg("chicken")
veg()