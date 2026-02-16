// function greet(){
//     console.log("Namaste...!!")
// }
// greet()

// (function greet(){
//     console.log("Namaste...!!")
// })()

// let score=99
// let result = score>50 && "Pass"
// console.log(result)

// let score=65
// switch (true){
//     case (score<=50):{
//         console.log("Grade A");
//         break;
//     }
//     case (score <= 60):{
//         console.log("Grade A+");
//         break;
//     }
//     case (score <= 70):{
//         console.log("Grade O");
//         break;
//     }
//     default:
//         console.log("Fail")
// }

// let subject = "HTML"
// switch(subject){ // default it chack value and data  type
//     case "HTML":{
//         console.log("HyperText Markup language");
//         break;
//     }
//     case "CSS":{
//         console.log("Cascading style sheet");
//         break;
//     }
//     case "JS":{
//         console.log("java Script");
//         break;
//     }
//     case "MERN":{
//         console.log("MongoDb Express React Node");
//         break;
//     }
//     default:{
//         console.log("None");
//     }
// }

const name = ['Prince','Nikhil','Ram']
// name.forEach((name)=>{
//     console.log(name)
// })

name.forEach((name, index)=>{
    console.log(index,name)
}) 