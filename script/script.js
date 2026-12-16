(function(){
  // Contador de visitas 
  var v=1;
  try{v=(parseInt(localStorage.getItem('xca6l_views')||'0',10)||0)+1;localStorage.setItem('kxtp_views',v)}catch(e){}
  document.getElementById('n').textContent=v;

  // Cambiar avatar con clic
  var f=document.getElementById('f'),av=document.getElementById('avatar');
  av.onclick=function(){f.click()};
  f.onchange=function(){read(f.files[0],function(u){av.src=u})};

  // Arrastrar una imagen a la página para cambiar el fondo
  var bg=document.getElementById('bg');
  addEventListener('dragover',function(e){e.preventDefault()});
  addEventListener('drop',function(e){e.preventDefault();read(e.dataTransfer.files[0],function(u){bg.style.backgroundImage='url('+u+')'})});
  function read(file,cb){if(!file||file.type.indexOf('image')!==0)return;var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsDataURL(file)}

  // Botón de sonido: quita las // y pon la ruta de tu audio
  var a=document.getElementById('a'),sp=document.getElementById('snd'),on=false;
  a.src="audio/musica.mp3";
  a.volume=0.7; 
  sp.onclick=function(){on=!on;if(a.src){on?a.play():a.pause()}sp.style.opacity=on?1:.5};
  sp.style.opacity=.5;
})();