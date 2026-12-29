/* lynkx — video manifest loader (reads from CMS-managed content/videos.json) */
window.LYNKX_VIDEOS = [];
fetch('/content/videos.json')
  .then(function(r){ return r.json(); })
  .then(function(d){
    window.LYNKX_VIDEOS = d.items || [];
    document.dispatchEvent(new Event('lyknx:ready'));
  })
  .catch(function(){
    document.dispatchEvent(new Event('lyknx:ready'));
  });
