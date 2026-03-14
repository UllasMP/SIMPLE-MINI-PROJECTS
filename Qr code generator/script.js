let imgBox = document.getElementById("imgBox");
let qrText = document.getElementById("qrText");
let qrImage = document.getElementById("qrImage");
let generateBtn = document.getElementById("generate");
let downloadBtn = document.getElementById("download");

// ===== function to create QR with real quiet zone =====
function createQR(container, text, size) {

    container.innerHTML = "";

    // outer canvas (white border area)
    let canvas = document.createElement("canvas");
    let ctx = canvas.getContext("2d");

    // quiet zone size
    let margin = size * 0.12; // 12% border (ISO safe)

    canvas.width = size;
    canvas.height = size;

    // white background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    // temp QR (smaller)
    let tempDiv = document.createElement("div");

    new QRCode(tempDiv, {
        text: text,
        width: size - margin * 2,
        height: size - margin * 2,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H,
        useSVG: false
    });

    let qrCanvas = tempDiv.querySelector("canvas");

    // draw centered QR
    setTimeout(() => {
        ctx.drawImage(qrCanvas, margin, margin);
    }, 20);

    container.appendChild(canvas);
}



// ---------- GENERATE ----------
generateBtn.addEventListener("click", () => {

    let text = qrText.value.trim();

    if (!text) {
        qrText.classList.add("error");
        setTimeout(() => qrText.classList.remove("error"), 800);
        return;
    }

    createQR(qrImage, text, 280);
    imgBox.classList.add("show-img");
});



// ---------- DOWNLOAD HD ----------
downloadBtn.addEventListener("click", () => {

    let text = qrText.value.trim();

    if (!text) {
        alert("Generate QR code first!");
        return;
    }

    // ask filename
    let fileName = prompt("Enter file name:", "myQR");

    if (!fileName) return; // cancel pressed

    // remove illegal characters
    fileName = fileName.replace(/[\\/:*?"<>|]/g, "");

    let tempDiv = document.createElement("div");

    createQR(tempDiv, text, 1200);

    setTimeout(() => {
        let canvas = tempDiv.querySelector("canvas");

        let link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = fileName + ".png";
        link.click();
    }, 80);
});

let resetBtn = document.getElementById("reset");

resetBtn.addEventListener("click", () => {

    // clear input
    qrText.value = "";

    // remove QR
    qrImage.innerHTML = "";

    // hide box
    imgBox.classList.remove("show-img");
});

