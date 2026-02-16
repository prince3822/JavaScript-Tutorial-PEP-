// function add(a, b){
//     console.log(arguments);
//     //console.log(b);
// }
// add(4, 5, 8, 9);

// function add(...arr){
//     let sum =arr.reduce((total, num)=>total+num, 0);
//     return sum;
// }
// const result = add(1,5,90,7);
// console.log(result);

const add =() =>{
    console.log(arguments)
};
const result = add(1,2,5,9);
console.log(result);