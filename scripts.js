// Shared JS: datetime, audio, modal
(function(){
  // Date/time
  function updateDateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2,'0');
    const minutes = String(now.getMinutes()).padStart(2,'0');
    const seconds = String(now.getSeconds()).padStart(2,'0');
    const timeString = `${hours}:${minutes}:${seconds}`;
    const options = { weekday:'long', year:'numeric', month:'long', day:'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    const t = document.getElementById('timeDisplay');
    const d = document.getElementById('dateDisplay');
    if (t) t.textContent = timeString;
    if (d) d.textContent = dateString;
  }
  setInterval(updateDateTime,1000);
  updateDateTime();

  // Audio
  const audio = document.getElementById('bgMusic');
  let isPlaying = false;
  if (audio) audio.volume = 0.5;
  window.togglePlay = function togglePlay(){
    const playBtn = document.getElementById('playBtn');
    if (!audio) return;
    if (isPlaying) { audio.pause(); if(playBtn) playBtn.textContent='▶️'; isPlaying=false; }
    else { audio.play(); if(playBtn) playBtn.textContent='⏸️'; isPlaying=true; }
  };
  window.changeVolume = function changeVolume(value){ if(audio) audio.volume = value/100; };
  window.prevSong = function(){ alert('Previous song feature - Add your playlist here!'); };
  window.nextSong = function(){ alert('Next song feature - Add your playlist here!'); };

  // Image modal
  window.openImage = function(src){
    const modal = document.getElementById('imageModal');
    const img = document.getElementById('modalImage');
    if(modal && img){ modal.style.display='flex'; img.src = src; }
  };
  window.closeImage = function(){
    const modal = document.getElementById('imageModal');
    if(modal) modal.style.display='none';
  };
  document.addEventListener('click', function(e){
    const modal = document.getElementById('imageModal');
    if(modal && e.target === modal) closeImage();
  });
})();
