var video;

window.addEventListener("load", function(){
	console.log("Good job opening the window")
	video = document.querySelector("#player1")
	video.autoplay = false
	video.loop = false
	video.pause()
	updateVolume();
});

function updateVolume(){
	document.querySelector("#volume").innerHTML=document.querySelector("#slider").value+"%"
};

document.querySelector("#play").addEventListener("click", function(){
	console.log("Play Video")
	updateVolume();
	video.play()
});

document.querySelector("#pause").addEventListener("click", function(){
	console.log("Pause Video")
	video.pause()
});

document.querySelector("#slower").addEventListener("click", function(){
	video.playbackRate = video.playbackRate*0.9
	console.log(video.playbackRate)
});

document.querySelector("#faster").addEventListener("click", function(){
	video.playbackRate=video.playbackRate/0.9
	console.log(video.playbackRate)
});

document.querySelector("#skip").addEventListener("click", function(){
	if(video.currentTime+10 > video.duration){
		video.currentTime =0
	}
	else{
		video.currentTime = video.currentTime+10
	}
	console.log(video.currentTime)
});

document.querySelector("#mute").addEventListener("click", function(){
	if(video.muted){
		video.muted = false
		document.querySelector("#mute").innerHTML="Mute"
	}
	else{
		video.muted = true
		document.querySelector("#mute").innerHTML="Unmute"
	}
});

document.querySelector("#slider").addEventListener("input", function(){
	video.volume = this.value/100
	updateVolume();
	console.log(video.volume)
});

document.querySelector("#vintage").addEventListener("click", function(){
	video.classList.add("oldSchool")
});

document.querySelector("#orig").addEventListener("click", function(){
	video.classList.remove("oldSchool")
});
