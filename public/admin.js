const viewRoot=document.querySelector('#view');
const titleRoot=document.querySelector('#page-title');
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const views={
overview:()=>`<div class="stats">
<div class="stat"><span>Products listed</span><strong>${PRODUCTS.length}</strong><small>In the storefront catalogue</small></div>
<div class="stat"><span>Orders</span><strong>—</strong><small>Connect order database</small></div>
<div class="stat"><span>Customers</span><strong>—</strong><small>Connect customer records</small></div>
<div class="stat"><span>Revenue</span><strong>—</strong><small>Payment integration required</small></div>
</div>
<div class="panel-grid"><div class="panel"><div class="section-head"><h2>Recent orders</h2><span class="tag">Not connected</span></div><div class="empty"><b>No live order data yet</b>Orders will appear here after a secure order system is connected.</div></div>
<div class="panel"><div class="section-head"><h2>Getting started</h2><span class="tag">Setup</span></div><p class="muted">Your storefront catalogue is available. The next steps are secure admin sign-in, a database, and then payments with protected PDF delivery.</p></div></div>
<div class="section-head"><h2>Storefront products</h2><button class="tag" data-go="products">View products →</button></div>${productList()}`,
products:()=>`<div class="section-head"><h2>Product catalogue</h2><span class="tag">${PRODUCTS.length} listed</span></div><p class="muted">This preview reads the current public catalogue. Editing and saving products will be enabled after the database and admin authentication are set up.</p>${productList()}`,
orders:()=>`<div class="panel"><div class="section-head"><h2>Orders</h2><span class="tag">Not connected</span></div><div class="empty"><b>Order management is not connected</b>No real orders are being collected or displayed in this dashboard yet.</div></div>`,
customers:()=>`<div class="panel"><div class="section-head"><h2>Customers</h2><span class="tag">Not connected</span></div><div class="empty"><b>Customer records are not connected</b>Customer information will only be stored after we build a secure, consent-based checkout flow.</div></div>`,
settings:()=>`<div class="panel"><h2>Workspace setup</h2>
<div class="setting-row"><div><b>Admin authentication</b><div class="muted">Protect this dashboard before publishing it.</div></div><span class="tag">Required</span></div>
<div class="setting-row"><div><b>Database</b><div class="muted">Products, orders and customer records.</div></div><span class="tag">Not connected</span></div>
<div class="setting-row"><div><b>Payments</b><div class="muted">Payment gateway and server-side verification.</div></div><span class="tag">Not connected</span></div>
<div class="setting-row"><div><b>PDF delivery</b><div class="muted">Private file storage and time-limited access.</div></div><span class="tag">Not connected</span></div>
</div>`
};
function productList(){return `<div class="product-list">${PRODUCTS.map(p=>`<div class="product-row"><div class="thumb">PDF</div><div class="product-info"><b>${safe(p.title)}</b><span>${safe(p.subject)} · Digital download</span></div><span class="price">${money(p.price)}</span><span class="status">Listed</span></div>`).join('')}</div>`}
function show(name){const key=views[name]?name:'overview';titleRoot.textContent=key[0].toUpperCase()+key.slice(1);viewRoot.innerHTML=views[key]();document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===key));}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
viewRoot.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)show(b.dataset.go)});
show('overview');
