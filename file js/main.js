var Name = document.getElementById("Name")
var code =  document.getElementById("code")
var examOne =  document.getElementById("examOne")
var examTwo =  document.getElementById("examTwo")
var examThree =  document.getElementById("examThree")
var examFour =  document.getElementById("examFour")
var examFive =  document.getElementById("examFive")
var homeWork =  document.getElementById("homeWork")
var homeWorkTwo =  document.getElementById("homeWorkTwo")
var homeWorkThree =  document.getElementById("homeWorkThree")
var homeWorkFour =  document.getElementById("homeWorkFour")
var homeWorkFive =  document.getElementById("homeWorkFive")
var rowStudent =  document.getElementById("rowStudent")
var hdoor = document.getElementById("hdoor")
var shamel = document.getElementById("shamel")

var msgName = document.getElementById("msgName")
var msgCode = document.getElementById("msgCode")
var msgExamOne = document.getElementById("msgExamOne")
var msgExamTwo = document.getElementById("msgExamTwo")
var msgExamThree = document.getElementById("msgExamThree")
var msgExamFour = document.getElementById("msgExamFour")
var msgExamFive = document.getElementById("msgExamFive")
var msghomeWork = document.getElementById("msghomeWork")
var msghomeWorkTwo = document.getElementById("msghomeWorkTwo")
var msghomeWorkThree = document.getElementById("msghomeWorkThree")
var msghomeWorkFour = document.getElementById("msghomeWorkFour")
var msghomeWorkFive = document.getElementById("msghomeWorkFive")
var msgNameFact = document.getElementById("msgNameFact")
var msge = document.getElementById("msge")
var msgeShamel = document.getElementById("msgeShamel")

if(localStorage.getItem("list")== null){
    var list = []
}else{
    var list = JSON.parse(localStorage.getItem("list"))
    displayStudent()

}

function calcpoint(){
    var add = {
        name : Name.value ,
        code :Number( code.value) , 
        examOne : Number( examOne.value) , 
        examTwo :Number( examTwo.value) , 
        examThree :Number( examThree.value) , 
        examFour :Number( examFour.value ), 
        homeWork :Number( homeWork.value) , 
        hdoor :Number( hdoor.value) , 
        sum :  
               Number(examOne.value) + 
               Number(examTwo.value) + 
               Number(examThree.value) + 
               Number(examFour.value) + 
               Number(homeWork.value) +
               Number(homeWorkTwo.value) +
               Number(homeWorkThree.value) +
               Number(hdoor.value) +
               Number(homeWorkFour.value) +
               Number(homeWorkFive.value) +
               Number(shamel.value) ,

    }
    list.push(add)
    localStorage.setItem("list" , JSON.stringify(list))
    clearPoint()
    displayStudent()
}
function clearPoint(){
    Name.value = ''
    code.value= ''
    examOne.value= ''
    examTwo.value= ''
    examThree.value= ''
    examFour.value= ''
    examFive.value= ''
    homeWork.value= ''
    homeWorkTwo.value= ''
    homeWorkThree.value= ''
    homeWorkFour.value= ''
    homeWorkFive.value= ''
    hdoor.value= ''
    shamel.value= ''
}

function displayStudent(){
    var study = ''
    for(var i = 0 ; i < list.length ; i++){
        study += ` <hr class="my-2">
                <div class="col-md-6 col-lg-2 fw-bold">
                    ${list[i].name}
                </div>
                <div class="col-md-6 col-lg-2 fw-bold">
                     ${list[i].code}
                </div>
                <div class="col-md-6 col-lg-2 fw-bold">
                     ${list[i].sum} 
                </div>
                <div class="col-md-6 col-lg-2 fw-bold">
                     <button onclick="visitPage(${i})" class="btn btn-primary text-capitalize"> <span><i class="fa-brands fa-facebook"></i></span> visit page</button>
                     </div>
                     <div class="col-md-6 col-lg-2 fw-bold">
                     <button onclick="visitGroup(${i})" class="btn btn-primary text-capitalize"> <span><i class="fa-brands fa-facebook"></i></span> visit group</button>
                     
                     </div>
                     <div class="col-md-6 col-lg-2 fw-bold">
                     <button onclick="visitYoutube(${i})" class="btn btn-danger text-capitalize"> <span><i class="fa-brands fa-youtube"></i></span> visit youtube</button>
                </div>`
    }
    localStorage.setItem("list",JSON.stringify(list))
    rowStudent.innerHTML = study
}

