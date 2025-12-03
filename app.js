async function loadQuize() {
  //get the data from json to object
  let res = await fetch('Quiz.json');
  let listQuiz =  await res.json();
  //stat variable
  let questionIndex = 0;
  let score = 0;
  let selecteAns = null;
  //,global var
  let question = document.querySelector('.question');
  let optionList = document.querySelector('.Quize-body');
  let next = document.getElementById('Next-btn');
  let questionNo = document.querySelector('.questionNo')
  //initialize the quiz
function initQuiz() {
   questionIndex = 0;
   score = 0;
   selecteAns = null;
  showQuize();
};
//showQuize
function showQuize(){
  questionNo.innerHTML = `Question ${questionIndex + 1} of  ${listQuiz.length}`
  let currentQuestion = listQuiz[questionIndex]
  question.innerHTML = currentQuestion.question
  optionList.innerHTML = ''
  currentQuestion.options.forEach((optionX,index) => {
    let option = document.createElement('button')
    option.classList.add('ans')
    option.innerHTML = optionX;
    option.addEventListener('click', () =>{selectAnswer(index)})
    optionList.appendChild(option)
  })
  next.disabled = true;
  selecteAns = null;
  }
  
  //selectAnswer function
  function selectAnswer(index){
    if(selecteAns !==null) return;
    selecteAns = index;
    let currentQuestion = listQuiz[questionIndex];
    let optionNodeList = document.querySelectorAll('.ans');
    optionNodeList.forEach(option => option.classList.add('disabled'))
    if (selecteAns === currentQuestion.correct) {
      optionNodeList[index].classList.add('currect')
      score++;
    } else {
      optionNodeList[index].classList.add('wrong')
      optionNodeList[currentQuestion.correct].classList.add('currect')
    }
   next.disabled = false
  }
  
  function nextQuestion() {
    questionIndex++
    if (questionIndex < listQuiz.length) {
     showQuize()
    } else{
      alert(`your perfectly answered ${score} question out of ${listQuiz.length} Question`)
      initQuiz()
    }
  }
  next.addEventListener('click',nextQuestion)
  //===call init fumction//
  initQuiz()
  //=============//
}
loadQuize()
