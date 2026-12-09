(function(){
function mark(){
  var hs=document.getElementsByTagName('h2');
  for(var i=0;i<hs.length;i++){
    var h=hs[i];
    if(h.textContent.trim()!=='Area Riservata')continue;
    var box=h.parentElement,ov=box&&box.parentElement;
    if(!box||!ov||box.classList.contains('sfv-gbox'))continue;
    if(!box.querySelector('input[type=password]'))continue;
    box.classList.add('sfv-gbox');ov.classList.add('sfv-gov');
    var im=box.querySelector('img');if(im)im.classList.add('sfv-glogo');
    var ps=box.querySelectorAll('p');
    if(ps[0])ps[0].classList.add('sfv-glabel');
    if(ps[1])ps[1].classList.add('sfv-gdesc');
    var b=box.querySelector('button[type=submit]');if(b)b.classList.add('sfv-gbtn');
    var inp=box.querySelector('input[type=password]');if(inp)inp.classList.add('sfv-gpwd');
    var f=box.querySelector('form');if(f)f.classList.add('sfv-gform');
  }
}
new MutationObserver(mark).observe(document.documentElement,{childList:true,subtree:true});
mark();
})();
