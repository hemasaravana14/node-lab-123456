// Roll number: 123456
// Lab: Node JS
// Experiment: 2
// Saved on: 30 Dec 2026, 2:53 pm

function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);
