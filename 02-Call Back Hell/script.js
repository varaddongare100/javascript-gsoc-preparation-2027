

function getfood(callback1){
           setTimeout(()=>{
           const food = "pasta"
           console.log("Your food is ready :", food);
            callback1(food);
           } ,2000 );
}

getfood(function(food){
   console.log("Enjoy your ", food ," sir !!");
   
});