//ecma script 





class Question{
    constructor(qid,qtitle,qop1,qop2,qop3,qans){
        this.qid=qid;
        this.qtitle=qtitle;
        this.qop1=qop1;
        this.qop2=qop2;
                

        this.qop3=qop3;
        this.qans=qans;
        
    }
}
var q1=new Question("q1","what is HTML","Hyper Text Markup Language","Hyper Text Markdown Language","Hyper Text Markout Language","Hyper Text Markup Language");
var q2=new Question("q2","what is CSS","Cascading Style Sheet","Cascading System Sheet","Cascading Scene Sheet","Cascading Style Sheet");
var q3=new Question("q3","what is JS","Javascipt","Java","JQuery","Javascipt");

var questionsdiv=document.getElementById("questions");


var questionsarr=[q1,q2,q3];
var questionshtml="";
questionsarr.sort(() => Math.random() - 0.5);

for(quest of questionsarr)
{
    questionsdiv.innerHTML+=`
        <div class="question">
            <h3>${quest.qid} :  ${quest.qtitle}</h3>
            <input type="radio" name="${quest.qid}" value="${quest.qop1}"> ${quest.qop1}
            <input type="radio" name="${quest.qid}" value="${quest.qop2}"> ${quest.qop2}
            <input type="radio" name="${quest.qid}" value="${quest.qop3}"> ${quest.qop3}
        </div>
    `;
}

document.forms["form1"].addEventListener("submit",function(event){
    event.preventDefault();
    calulateresult();

    clearInterval(timer)

});
    
function calulateresult()
{
    var score=0;
    for(quest of questionsarr)
    {
        var userans=document.querySelector(`input[name=${quest.qid}]:checked`).value;
        if(userans==quest.qans)
        {
            score++;
        }
    }
    document.forms["form1"].reset();
    document.body.removeChild(document.forms["form1"]);
    var result=document.getElementById("result");
    result.classList.add("result");
    if(score>=questionsarr.length/2)
    {
        result.innerHTML=`Congratulation , You scored ${score} out of ${questionsarr.length} questions`;
        result.style.color="green";
    }
    else
    {
        result.innerHTML=`Try Again , You scored ${score} out of ${questionsarr.length} questions`;
        result.style.color="red";
    }
}
let time=2*60;
let timer = setInterval(count,1000); 
function count(){
    let minutes=Math.floor(time/60);
    let seconds=time % 60;
     seconds = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("counter").innerHTML=`${minutes}:${seconds}`
    time--;

    if (time==0){
    clearInterval(timer)
    document.getElementById("counter").innerHTML="time is out "
calulateresult()
}
}

