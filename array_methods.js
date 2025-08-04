//Array methods
//push():to add elements to array at the last
// pop():to remove  last element from array
// shift():remove first element from Array
// unshift():add new element in  begining of  array
// splice():add or remove element from array
// syntax   variable_name.splice(indexedDB,0 or 1,value)
// sort():elements in order
// reverse(): reverse the order of array elements

let a = [12,13,14,15,16,17]
a.push(69,70)
console.log(a);

let b= [12,13,14,15,16,17]
b.pop()
console.log(b);

let c=[12,13,14,15,16,17]
c.shift()
console.log(c);

let d = [12,13,14,15,16,17]
d.unshift(8,9)
console.log(d);

let days=["sunday","monday","tuesday","thursday","friday","saturday"]
days.splice(3,0,"wednesday")//0,1 for adding and replacing
console.log(days);

let abc=[1,2,3,4,10,11,12,22]
console.log(abc.sort());

let rev="liahos"
console.log(rev.split("").reverse("").join(""));