function visitPage(){

    open("https://www.facebook.com/mixchemistry1")
  }

function visitGroup(){
    open("https://www.facebook.com/groups/334354954908345")
}
function visitYoutube(){
    open("https://www.youtube.com/@mixchemistry1")
}




function validRegex(){
    var nameStudent = Name.value.trim(); 
    var regex = /^[\u0621-\u064A]+(\s[\u0621-\u064A]+){0,2}$/;
    if(regex.test(nameStudent)){
        Name.classList.remove("is-invalid")
        Name.classList.add("is-valid")
        msgName.classList.replace("d-block","d-none")
        
    }else{
        Name.classList.remove("is-valid")
        Name.classList.add("is-invalid")
        msgName.classList.replace("d-none","d-block")
        
    }
}

function  validCode(){
    var rgxCode = document.getElementById("code").value;
    var regex = /^\d{1,5}$/;
    if(regex.test(rgxCode)){
        code.classList.remove("is-invalid")
        code.classList.add("is-valid")
        msgCode.classList.replace("d-block","d-none")
        
    }else{
        code.classList.remove("is-valid")
        code.classList.add("is-invalid")
        msgCode.classList.replace("d-none","d-block")
        
    }
}

function  validExamOne(){
    var rgxExamOne = document.getElementById("examOne").value;
    var regex = /^\d{1,2}$/;
    if(regex.test(rgxExamOne)){
        examOne.classList.remove("is-invalid")
        examOne.classList.add("is-valid")
        msgExamOne.classList.replace("d-block","d-none")
        
    }else{
        examOne.classList.remove("is-valid")
        examOne.classList.add("is-invalid")
        msgExamOne.classList.replace("d-none","d-block")
        
    }
}

function  validExamTwo(){
    var rgxExamTwo = document.getElementById("examTwo").value;
    var regex = /^\d{1,2}$/;
    if(regex.test(rgxExamTwo)){
        examTwo.classList.remove("is-invalid")
        examTwo.classList.add("is-valid")
        msgExamTwo.classList.replace("d-block","d-none")
        
    }else{
        examTwo.classList.remove("is-valid")
        examTwo.classList.add("is-invalid")
        msgExamTwo.classList.replace("d-none","d-block")
        
    }
}


function  validExamThree(){
    var rgxExamThree = document.getElementById("examThree").value;
    var regex = /^\d{1,2}$/;
    if(regex.test(rgxExamThree)){
        examThree.classList.remove("is-invalid")
        examThree.classList.add("is-valid")
        msgExamThree.classList.replace("d-block","d-none")
        
    }else{
        examThree.classList.remove("is-valid")
        examThree.classList.add("is-invalid")
        msgExamThree.classList.replace("d-none","d-block")
        
    }
}


function  validExamFour(){
    var rgxExamFour = document.getElementById("examFour").value;
    var regex = /^\d{1,2}$/;
    if(regex.test(rgxExamFour)){
        examFour.classList.remove("is-invalid")
        examFour.classList.add("is-valid")
        msgExamFour.classList.replace("d-block","d-none")
        
    }else{
        examFour.classList.remove("is-valid")
        examFour.classList.add("is-invalid")
        msgExamFour.classList.replace("d-none","d-block")
        
    }
}

function  validExamFive(){
    var rgxExamFive = document.getElementById("examFive").value;
    var regex = /^\d{1,2}$/;
    if(regex.test(rgxExamFive)){
        examFive.classList.remove("is-invalid")
        examFive.classList.add("is-valid")
        msgExamFive.classList.replace("d-block","d-none")
        
    }else{
        examFive.classList.remove("is-valid")
        examFive.classList.add("is-invalid")
        msgExamFive.classList.replace("d-none","d-block")
        
    }
}


