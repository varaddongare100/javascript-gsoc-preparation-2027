  

  function registerStudent(callback1){
    setTimeout(()=>{
                const name = "Rahul";
                // console.log(" Name of students :", name);
                callback1(name);
    },2000);

  }

   function generateID(name , callback2){
    setTimeout(()=>{
                const studentID = name + "2323" ;
                // console.log(" Name of student ID :", studentID);
                callback2(studentID);
    },2000);

  }

   function confirmRegistration(studentID , callback3){
    setTimeout(()=>{
                const confirmation = "yes" ;
                // console.log(" final confirmation :", confirmation);
                callback3(confirmation);
    },2000);

  }

registerStudent((name)=>{
            console.log(" Name of students :", name);
    generateID(name, (studentID)=>{
            console.log(" student ID is :", studentID);
        confirmRegistration(studentID, (confirmation)=>{
            console.log(" final confirmation :", confirmation);
            console.log("Registration confirmed for:", name);
            
        })
    })

});