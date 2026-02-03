function generateQR() {
const subject = document.getElementById("subject").value;
if (!subject) return alert("Enter subject");


const data = {
subject,
time: new Date().toLocaleString()
};


const qrDiv = document.getElementById("qrcode");
qrDiv.innerHTML = "";


new QRCode(qrDiv, JSON.stringify(data));
}


// Student QR Scanner
if (document.getElementById("reader")) {
const scanner = new Html5Qrcode("reader");


scanner.start(
{ facingMode: "environment" },
{ fps: 10, qrbox: 250 },
(text) => {
const attendance = JSON.parse(text);
const user = localStorage.getItem("user");


let records = JSON.parse(localStorage.getItem("attendance")) || [];
records.push({ student: user, ...attendance });


localStorage.setItem("attendance", JSON.stringify(records));
alert("✅ Attendance Marked");
scanner.stop();
}
);
}