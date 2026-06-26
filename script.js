// ===============================
// Generator Prompt AI
// script.js
// ===============================

const imageInput = document.getElementById("imageInput");
const uploadBtn = document.getElementById("uploadBtn");
const preview = document.getElementById("preview");
const dropArea = document.getElementById("drop-area");

const promptResult = document.getElementById("promptResult");
const negativePrompt = document.getElementById("negativePrompt");

const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");

// ===============================
// Upload Button
// ===============================

uploadBtn.addEventListener("click", () => {
    imageInput.click();
});

// ===============================
// Pilih Gambar
// ===============================

imageInput.addEventListener("change", (e) => {

    const file = e.target.files[0];

    if(file){

        const reader = new FileReader();

        reader.onload = function(event){

            preview.src = event.target.result;
            preview.style.display = "block";

        }

        reader.readAsDataURL(file);

    }

});

// ===============================
// Drag & Drop
// ===============================

dropArea.addEventListener("dragover",(e)=>{

    e.preventDefault();

    dropArea.style.borderColor="#00ff99";

});

dropArea.addEventListener("dragleave",()=>{

    dropArea.style.borderColor="#33ff88";

});

dropArea.addEventListener("drop",(e)=>{

    e.preventDefault();

    const file=e.dataTransfer.files[0];

    if(file){

        imageInput.files=e.dataTransfer.files;

        const reader=new FileReader();

        reader.onload=function(ev){

            preview.src=ev.target.result;
            preview.style.display="block";

        }

        reader.readAsDataURL(file);

    }

});

// ===============================
// Paste Gambar (Ctrl+V)
// ===============================

document.addEventListener("paste",(e)=>{

    const items=e.clipboardData.items;

    for(let item of items){

        if(item.type.indexOf("image")!==-1){

            const file=item.getAsFile();

            const reader=new FileReader();

            reader.onload=function(ev){

                preview.src=ev.target.result;
                preview.style.display="block";

            }

            reader.readAsDataURL(file);

        }

    }

});

// ===============================
// Copy Prompt
// ===============================

copyBtn.addEventListener("click",()=>{

    navigator.clipboard.writeText(promptResult.value);

    copyBtn.innerHTML="✅ Prompt Berhasil Disalin";

    setTimeout(()=>{

        copyBtn.innerHTML="Copy Prompt";

    },2000);

});

// ===============================
// Generate Prompt
// (sementara demo)
// Nanti akan diganti Gemini API
// ===============================

generateBtn.addEventListener("click",async()=>{

    if(preview.src===""){

        alert("Silakan upload gambar terlebih dahulu.");

        return;

    }

    generateBtn.innerHTML="⏳ Menganalisis...";
    generateBtn.disabled=true;

    await new Promise(resolve=>setTimeout(resolve,2000));

    promptResult.value=`
Ultra realistic cinematic portrait,
highly detailed,
professional photography,
8K UHD,
sharp focus,
natural lighting,
soft shadow,
DSLR Camera,
50mm Lens,
photorealistic,
ultra texture,
masterpiece,
HDR,
best quality,
real skin,
high resolution,
volumetric light,
dynamic composition.
`;

    negativePrompt.value=`
low quality,
blurry,
bad anatomy,
cropped,
watermark,
text,
logo,
duplicate,
extra fingers,
extra limbs,
deformed,
oversaturated,
noise,
jpeg artifacts,
low resolution,
cartoon,
anime,
painting.
`;

    generateBtn.innerHTML="🚀 Generate Prompt";
    generateBtn.disabled=false;

});

// ===============================
// End Script
// ===============================

// =========================================
// PART 5 - FITUR PREMIUM
// =========================================

// Progress Bar
const progress = document.createElement("div");
progress.id = "progressBar";
progress.style.width = "0%";
progress.style.height = "6px";
progress.style.background = "#25d366";
progress.style.borderRadius = "20px";
progress.style.marginTop = "15px";
progress.style.transition = "0.2s";

generateBtn.parentElement.appendChild(progress);

// Loading Overlay
const loading = document.createElement("div");

loading.id = "loading";

loading.innerHTML = `
<div class="loadingBox">
<div class="spinner"></div>
<h3>Menganalisis Gambar...</h3>
<p>Mohon tunggu beberapa detik</p>
</div>
`;

document.body.appendChild(loading);

loading.style.display = "none";

// Download Button
const downloadBtn = document.createElement("button");

downloadBtn.innerHTML = "📄 Download TXT";

downloadBtn.style.marginTop = "15px";

downloadBtn.style.width = "100%";

downloadBtn.style.padding = "15px";

