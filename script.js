let textarea=document.querySelector("textarea")
let button =document.querySelector("button")
let result =document.querySelector("#result")
let email="bozovavira@gmail.com"

function translateText(){
    const text=textarea.value.trim()
    if (text===""){
        result.innerHTML="Будь ласка, введіть текст!";
        return;
        }
    const safeText=encodeURIComponent(text);
    const response=awaitfetch(url);
    const data=await response.json();
    result.innerHTML=data.responseData.translatedText
}
button.addEventListener("click",translateText)