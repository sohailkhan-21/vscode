//synchronous means that things happen one after another in order 
//The program waits for one task to finish before moving to another next task
//Asynchronous means that task can happen at same time,or the program can start a task and move
//to another  task without waiting for the first task to finish
//You can do other things while waiting for task
    
//call back
//call back is like telling someone "when you finish doing something, call me back and let me know"

//definition a callback function is simply function that you pass as an argument to another function.
//the function you pass callback to will call it back after it has finished task
function school(callback){
    setTimeout(()=>{console.log("go to school");
        callback()
    },2000);

}
function study(callback){
    setTimeout(()=>{console.log("study well");
        callback()
    },1000);

}
function top(){
    setTimeout(()=>{console.log("top in class");
        
    },500);

}
//Callback hell
study(()=>{
    school(()=>{
        top(()=>{        })
    })
})