function  validHomeWork(){
    var rgxhomeWork = document.getElementById("homeWork").value;
    var regex = /^[20]$/
    if(regex.test(rgxhomeWork)){
        homeWork.classList.remove("is-invalid")
        homeWork.classList.add("is-valid")
        
        msghomeWork.classList.replace("d-block","d-none")
      
        
    }else{
        homeWork.classList.remove("is-valid")
        homeWork.classList.add("is-invalid")
        
        msghomeWork.classList.replace("d-none","d-block")
        
        
    }
}



function  validHomeWorktwo(){
    var rgxhomeWork = document.getElementById("homeWorkTwo").value;
    var regex = /^[20]$/
    if(regex.test(rgxhomeWork)){
       
        homeWorkTwo.classList.add("is-valid")
        homeWorkTwo.classList.remove("is-invalid")
      
        msghomeWorkTwo.classList.replace("d-block","d-none")
        
    }else{
       
        homeWorkTwo.classList.add("is-invalid")
        homeWorkTwo.classList.remove("is-valid")
       
        msghomeWorkTwo.classList.replace("d-none","d-block")
        
    }
}



function  validHomeWorkthree(){
    var rgxhomeWork = document.getElementById("homeWorkThree").value;
    var regex = /^[20]$/
    if(regex.test(rgxhomeWork)){
       
        homeWorkThree.classList.add("is-valid")
        homeWorkThree.classList.remove("is-invalid")
      
        msghomeWorkThree.classList.replace("d-block","d-none")
        
    }else{
       
        homeWorkThree.classList.add("is-invalid")
        homeWorkThree.classList.remove("is-valid")
       
        msghomeWorkThree.classList.replace("d-none","d-block")
        
    }
}




function  validHomeWorkFour(){
    var rgxhomeWork = document.getElementById("homeWorkFour").value;
    var regex = /^[20]$/
    if(regex.test(rgxhomeWork)){
       
        homeWorkFour.classList.add("is-valid")
        homeWorkFour.classList.remove("is-invalid")
      
        msghomeWorkFour.classList.replace("d-block","d-none")
        
    }else{
       
        homeWorkFour.classList.add("is-invalid")
        homeWorkFour.classList.remove("is-valid")
       
        msghomeWorkFour.classList.replace("d-none","d-block")
        
    }
}


function  validHomeWorkFive(){
    var rgxhomeWork = document.getElementById("homeWorkFive").value;
    var regex = /^[20]$/
    if(regex.test(rgxhomeWork)){
       
        homeWorkFive.classList.add("is-valid")
        homeWorkFive.classList.remove("is-invalid")
      
        msghomeWorkFive.classList.replace("d-block","d-none")
        
    }else{
       
        homeWorkFive.classList.add("is-invalid")
        homeWorkFive.classList.remove("is-valid")
       
        msghomeWorkFive.classList.replace("d-none","d-block")
        
    }
}


function  validHdoor(){
    var rgxhomeWork = document.getElementById("hdoor").value;
    var regex = /^(0|3|6|9|12|15)$/;
    if(regex.test(rgxhomeWork)){
       
        hdoor.classList.add("is-valid")
        hdoor.classList.remove("is-invalid")
      
        msge.classList.replace("d-block","d-none")
        
    }else{
       
        hdoor.classList.add("is-invalid")
        hdoor.classList.remove("is-valid")
       
        msge.classList.replace("d-none","d-block")
        
    }
}

function  shamell(){
    var rgxhomeWork = document.getElementById("shamel").value;
    var regex = /^(?:[0-9]|[1-5][0-9]|6[0-2])$/; 
    if(regex.test(rgxhomeWork)){
       
        shamel.classList.add("is-valid")
        shamel.classList.remove("is-invalid")
      
        msgeShamel.classList.replace("d-block","d-none")
        
    }else{
       
        shamel.classList.add("is-invalid")
        shamel.classList.remove("is-valid")
       
        msgeShamel.classList.replace("d-none","d-block")
        
    }
}


  

  