downloadBtn.style.border = "none";

downloadBtn.style.borderRadius = "10px";

downloadBtn.style.background = "#00C853";

downloadBtn.style.color = "white";

downloadBtn.style.cursor = "pointer";

document.querySelector(".promptBox").appendChild(downloadBtn);

// Download TXT
downloadBtn.onclick = () => {

const data = `
========== PROMPT ==========
${promptResult.value}

========== NEGATIVE ==========
${negativePrompt.value}
`;

const blob = new Blob([data], {type:"text/plain"});

const a = document.createElement("a");

a.href = URL.createObjectURL(blob);

a.download = "Prompt_AI.txt";

a.click();

};

// =========================================
// HISTORY PROMPT
// =========================================

function saveHistory(prompt){

let history = JSON.parse(localStorage.getItem("historyPrompt")) || [];

history.unshift(prompt);

history = history.slice(0,10);

localStorage.setItem("historyPrompt",JSON.stringify(history));

}

function loadHistory(){

const history = JSON.parse(localStorage.getItem("historyPrompt")) || [];

console.log(history);

}

loadHistory();

// =========================================
// UPDATE GENERATE
// =========================================

generateBtn.addEventListener("click",async()=>{

if(!imageInput.files.length){

alert("Upload gambar terlebih dahulu");

return;

}

loading.style.display="flex";

progress.style.width="5%";

let persen=5;

const interval=setInterval(()=>{

persen+=10;

if(persen<=95){

progress.style.width=persen+"%";

}

},250);

try{

const file=imageInput.files[0];

const reader=new FileReader();

reader.onload=async(e)=>{

const base64=e.target.result.split(",")[1];

const hasil=await generatePrompt(base64,file.type);

let positif=hasil;

let negatif=`
low quality,
blurry,
bad anatomy,
bad hands,
watermark,
logo,
text,
cropped,
duplicate,
extra fingers,
extra limbs,
noise,
jpeg artifact,
low resolution,
cartoon,
anime,
painting`;

promptResult.value=positif;

negativePrompt.value=negatif;

saveHistory(positif);

clearInterval(interval);

progress.style.width="100%";

setTimeout(()=>{

loading.style.display="none";

progress.style.width="0%";

},800);

}

reader.readAsDataURL(file);

}catch(err){

loading.style.display="none";

clearInterval(interval);

progress.style.width="0%";

alert(err.message);

}

});

// =========================================
// STYLE LOADING
// =========================================

const style=document.createElement("style");

style.innerHTML=`

#loading{

position:fixed;

top:0;

left:0;

width:100%;

height:100%;

background:rgba(0,0,0,.8);

display:flex;

justify-content:center;

align-items:center;

z-index:9999;

}

.loadingBox{

background:#0f2c1d;

padding:35px;

border-radius:20px;

text-align:center;

color:white;

}

.spinner{

width:60px;

height:60px;

border:6px solid #333;

border-top:6px solid #00ff88;

border-radius:50%;

animation:spin 1s linear infinite;

margin:auto;

margin-bottom:20px;

}

@keyframes spin{

100%{

transform:rotate(360deg);

}

}

`;

document.head.appendChild(style);
const aiModel=document.getElementById("aiModel");
const stylePrompt=document.getElementById("stylePrompt");

function buatInstruksi(){

return `
Analisis gambar berikut.

Buat prompt sangat detail.

Model AI :
${aiModel.value}

Style :
${stylePrompt.value}

Gunakan bahasa Indonesia.

Jelaskan:

- Subjek
- Pose
- Ekspresi
- Kamera
- Lensa
- Komposisi
- Background
- Lighting
- Warna
- Detail pakaian
- Detail wajah
- Efek
- Kualitas
- Resolusi
- Prompt Positif
- Prompt Negatif
`;
}
const exportJson=document.createElement("button");

exportJson.innerHTML="💾 Export JSON";

exportJson.style.width="100%";

exportJson.style.marginTop="10px";

exportJson.style.padding="15px";

exportJson.style.borderRadius="10px";

exportJson.style.border="none";

exportJson.style.background="#2196F3";

exportJson.style.color="white";

downloadBtn.after(exportJson);

exportJson.onclick=()=>{

const data={

prompt:promptResult.value,

negative:negativePrompt.value,

model:aiModel.value,

style:stylePrompt.value,

tanggal:new Date()

};

const blob=new Blob([JSON.stringify(data,null,2)],{

type:"application/json"

});

const a=document.createElement("a");

a.href=URL.createObjectURL(blob);

a.download="PromptAI.json";

a.click();

}