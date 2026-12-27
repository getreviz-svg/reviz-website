const $=s=>document.querySelector(s);
const sections=['overview','products','orders','customers','subjects','settings'];
const labels={overview:'Overview',products:'Products',orders:'Orders',customers:'Customers',subjects:'Subjects',settings:'Settings'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let q='';
const subjectFiles={};
function theme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('reviz-studio-theme',t)}catch{}}
let t;try{t=localStorage.getItem('reviz-studio-theme')}catch{}
theme(t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#theme').onclick=()=>theme(document.documentElement.dataset.theme==='dark'?'light':'dark');
function render(){
 const r=sections.includes(location.hash.slice(1))?location.hash.slice(1):'overview';
 $('#nav').innerHTML=sections.map((s,i)=>'<a href="#'+s+'" '+(s===r?'aria-current="page"':'')+'>'+['▦','▤','↗','♙','✳','⚙'][i]+' '+labels[s]+'</a>').join('');
 $('#title').textContent=r==='overview'?'Your REVIZ workspace':labels[r];
 $('#sub').textContent=r==='overview'?'One-Liners. Smarter Revision.':'Studio preview';
 const v=$('#view');
 if(r==='overview'){
  v.innerHTML='<div class="cards">'+[['Products',PRODUCTS.length],['Orders','—'],['Revenue','—'],['Customers','—']].map(([l,n])=>'<div class="card">'+l+'<b class="num">'+n+'</b></div>').join('')+'</div><div class="card"><h2>Quick navigation</h2><div class="row"><a href="#products">▤ Browse products →</a><a href="#subjects">✳ Explore subjects →</a></div></div><div class="card"><h2>Recent activity</h2><p>No live activity connected yet.</p></div>';
 }else if(r==='products'){
  v.innerHTML='<input id="search" placeholder="Search products" aria-label="Search products"><div id="items"></div>';
  const list=()=>{$('#items').innerHTML=PRODUCTS.filter(p=>(p.title+' '+p.subject).toLowerCase().includes(q.toLowerCase())).map(p=>'<div class="card"><h2>'+esc(p.title)+'</h2><p>'+esc(p.short)+'</p><small>'+esc(p.subject)+'</small><b class="num">₹'+esc(p.price)+'</b></div>').join('')||'<p>No matching products.</p>'};
  $('#search').oninput=e=>{q=e.target.value;list()};list();
 }else if(r==='subjects'){
  v.innerHTML='<div class="notice">GIF preview only: files selected here stay in this browser session. They are not uploaded to Cloudflare or saved for visitors.</div><div class="cards">'+['Geography','History'].map(s=>'<div class="card"><h2>'+s+'</h2><p>'+(s==='Geography'?'Example: an illustrated volcano animation.':'Example: an illustrated charkha animation.')+'</p><label for="gif-'+s.toLowerCase()+'">Choose a GIF</label><p><input id="gif-'+s.toLowerCase()+'" type="file" accept="image/gif,.gif"></p><div id="preview-'+s.toLowerCase()+'">'+(subjectFiles[s]?'<img alt="'+s+' GIF preview" style="width:100%;max-height:190px;object-fit:contain;border-radius:12px" src="'+subjectFiles[s]+'">':'<small>No GIF selected yet.</small>')+'</div><p id="status-'+s.toLowerCase()+'" aria-live="polite"></p></div>').join('')+'</div><div class="card"><h2>What happens next?</h2><p>Once you approve the look, we can connect permanent file storage so approved GIFs can appear on the public REVIZ storefront. That requires a storage setup; this preview does not upload files.</p></div>';
  ['Geography','History'].forEach(s=>{$('#gif-'+s.toLowerCase()).onchange=e=>{const f=e.target.files&&e.target.files[0],key=s.toLowerCase();if(!f)return;if(f.type!=='image/gif'&&!f.name.toLowerCase().endsWith('.gif')){$('#status-'+key).textContent='Please choose a GIF file.';e.target.value='';return}if(f.size>10*1024*1024){$('#status-'+key).textContent='Please choose a GIF under 10 MB.';e.target.value='';return}if(subjectFiles[s])URL.revokeObjectURL(subjectFiles[s]);subjectFiles[s]=URL.createObjectURL(f);$('#preview-'+key).innerHTML='<img alt="'+s+' GIF preview" style="width:100%;max-height:190px;object-fit:contain;border-radius:12px" src="'+subjectFiles[s]+'">';$('#status-'+key).textContent=f.name+' · '+(f.size/1024/1024).toFixed(1)+' MB · local preview only';};});
 }else if(r==='settings'){
  v.innerHTML='<div class="card"><h2>Appearance</h2><button id="flip">Switch light / dark</button><p>Theme preference is saved in this browser.</p></div>';
  $('#flip').onclick=()=>$('#theme').click();
 }else{
  v.innerHTML='<div class="card"><h2>No '+r+' connected</h2><p>This section is ready for a future backend. No live customer or order data is shown.</p></div>';
 }
}
onhashchange=()=>{q='';render()};render();
