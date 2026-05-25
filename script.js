console.log("EF AUTO INICIADO");

setInterval(()=>{

document.querySelectorAll('*').forEach(el=>{

const txt = (el.innerText || "").trim();

if(
txt === "Battery life" ||
txt === "Screen size" ||
txt === "Weight" ||
txt === "Speed"
){
el.click();
console.log(txt);
}

});

document.querySelectorAll('button').forEach(btn=>{

if(
btn.innerText.includes('Next') &&
!btn.disabled
){
btn.click();
console.log("NEXT");
}

});

},3000);
