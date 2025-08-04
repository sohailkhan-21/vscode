//setTimeout() is a javascriptfunction that allows you to delay the execution of block of code for specific time.

//setTimeout is used when you want to delay something in your program for specific time,
// but you dont want to stop the program from doing other things while waiting.

function walk (){
    setTimeout (()=>{console.log("Take dog for a walk prirority 2");},700);
}
function clean (){
   setTimeout(()=>{console.log("clean your room ASAP priority 3");
   },2000)
}
function study(){
setTimeout(()=>{console.log("study for first priority 1");
},500)
}
walk();   //2
clean(); //3
study();//1