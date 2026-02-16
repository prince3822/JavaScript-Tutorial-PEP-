// let marks=[79,89,69,78];
// const result=marks.some((marks)=>{ //some me koi ek condition satisfy honi chahiye
//     return marks > 50;
// });
// if(result) console.log("Pass");
// else console.log("Fail");

let marks=[79,99,69,78];
const result=marks.every((marks)=>{  //every me sare marks satisfy hone chahiye
    return marks > 50;
});
if(result) console.log("Pass");
else console.log("Fail");