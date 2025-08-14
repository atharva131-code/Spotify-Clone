console.log("lets write JS");

 let currentSong = new Audio();
 let songs = [] ;
 let currentFolder ;

 function formatTime(seconds) {

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor (seconds % 60);

  const formattedMins = String(mins).padStart(2, '0');
  const formattedSecs = String(secs).padStart(2, '0');

  return `${formattedMins}:${formattedSecs}`;
}

async function getSongs() {
  
    let a = await fetch("http://127.0.0.1:5500/songs/");
  let response = await a.text();
  console.log(response);
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");
  songs = [];
  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split("/songs/")[1]);
    }
  }
  return songs;
}
const playMusic = (track, pause = false) =>{
    currentSong.src = "/songs/" + track 
    if (!pause) {
    currentSong.play();
    play.src = "pause.svg"
    }
    document.querySelector(".songinfo").innerHTML = track;
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00 "
      document.querySelector(".circle").style.left = "0%";
      currentSong.addEventListener("loadedmetadata", () => {
         document.querySelector(".songtime").innerHTML = `${formatTime(0)} / ${formatTime(currentSong.duration)}`;
  });

}

async function main() {

  songs = await getSongs("songs");
  playMusic(songs[0],true)

  let songUL = document
    .querySelector(".songlist")
    .getElementsByTagName("ul")[0];
  for (const song of songs) {
    songUL.innerHTML =
      songUL.innerHTML +
      `<li> <img class="invert" src="music.svg" alt="">
            <div class="info">
              <div> ${song.replaceAll("%20", "")}</div>
              <div>Atharva</div>
            </div>
            <div class="playnow">
              <span>Play Now</span>
              <img class="invert" src="play.svg" alt="">
            </div>
    </li>`;
  }

  Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e=>{
    e.addEventListener("click", element=>{
    console.log(e.querySelector(".info").firstElementChild.innerHTML)
    playMusic(e.querySelector(".info").firstElementChild.innerHTML .trim())
  })
})
 // to play and pause
play.addEventListener("click",()=>{
  if (currentSong.paused) {
    currentSong.play()
    play.src = "pause.svg"
  }
  else{
    currentSong.pause()
    play.src = "play.svg"
  }
})
  // for time update
currentSong.addEventListener("timeupdate",()=>{
  console.log(currentSong.currentTime, currentSong.duration);
  document.querySelector(".songtime").innerHTML = `${formatTime(currentSong.currentTime)}/${formatTime(currentSong.duration)}`
  document.querySelector(".circle").style.left = (currentSong.currentTime/ currentSong.duration) * 100 + "%";
})
// for seekbar
document.querySelector(".seekbar").addEventListener("click", e=>{
  let percent = (e.offsetX/e.target.getBoundingClientRect().width) * 100 
  document.querySelector(".circle").style.left = percent + "%"
  currentSong.currentTime = ((currentSong.duration) * percent)/100
})
// to hamburger
document.querySelector(".hamburger").addEventListener("click",()=>{
  document.querySelector(".left").style.left = "0"
})
document.querySelector(".close").addEventListener("click",()=>{
  document.querySelector(".left").style.left = "-120%"
})
// to pre and next 
previous.addEventListener("click",()=>{
  console.log("Previous clicked")

   let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
  if((index-1) >= 0){
  playMusic(songs[index-1])
  }
})
next.addEventListener("click",()=>{
  console.log("Next clicked")

  let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
  if((index+1) < songs.length){
  playMusic(songs[index+1])
  }
})

// to volume
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e)=>{
  console.log(e, e.target, e.target.value, "/100")
  currentSong.volume = parseInt(e.target.value) /100;
})
}
main()

