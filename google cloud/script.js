// ==========================
// AI Resume Analyzer
// Part 1
// ==========================

const API_KEY = " API- Key";

const resume = document.getElementById("resume");
const count = document.getElementById("count");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const loading = document.getElementById("loading");
const result = document.getElementById("result");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");
const skills = document.getElementById("skills");
const missing = document.getElementById("missing");
const downloadBtn = document.getElementById("downloadBtn");
const themeBtn = document.getElementById("themeBtn");
const fileInput = document.getElementById("resumeFile");

// Character Count

resume.addEventListener("input", () => {

count.innerHTML =
"Characters : " + resume.value.length;

});

// Clear

clearBtn.onclick = () => {

resume.value = "";

result.innerHTML = "Waiting for analysis...";

skills.innerHTML = "";

missing.innerHTML = "";

progressBar.style.width = "0%";

scoreText.innerHTML = "0 / 100";

count.innerHTML = "Characters : 0";

}

// Dark Mode

themeBtn.onclick = () => {

document.body.classList.toggle("dark");

themeBtn.innerHTML =
document.body.classList.contains("dark")
? "☀️"
: "🌙";

}

// Resume Upload

fileInput.addEventListener("change",function(){

const file=this.files[0];

if(!file)return;

const reader=new FileReader();

reader.onload=function(e){

resume.value=e.target.result;

count.innerHTML="Characters : "+resume.value.length;

}

reader.readAsText(file);

});

// Download Report

downloadBtn.onclick=()=>{

const blob=new Blob([result.innerText],{type:"text/plain"});

const a=document.createElement("a");

a.href=URL.createObjectURL(blob);

a.download="Resume_Analysis.txt";

a.click();

}

// Analyze Button

analyzeBtn.onclick=async()=>{

if(resume.value.trim()==""){

alert("Please paste your resume.");

return;

}

loading.style.display="block";

result.innerHTML="";

skills.innerHTML="";

missing.innerHTML="";

try{

const response=await fetch(

"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="+API_KEY,

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

contents:[

{

parts:[

{

text:`

Analyze this resume.

Give response in this format.

ATS Score:

Detected Skills:

Missing Skills:

Suggestions:

Resume:

${resume.value}

`

}

]

}

]

})

}

);

const data=await response.json();

loading.style.display="none";

let text=data.candidates[0].content.parts[0].text;

result.innerHTML=text;

// ATS Score

let score=75;

const match=text.match(/\d+/);

if(match){

score=parseInt(match[0]);

}

if(score>100)score=100;

progressBar.style.width=score+"%";

scoreText.innerHTML=score+" / 100";

// Skills Extraction

const commonSkills=[

"Java",

"Python",

"HTML",

"CSS",

"JavaScript",

"React",

"Angular",

"SQL",

"MySQL",

"MongoDB",

"Node",

"Git",

"GitHub",

"Cloud",

"Google Cloud",

"AWS",

"Azure",

"AI",

"Machine Learning",

"C",

"C++",

"C#",

".NET"

];

let detected=[];

let miss=[];

commonSkills.forEach(skill=>{

if(text.toLowerCase().includes(skill.toLowerCase())){

detected.push(skill);

}else{

miss.push(skill);

}

});

skills.innerHTML="";

detected.forEach(s=>{

skills.innerHTML+=
`<span class="skill">${s}</span>`;

});

missing.innerHTML="";

miss.forEach(s=>{

missing.innerHTML+=
`<span class="missing">${s}</span>`;

});
}catch(error){

    loading.style.display="none";
    
    result.innerHTML="❌ Unable to analyze the resume.<br><br>Please check your internet connection or Gemini API key.";
    
    console.error(error);
    
    }
    
    }
    
    // ===============================
    // Optional Smart ATS Score
    // ===============================
    
    function calculateATS(text){
    
    let score=0;
    
    const keywords=[
    "java",
    "python",
    "html",
    "css",
    "javascript",
    "react",
    "angular",
    "sql",
    "mysql",
    "mongodb",
    "node",
    "github",
    "git",
    "cloud",
    "google cloud",
    "aws",
    "azure",
    "ai",
    "machine learning",
    "communication",
    "problem solving",
    "teamwork"
    ];
    
    keywords.forEach(skill=>{
    
    if(text.toLowerCase().includes(skill)){
    
    score+=5;
    
    }
    
    });
    
    if(score>100){
    
    score=100;
    
    }
    
    progressBar.style.width=score+"%";
    
    scoreText.innerHTML=score+" / 100";
    
    }
    
    // ===============================
    // Auto ATS Update while Typing
    // ===============================
    
    resume.addEventListener("keyup",()=>{
    
    calculateATS(resume.value);
    
    });
    
    // ===============================
    // Copy Analysis
    // ===============================
    
    const copyBtn=document.createElement("button");
    
    copyBtn.innerHTML="📋 Copy Analysis";
    
    copyBtn.style.marginTop="15px";
    
    copyBtn.style.width="100%";
    
    copyBtn.style.padding="14px";
    
    copyBtn.style.background="#2563eb";
    
    copyBtn.style.color="white";
    
    copyBtn.style.border="none";
    
    copyBtn.style.borderRadius="10px";
    
    copyBtn.style.cursor="pointer";
    
    document.querySelector(".analysisCard").appendChild(copyBtn);
    
    copyBtn.onclick=()=>{
    
    navigator.clipboard.writeText(result.innerText);
    
    copyBtn.innerHTML="✅ Copied";
    
    setTimeout(()=>{
    
    copyBtn.innerHTML="📋 Copy Analysis";
    
    },2000);
    
    }
    
    // ===============================
    // Export Date
    // ===============================
    
    const today=new Date();
    
    console.log("Resume Analyzer Loaded :",today.toLocaleString());
    
    // ===============================
    // Welcome Message
    // ===============================
    
    setTimeout(()=>{
    
    console.log("Welcome to AI Resume Analyzer");
    
    },1000);