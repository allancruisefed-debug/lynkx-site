/* lynkx — clients manifest loader (reads from CMS-managed content/clients.json) */
window.LYNKX_CLIENTS = [];
fetch('/content/clients.json')
  .then(function(r){ return r.json(); })
  .then(function(d){
    window.LYNKX_CLIENTS = d.items || [];
    document.dispatchEvent(new Event('lyknx:clients-ready'));
  })
  .catch(function(){
    document.dispatchEvent(new Event('lyknx:clients-ready'));
  });
