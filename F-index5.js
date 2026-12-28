function  checkResult(studentMark){

    if(studentMark>=50){
        return 'Student Pass';
    }
    else{
      return 'Student Fail';
    }
}
 let studentFinal= checkResult(60);
 console.log(`Student Result : ${studentFinal}`);