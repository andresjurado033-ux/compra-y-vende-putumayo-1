let inicial=[
{t:"Yamaha XTZ 150 • 2022 • Mocoa",p:8500000,c:"Motos",img:"https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600",d:"Moto en excelente estado, mantenimiento al día, llantas nuevas, SOAT vigente. Incluye casco y papeles al día.",wa:"573001234567",ciudad:"Mocoa"},
{t:"Xiaomi Redmi Note 12 • 128GB • Puerto Asís",p:1200000,c:"Celulares",img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600",d:"Celular como nuevo, batería al 100%, con caja y cargador original.",wa:"573001234567",ciudad:"Puerto Asís"},
{t:"Café de Putumayo • 500g • Orgánico",p:45000,c:"Comida",img:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600",d:"Café 100% orgánico de Putumayo, tostado artesanal.",wa:"573001234567",ciudad:"Mocoa"},
{t:"Yamaha FZ 150 - 2022 • Puerto Asís",p:7500000,c:"Motos",img:"https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600",d:"Moto en excelente estado, mantenimiento al día, llantas nuevas, SOAT vigente.",wa:"573001234567",ciudad:"Puerto Asís"},
{t:"Casa en Puerto Asís",p:120000000,c:"Casas",img:"https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600",d:"Casa amplia con 3 habitaciones, patio grande, cerca al centro.",wa:"573001234567",ciudad:"Puerto Asís"},
{t:"Camiseta Putumayo",p:45000,c:"Ropa",img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",d:"Camiseta 100% algodón, tallas S a XL.",wa:"573001234567",ciudad:"Puerto Asís"}
];
let guardados = JSON.parse(localStorage.getItem('vende') || '[]');
let productos = [...guardados, ...inicial];
let catActual='Todo', fotoURL='', catSel='Motos';
function formato(n){return "$"+n.toLocaleString('es-CO')+" COP"}
function mostrar(){
  let texto=document.getElementById('busqueda').value.toLowerCase();
  let html='';
  productos.forEach((pr,i)=>{
    if((catActual=='Todo'||pr.c==catActual) && pr.t.toLowerCase().includes(texto)){
      html+=`<div class="card" onclick="ver(${i})"><div style="position:relative"><span class="tag">${pr.c}</span><img src="${pr.img}"></div><div class="inf"><b>${formato(pr.p)}</b><p>${pr.t}</p><button class="wa-btn" onclick="event.stopPropagation();hablarProd(${i})">💬 WhatsApp</button></div></div>`;
    }
  });
  document.getElementById('lista').innerHTML=html||'<p>No hay resultados</p>';
}
function buscar(){mostrar()}
function filtrarCat(c,btn){catActual=c;document.querySelectorAll('.cat').forEach(b=>b.classList.remove('active'));btn.classList.add('active');mostrar()}
function ir(vista,btn){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+vista).classList.add('active');
  if(btn){document.querySelectorAll('nav button').forEach(b=>b.classList.remove('nav-active'));btn.classList.add('nav-active')}
  window.scrollTo(0,0);
  if(vista=='inicio') mostrar();
}
function ver(i){
  let pr=productos[i];
  document.getElementById('d-img').src=pr.img;
  document.getElementById('d-titulo').innerText=pr.t;
  document.getElementById('d-precio').innerText=formato(pr.p);
  document.getElementById('d-desc').innerText=pr.d;
  document.getElementById('d-ubi').innerText="📍 Ubicación: "+(pr.ciudad||"Puerto Asís")+", Putumayo";
  window._actual=pr;
  ir('detalle');
}
function hablar(){ let pr=window._actual; window.open('https://wa.me/'+(pr.wa||'573001234567')+'?text='+encodeURIComponent('Hola, me interesa: '+pr.t+' - '+formato(pr.p)),'_blank'); }
function hablarProd(i){ window._actual=productos[i]; hablar(); }
function selCat(b,cat){document.querySelectorAll('.cat2').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');catSel=cat;}
function previewFoto(e){ let f=e.target.files[0]; if(!f)return; let r=new FileReader(); r.onload=()=>{fotoURL=r.result; let im=document.getElementById('preview'); im.src=fotoURL; im.style.display='block';}; r.readAsDataURL(f); }
function publicar(){
  let t=document.getElementById('p-titulo').value;
  let p=parseInt(document.getElementById('p-precio').value)||0;
  let ci=document.getElementById('p-ciudad').value;
  let wa=document.getElementById('p-wa').value || '573001234567';
  if(!t){alert('Escribe qué vendes');return;}
  let nuevo={t:t+' • '+ci,p:p,c:catSel,img:fotoURL||'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',d:document.getElementById('p-desc').value||'Producto en buen estado, contacta por WhatsApp.',wa:wa,ciudad:ci};
  guardados.unshift(nuevo); localStorage.setItem('vende',JSON.stringify(guardados));
  productos.unshift(nuevo);
  alert('¡Publicado! 🎉 Ya aparece en Inicio');
  ir('inicio');
}
mostrar();
