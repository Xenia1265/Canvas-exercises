const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");
const uploader = document.querySelector("#uploader");
uploader.addEventListener ("change", e => {
    console.log (canvas.width, canvas.height);
    const myFile = uploader.files[0];
    console.log (myFile.name);
    const img = new Image();
    img.src = URL.createObjectURL(myFile);
    img.onload = function() {
        console.log (img.height, img.width);
        canvas.width = img.width/4;
        canvas.height = img.height/4;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
});