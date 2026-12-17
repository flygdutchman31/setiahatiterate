const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),sizes=['S','M','L','XL','XXL'],money=n=>'Rp'+(n*130000).toLocaleString('id-ID'),wa=t=>'https://wa.me/6288989620968?text='+encodeURIComponent(t);
let en=false,chosen='',count=1,bag={},slide=0,start;
try{bag=JSON.parse(localStorage.lotusBag||'{}')||{}}catch{}
const tr=t=>t.split('|')[+en]
function render(){
 document.documentElement.lang=en?'en':'id'
 all('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t))
 $('#lang').innerHTML=en?'ID / <strong>EN</strong>':'<strong>ID</strong> / EN'
 all('.contact').forEach(a=>a.href=wa(tr('Halo LOTUSBOY, saya ingin bertanya tentang kaos SH Terate.|Hi LOTUSBOY, I have a question about the SH Terate tee.')))
 $('.fit').href=wa(tr('Halo, boleh minta tabel ukuran kaos SH Terate?|Hello, could I see the size chart for the SH Terate tee?'))
 $('#sizes').innerHTML=sizes.map(s=>'<button aria-pressed="'+(chosen===s)+'">'+s+'</button>').join('')
 $('output').textContent=count
 let n=0,html=''
 for(const s of sizes){
  const q=bag[s]
  if(!Number.isInteger(q)||q<1||q>99)continue
  n+=q
  html+='<div class="item" data-size="'+s+'"><img src="assets/katalog-kaos.webp" alt=""><div><strong>SH Terate · '+s+'</strong><br>'+money(q)+'<div class="step"><button>−</button>'+q+'<button>+</button></div></div><button aria-label="Remove">×</button></div>'
 }
 $('#items').innerHTML=html||tr('Keranjang masih kosong.|Your bag is empty.')
 $('#cart b').textContent=n
 $('form').hidden=!n
 $('#total').textContent=money(n)
 try{localStorage.lotusBag=JSON.stringify(bag)}catch{}
}
$('#lang').onclick=()=>{en=!en;render()}
$('.how').onclick=()=>{$('#guide').open=true;$('#guide').scrollIntoView({block:'center'})}
$('#sizes').onclick=e=>{if(e.target.matches('button')){chosen=e.target.textContent;render()}}
$('#minus').onclick=()=>$('output').textContent=count=Math.max(1,count-1)
$('#plus').onclick=()=>$('output').textContent=count=Math.min(99,count+1)
$('#cart').onclick=()=>$('#drawer').showModal()
$('#add').onclick=()=>{
 if(!chosen){$('#add span').textContent=tr('Pilih ukuran dulu|Select a size first');$('#sizes button').focus();return}
 if((bag[chosen]||0)+count>99){$('#add span').textContent=tr('Maks. 99 per ukuran|Max. 99 per size');return}
 bag[chosen]=(bag[chosen]||0)+count;count=1;render();$('#drawer').showModal()
}
$('#items').onclick=e=>{
 if(!e.target.matches('button'))return
 const s=e.target.closest('.item').dataset.size,op=e.target.textContent
 bag[s]=op==='×'?0:Math.min(99,bag[s]+(op==='+'?1:-1));render()
}
$('form').onsubmit=e=>{
 e.preventDefault()
 const rows=sizes.filter(s=>bag[s]>0).map(s=>s+' × '+bag[s])
 const msg=[tr('Halo LOTUSBOY, saya ingin preorder kaos SH Terate.|Hello LOTUSBOY, I would like to preorder the SH Terate tee.'),...rows,'Subtotal '+$('#total').textContent,$('#buyer').value.trim(),$('#city').value.trim(),tr('Mohon konfirmasi desain, ongkir dan jadwal pengiriman.|Please confirm design, shipping cost and delivery dates.')].join('\n')
 window.open(wa(msg),'_blank','noopener,noreferrer')
}
const img=$('#photo img')
function change(d){
 slide=(slide+d+3)%3
 img.src=slide===2?'assets/lotusboy-emblem-480.webp':'assets/katalog-kaos.webp'
 img.style.objectFit=slide===2?'contain':'cover'
 $('#photo').style.background=slide===2?'white':'transparent'
 img.style.transform=slide===1?'scale(1.85) translate(-1%,6%)':'none'
 $('#counter').textContent='0'+(slide+1)
 $('.controls i').style.setProperty('--pos',(slide+1)*100/3+'%')
}
$('#prev').onclick=()=>change(-1);$('#next').onclick=()=>change(1)
$('#photo').onpointerdown=e=>{start=e.clientX}
$('#photo').onpointerup=e=>{if(Math.abs(start-e.clientX)>45)change(start>e.clientX?1:-1)}
img.draggable=false
$('#zoom').onclick=()=>{$('#light img').src=img.src;$('#light').showModal()}
$('#photo').onclick=e=>{if(Math.abs(start-e.clientX)<10)$('#zoom').click()}
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
all('dialog').forEach(d=>d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom))d.close()})
render()
