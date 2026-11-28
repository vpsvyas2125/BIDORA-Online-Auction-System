const lots = [
 {id:8,category:'art',label:'ART & DECOR',name:'Abstract oil on canvas',artist:'Signed original · 1980s',bid:24500,bids:18,ends:2*3600+18*60+32,image:'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85'},
 {id:12,category:'watches',label:'TIMEPIECES',name:'Heritage automatic watch',artist:'Stainless steel · Swiss movement',bid:38200,bids:26,ends:4*3600+12*60+5,image:'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85'},
 {id:17,category:'collectibles',label:'COLLECTIBLES',name:'Vintage film camera',artist:'35mm rangefinder · 1970s',bid:12600,bids:14,ends:5*3600+40*60+11,image:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85'},
 {id:21,category:'art',label:'ART & DECOR',name:'Sculptural ceramic vessel',artist:'Hand-thrown stoneware',bid:7800,bids:9,ends:7*3600+5*60+45,image:'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85'},
 {id:26,category:'collectibles',label:'COLLECTIBLES',name:'Collector vinyl record set',artist:'Limited pressing · 6 records',bid:5400,bids:11,ends:9*3600+20*60+9,image:'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=900&q=85'},
 {id:31,category:'watches',label:'TIMEPIECES',name:'Classic dress watch',artist:'Gold-tone case · 1960s style',bid:18900,bids:21,ends:12*3600+10*60+2,image:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85'}
];
let activeFilter='all', selectedLot=null;
const initialEnds={}; lots.forEach(l=>initialEnds[l.id]=Date.now()+l.ends*1000);
const rupees=n=>'₹'+n.toLocaleString('en-IN');
function timeLeft(id){let s=Math.max(0,Math.floor((initialEnds[id]-Date.now())/1000));let h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`}
function render(){
 const q=document.getElementById('searchInput').value.toLowerCase();
 let data=lots.filter(l=>(activeFilter==='all'||l.category===activeFilter)&&(`${l.name} ${l.label} ${l.artist}`).toLowerCase().includes(q));
 const sort=document.getElementById('sortSelect').value;
 if(sort==='low')data.sort((a,b)=>a.bid-b.bid);if(sort==='high')data.sort((a,b)=>b.bid-a.bid);if(sort==='ending')data.sort((a,b)=>initialEnds[a.id]-initialEnds[b.id]);
 const grid=document.getElementById('auctionGrid');
 grid.innerHTML=data.length?data.map(l=>`<article class="auction-card"><div class="card-image" style="background-image:url('${l.image}')"><span class="lot-tag">LOT #${String(l.id).padStart(3,'0')}</span><button class="watch-btn" data-watch="${l.id}" aria-label="Save lot">♡</button></div><div class="card-body"><div class="card-category">${l.label}</div><h3>${l.name}</h3><div class="bid-row"><div><small>CURRENT HIGHEST BID</small><strong>${rupees(l.bid)}</strong></div><div class="bid-count">${l.bids} bids</div></div><div class="timer-row"><div><small>AUCTION ENDS IN</small><div class="countdown" data-timer="${l.id}">${timeLeft(l.id)}</div></div><button class="bid-btn" data-bid="${l.id}">Place bid ↗</button></div></div></article>`).join(''):'<div class="empty-state">No lots match your search. Try another keyword.</div>';
}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;render()}));
document.getElementById('searchInput').addEventListener('input',render);document.getElementById('sortSelect').addEventListener('change',render);
document.getElementById('focusSearch').addEventListener('click',()=>{document.getElementById('searchInput').focus();document.getElementById('auctions').scrollIntoView({behavior:'smooth'})});
const modal=document.getElementById('bidModal');
function openBid(id){selectedLot=lots.find(l=>l.id===id);document.getElementById('modalTitle').textContent=selectedLot.name;document.getElementById('modalCurrent').textContent=rupees(selectedLot.bid);const min=selectedLot.bid+100;document.getElementById('bidAmount').value=min;document.getElementById('bidAmount').min=min;document.getElementById('bidHint').textContent=`Minimum next bid: ${rupees(min)}`;modal.classList.add('show')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bid]');if(b)openBid(Number(b.dataset.bid));const w=e.target.closest('[data-watch]');if(w){w.classList.toggle('saved');w.textContent=w.classList.contains('saved')?'♥':'♡';toast(w.classList.contains('saved')?'Lot added to your watchlist':'Lot removed from your watchlist')}if(e.target.matches('[data-close]')||e.target===modal)modal.classList.remove('show')});
document.getElementById('confirmBid').addEventListener('click',()=>{const amount=Number(document.getElementById('bidAmount').value);if(!amount||amount<selectedLot.bid+100){toast(`Please enter at least ${rupees(selectedLot.bid+100)}`);return}selectedLot.bid=amount;selectedLot.bids++;modal.classList.remove('show');render();toast(`Demo bid placed: ${rupees(amount)} on ${selectedLot.name}`)});
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
document.getElementById('loginBtn').addEventListener('click',()=>toast('Demo preview: sign-in is not connected.'));
document.getElementById('registerBtn').addEventListener('click',()=>toast('Demo preview: account registration is not connected.'));
document.getElementById('mobileMenu').addEventListener('click',()=>document.getElementById('auctions').scrollIntoView({behavior:'smooth'}));
render();setInterval(()=>document.querySelectorAll('[data-timer]').forEach(el=>el.textContent=timeLeft(Number(el.dataset.timer))),1000);
