function task(name,time){
  return new Promise((resolve,reject)=>{
    let num= Math.floor(Math.random()*10)+1;
    console.log(num);
    setTimeout(()=>{
      if(num<=5){
        resolve(`${name} Done`);
      }else{
        reject("Weak Connection");
      }
    }, time);
});
};

async function runtask(){
try{
  let res1=await task("Downloading file...", 2000);
  console.log(res1);
  let res2=await task("Processing file...", 1500);
  console.log(res2);
  let res3=await task("File saved", 1000);
  console.log(res3);
}
catch(error){
  console.log("Error occured:",error);
}
}
runtask();
