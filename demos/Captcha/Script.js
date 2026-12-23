const output = document.querySelector(".output");
const myInput = document.createElement("input");
const btn = document.createElement("button");
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
const message = document.createElement("div");
const opts = {
    len: 7,
    sym: "1234567890asdfghjklzxcvbnm!@#$%+",
    cap: []
}

myInput.setAttribute ("type", "text");
myInput.setAttribute ("placeholder", "captcha");
myInput.setAttribute ("maxlength", opts.len);
btn.setAttribute ("type", "submit");

output.append(myInput);
output.append(btn);
output.append(message);
output.prepend(canvas);

btn.textContent = "Submit";
message.style.marginTop = "10px";
message.style.fontFamily = "Arial";
canvas.style.display = "block";
canvas.width = 250;
canvas.height = 100;

window.addEventListener("DOMContentLoaded", e => {
    for (let i=0; i<opts.len; i++) {
        const arrSym = opts.sym.split("");
        const ind = Math.floor(Math.random()*arrSym.length);
        let char = arrSym[ind];
        if (opts.cap.indexOf(char) ==-1) {
            opts.cap.push(char);
        } else {
            i--;
        }
    }
    addToCanvas();
});

function addToCanvas() {
    const val = opts.cap.join("");
    const fontSize = 50;
    ctx.font = `${fontSize}px Georgia`;
    const startX = 0;
    const baseLine = 60;
    const splitY = baseLine - fontSize*0.3;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, canvas.width, splitY);
    ctx.clip();
    ctx.transform(1, 0, -0.33, 1, startX, splitY);
    ctx.strokeText(val, 0, baseLine - splitY);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, splitY, canvas.width, canvas.height - splitY);
    ctx.clip();
    ctx.transform(1, 0, 0.35, 1, startX, splitY);
    ctx.strokeText(val, 0, baseLine - splitY);
    ctx.restore();
}

btn.addEventListener("click", e => {
    const capCode = opts.cap.join("");
    if (myInput.value === capCode) {
        message.textContent = "Verified.";
    } else {
        message.textContent = "Wrong.";
        myInput.style.border = "1px solid red";
        myInput.style.backgroundColor = "#fee"
    }
});

myInput.addEventListener ("focus", e => {
    myInput.style.border = "1px solid black";
    myInput.style.backgroundColor = "white";
});