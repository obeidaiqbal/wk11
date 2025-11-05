var video = document.querySelector("#player1");

window.addEventListener("load", function() {
	console.log("Good job opening the window");
});

document.querySelector("#play").addEventListener("click", function() {
 	console.log("Play Video");
	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
	video.play();
});

document.querySelector("#pause").addEventListener("click", function() {
 	console.log("Pause Video");
	video.pause();
});

document.querySelector("#slower").addEventListener("click", function() {
 	console.log("Slow Down Video");
	console.log("Current Speed is " + video.playbackRate);
	video.playbackRate *= 0.9;
	console.log("New Speed is " + video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
 	console.log("Speed Up Video");
	console.log("Current Speed is " + video.playbackRate);
	video.playbackRate /= 0.9;
	console.log("New Speed is " + video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
 	console.log("Skip 10 seconds");
	video.currentTime += 10;
	console.log("Video Duration is " + video.duration);
	console.log("Current Location is " + video.currentTime);
	if (video.currentTime >= video.duration) {
		video.currentTime = 0;
	}
	console.log("New Location is " + video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
	let button = document.querySelector("#mute");
	if (video.muted == true) {
		console.log("Unmuted Video");
		button.innerHTML = "Mute";
		video.muted = false;
	} else {
		console.log("Muted Video");
		button.innerHTML = "Unmute";
		video.muted = true;
	}
});

document.querySelector("#slider").addEventListener("click", function() {
	let button = document.querySelector("#volume");
	video.volume = this.value / 100;
 	console.log("New Video Volume: " + video.volume * 100 + "%");
	button.innerHTML = video.volume * 100 + "%";
});

document.querySelector("#vintage").addEventListener("click", function() {
 	console.log("Vintage Style");
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
 	console.log("Original Style");
	video.classList.remove("oldSchool");
});