function isFormValid() {
    var inputs = [
        { element: Name, regex: /^[\u0621-\u064A]+(\s[\u0621-\u064A]+){0,2}$/, msg: msgName, required: true },
        { element: code, regex: /^\d{1,5}$/, msg: msgCode, required: true },

        
        { element: examOne, regex: /^\d{1,2}$/, msg: msgExamOne, required: false },
        { element: examTwo, regex: /^\d{1,2}$/, msg: msgExamTwo, required: false },
        { element: examThree, regex: /^\d{1,2}$/, msg: msgExamThree, required: false },
        { element: examFour, regex: /^\d{1,2}$/, msg: msgExamFour, required: false },
        { element: examFive, regex: /^\d{1,2}$/, msg: msgExamFive, required: false },
        { element: homeWork, regex: /^(0|2)$/, msg: msghomeWork, required: false },
        { element: homeWorkTwo, regex: /^(0|2)$/, msg: msghomeWorkTwo, required: false },
        { element: homeWorkThree, regex: /^(0|2)$/, msg: msghomeWorkThree, required: false },
        { element: homeWorkFour, regex: /^(0|2)$/, msg: msghomeWorkFour, required: false },
        { element: homeWorkFive, regex: /^(0|2)$/, msg: msghomeWorkFive, required: false },
        { element: hdoor, regex: /^(0|3|6|9|15|15)$/, msg: msge, required: false },
        { element: shamel, regex:  /^(?:[0-9]|[1-5][0-9]|6[0-2])$/, msg: msgeShamel, required: false }
    ];

    var allValid = true;

    inputs.forEach(input => {
        var value = input.element.value.trim();

        if (input.required) {
            
            if (input.regex.test(value)) {
                input.element.classList.remove("is-invalid");
                input.element.classList.add("is-valid");
                input.msg.classList.replace("d-block", "d-none");
            } else {
                input.element.classList.remove("is-valid");
                input.element.classList.add("is-invalid");
                input.msg.classList.replace("d-none", "d-block");
                allValid = false;
            }
        } else {
        
            if (value === "") {
              
                input.element.classList.remove("is-invalid", "is-valid");
                input.msg.classList.replace("d-block", "d-none");
            } else if (input.regex.test(value)) {
                input.element.classList.add("is-valid");
                input.element.classList.remove("is-invalid");
                input.msg.classList.replace("d-block", "d-none");
            } else {
                input.element.classList.add("is-invalid");
                input.element.classList.remove("is-valid");
                input.msg.classList.replace("d-none", "d-block");
                allValid = false;
            }
        }
    });

    return allValid;
}


function calcpoint() {
    if (!isFormValid()) {
        msgNameFact.classList.replace("d-none", "d-block");
        return;
    }

    var add = {
        name: Name.value,
        code: Number(code.value),
        examOne: Number(examOne.value) || 0,
        examTwo: Number(examTwo.value) || 0,
        examThree: Number(examThree.value) || 0,
        examFour: Number(examFour.value) || 0,
        examFive: Number(examFive.value) || 0,
        homeWork: Number(homeWork.value) || 0,
        homeWorkTwo: Number(homeWorkTwo.value) || 0,
        homeWorkThree: Number(homeWorkThree.value) || 0,
        homeWorkFour: Number(homeWorkFour.value) || 0,
        homeWorkFive: Number(homeWorkFive.value) || 0,
        hdoor: Number(hdoor.value) || 0,
        shamel: Number(shamel.value) || 0,
        sum: [
            examOne, examTwo, examThree, examFour, examFive,
            homeWork, homeWorkTwo, homeWorkThree, homeWorkFour, homeWorkFive,
            hdoor,shamel
        ]
        .map(el => Number(el.value) || 0)
        .reduce((a, b) => a + b, 0)
    };

    list.push(add);
    localStorage.setItem("list", JSON.stringify(list));
    clearPoint();
    displayStudent();
}
