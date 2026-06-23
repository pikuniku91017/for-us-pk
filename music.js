const PLAYLIST=[{id:'UbUvTJfloDU',name:'Photograph — Ed Sheeran'},{id:'n-v2JEkEIJ0',name:'Yellow — Coldplay'}];
let cur=0,player=null,playing=false,ready=false;
function initMusic(){const t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t);}
window.onYouTubeIframeAPIReady=function(){
  player=new YT.Player('yt-player',{height:'1',width:'1',videoId:PLAYLIST[0].id,
    playerVars:{autoplay:0,controls:0,disablekb:1,fs:0,modestbranding:1,rel:0,playsinline:1},
    events:{
      onReady:()=>{ready=true;player.setVolume(20);player.playVideo();},
      onStateChange:(e)=>{
        if(e.data===YT.PlayerState.ENDED){cur=(cur+1)%PLAYLIST.length;player.loadVideoById(PLAYLIST[cur].id);playing=true;}
        if(e.data===YT.PlayerState.PLAYING){playing=true;updateMusicUI();}
        if(e.data===YT.PlayerState.PAUSED){playing=false;updateMusicUI();}
      }
    }
  });
};
function updateMusicUI(){
  const n=document.getElementById('song-name'),p=document.getElementById('play-btn');
  if(n)n.textContent=PLAYLIST[cur].name;
  if(p)p.innerHTML=playing?'&#10074;&#10074;':'&#9654;';
  document.querySelectorAll('.bar').forEach(b=>b.classList.toggle('paused',!playing));
}
function setupMusic(){
  document.getElementById('play-btn').addEventListener('click',()=>{if(!ready)return;playing?player.pauseVideo():player.playVideo();});
  document.getElementById('next-btn').addEventListener('click',()=>{cur=(cur+1)%PLAYLIST.length;if(ready){player.loadVideoById(PLAYLIST[cur].id);playing=true;}updateMusicUI();});
  document.getElementById('prev-btn').addEventListener('click',()=>{cur=(cur-1+PLAYLIST.length)%PLAYLIST.length;if(ready){player.loadVideoById(PLAYLIST[cur].id);playing=true;}updateMusicUI();});
}
function reveal(){document.querySelectorAll('.letter-section').forEach(s=>{const r=s.getBoundingClientRect();if(r.top<window.innerHeight-60)s.classList.add('visible');});}
