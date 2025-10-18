function loadNextPage() {
  const name = document.getElementById("txtName").value;

  if (name.trim() === "") {
    alert("Please Enter Your Name");
  } else {
    sessionStorage.setItem("quizUser", name.trim());
    window.location.href = "questionsPage.html";
  }
}
let currectQuestion = 1;
let questionsArray = [
  {
    qNo: 1,
    qName: "Which software development model emphasizes iterative development with short time-boxed sprints?",
    answers: ["Waterfall", "Spiral", "Agile", "V-Model"],
    correctAns: "3",
    isCorrectlyAnsferred: false,
  },
  {
    qNo: 2,
    qName: "What does SOLID stand for in object-oriented design?",
    answers: ["Single-responsibility, Open-closed, Liskov substitution, Interface segregation, Dependency inversion", "Simple, Optimized, Loosely-coupled, Independent, Documented", "Secure, Observable, Logical, Independent, Durable", "Scalable, Overloaded, Linked, Isolated, Deterministic"],
    correctAns: "1",
    isCorrectlyAnsferred: false,
  },
  {
    qNo: 3,
    qName: "Which testing type focuses on the interactions between integrated modules?",
    answers: ["Unit testing", "Integration testing", "System testing", "Acceptance testing"],
    correctAns: "2",
    isCorrectlyAnsferred: false,
  },
  {
    qNo: 4,
    qName: "In version control, what is a pull request used for?",
    answers: ["To permanently delete a branch from the repository", "To request merging changes from one branch into another with review", "To clone a repository to a local machine", "To resolve merge conflicts automatically"],
    correctAns: "2",
    isCorrectlyAnsferred: false,
  },
  {
    qNo: 5,
    qName: "Which metric measures the proportion of the codebase exercised by automated tests?",
    answers: ["Latency", "Throughput", "Test coverage", "Cyclomatic complexity"],
    correctAns: "3",
    isCorrectlyAnsferred: false,
  },
];

let isCountdownNotRunning=true;
let timerInterval=1;
let timerTimeOut=1;
let time=20;

function popupQuestion() {

    if (time>0 && time<20) {
        clearTimeout(timerTimeOut);
    }
    
    
  if (currectQuestion == 6) {

    //stop time out
    clearInterval(timerInterval);
    document.getElementById("time").innerText = "00:00";

    const dynamicId = "rad" + questionsArray[currectQuestion - 2].correctAns;

    if (document.getElementById(dynamicId).checked) {
      questionsArray[currectQuestion - 2].isCorrectlyAnsferred = true;
    }

    let count = 0;
    questionsArray.forEach((q) => {
      if (q.isCorrectlyAnsferred == true) {
        count++;
      }
    });

    showResults(count);
  } else {

    if(isCountdownNotRunning)
    {

      timerInterval=setInterval(()=>{
        let seconds = time % 60;

        seconds < 10 ? seconds= "0" + seconds : seconds;

        document.getElementById("time").innerText = `00:${seconds}`;
        time--;
        isCountdownNotRunning=false;

      }, 1000);

      
    }

    else{
        clearInterval(timerInterval);
        time = 20;

        timerInterval=setInterval(()=>{
        let seconds = time % 60;

        seconds < 10 ? seconds= "0" + seconds : seconds;
        
        document.getElementById("time").innerText = `00:${seconds}`;
        time--;
        isCountdownNotRunning=false;

      }, 1000);
    }
    
      

     timerTimeOut=setTimeout(()=>{
        popupQuestion();
      },20000);

    if (currectQuestion != 1) {
      const dynamicId = "rad" + questionsArray[currectQuestion - 2].correctAns;

      if (document.getElementById(dynamicId).checked) {
        console.log("working");

        questionsArray[currectQuestion - 2].isCorrectlyAnsferred = true;
      }
    }

    document.getElementById("card").innerHTML = `
         <h4>Question <span id="questionNo">${currectQuestion}</span>/5</h4>
            <div class="cardBody bg-light p-5">
                <h3 class="my-3"><span id="questionNo">${
                  questionsArray[currectQuestion - 1].qNo
                }</span>.<span>${
      questionsArray[currectQuestion - 1].qName
    }</span>?</h3>

                <div class="form">
                    <div class="form-check">
                 <input class="form-check-input" type="radio" name="flexRadioDefault" id="rad1">
                     <label class="form-check-label" for="rad1">
                         <span id="ans1">${
                           questionsArray[currectQuestion - 1].answers[0]
                         }</span>
                    </label>
                </div>
                <div class="form-check">
                     <input class="form-check-input" type="radio" name="flexRadioDefault" id="rad2">
                        <label class="form-check-label" for="rad2">
                     <span id="ans2">${
                       questionsArray[currectQuestion - 1].answers[1]
                     }</span>
                    </label>
                </div>
                <div class="form-check">
                     <input class="form-check-input" type="radio" name="flexRadioDefault" id="rad3">
                        <label class="form-check-label" for="rad3">
                     <span id="ans3">${
                       questionsArray[currectQuestion - 1].answers[2]
                     }</span>
                    </label>
                </div>
                <div class="form-check">
                     <input class="form-check-input" type="radio" name="flexRadioDefault" id="rad4" >
                        <label class="form-check-label" for="rad4">
                     <span id="ans4">${
                       questionsArray[currectQuestion - 1].answers[3]
                     }</span>
                    </label>
                </div>
                </div>
                
            </div>
             <div class="nextBtn d-flex justify-content-end"style="width: 400px;">
                <button class="btn btn-success me-3 mt-3" onclick="popupQuestion()" type="button">Next</button>
            </div>
        `;

    currectQuestion++;
  }
}

function showResults(count) {
  document.getElementById("card").innerHTML = `
         <h4>--Quiz Results--</h4>
            <div class="cardBody bg-light p-5">
                <h3 class="my-3">Correct Answers : <span>${count}</span>/5</h3>
            </div>
             
        `;
}
