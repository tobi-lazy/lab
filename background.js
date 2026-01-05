// Nút fullscreen (GIỮ NGUYÊN)
document.getElementById("fullscreenBtn").addEventListener("click",()=>{
  if(!document.fullscreenElement){
    document.documentElement.requestFullscreen();
  }else{
    document.exitFullscreen();
  }
});

// Danh sách video nền (LOCAL + LINK)
const bgVideos=[
  "https://cdn.pixabay.com/video/2025/06/11/285275_tiny.mp4",
  "https://cdn.pixabay.com/video/2025/06/11/285224_tiny.mp4",
  "https://cdn.pixabay.com/video/2025/06/11/285242_large.mp4",
    "https://cdn.pixabay.com/video/2025/06/11/285270_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/06/11/285235_large.mp4",
    "https://cdn.pixabay.com/video/2025/06/11/285240_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/06/11/285233_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/06/11/285227_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/06/11/285049_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/06/11/285267_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270464_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270458_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270563_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270455_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270558_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270556_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270448_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270410_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270366_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270384_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270385_tiny.mp4",
    "https://cdn.pixabay.com/video/2025/04/07/270379_tiny.mp4",

];

let currentVideo=0;

document.getElementById("changeBgBtn").addEventListener("click",()=>{
  currentVideo=(currentVideo+1)%bgVideos.length;
  const bgVideo=document.getElementById("bg-video");
  bgVideo.src=bgVideos[currentVideo];
  bgVideo.load();
  bgVideo.play();
});
