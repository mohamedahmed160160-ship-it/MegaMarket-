// Demo marketplace logic (no backend required).
// For full project, connect to backend/api endpoints (see backend/server.js).

const servicesSeed = [
  { id: 1, title: "تصميم شعار احترافي", price: 80, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop", desc: "تصميم شعار بإبداع وملف مصدر." },
  { id: 2, title: "برمجة موقع شركة", price: 600, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop", desc: "موقع متكامل WordPress أو Laravel." },
  { id: 3, title: "حملة إعلانات سوشيال", price: 250, image: "https://images.unsplash.com/photo-1509474520651-53cf6a805937?q=80&w=1200&auto=format&fit=crop", desc: "Ads إدارة وإطلاق وتحسين النتائج." },
  { id: 4, title: "تطبيق موبايل تجريبي", price: 1200, image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop", desc: "Flutter/React Native نسخة أولية." },
  { id: 5, title: "تحسين SEO", price: 180, image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop", desc: "تحسين ظهور موقعك في البحث." },
  { id: 6, title: "إدارة متجر إلكتروني", price: 300, image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200&auto=format&fit=crop", desc: "إدارة المنتجات والطلبات والدعم." },
];

const LS = {
  get(key, fallback = null){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch(_) { return fallback; } },
  set(key, val){ localStorage.setItem(key, JSON.stringify(val)); },
  remove(key){ localStorage.removeItem(key); }
};

function renderServices(list){
  const grid = document.getElementById("grid");
  if(!grid) return;
  grid.innerHTML = "";
  list.forEach(s => {
    const card = document.createElement("div");
    card.className = "p-4 rounded-2xl bg-white border shadow-sm flex flex-col";
    card.innerHTML = `
      <img src="${s.image}" class="rounded-xl h-40 w-full object-cover" alt="${s.title}"/>
      <h3 class="mt-3 font-semibold">${s.title}</h3>
      <p class="text-sm text-gray-600 line-clamp-2">${s.desc || ""}</p>
      <div class="mt-3 flex items-center justify-between">
        <span class="font-bold">$${s.price}</span>
        <button data-id="${s.id}" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">اطلب الآن</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterServices(){
  const q = (document.getElementById("searchInput")?.value || "").trim();
  const list = q ? servicesSeed.filter(s => s.title.includes(q) || s.desc?.includes(q)) : servicesSeed;
  renderServices(list);
}

function authInit(){
  const modal = document.getElementById("authModal");
  const open = document.getElementById("openAuth");
  const close = document.getElementById("closeAuth");
  const form = document.getElementById("loginForm");
  const userEmail = document.getElementById("userEmail");
  const logoutBtn = document.getElementById("logoutBtn");

  const user = LS.get("demo_user");
  if(userEmail && user){ userEmail.textContent = user.email; }
  if(logoutBtn){ logoutBtn.onclick = ()=>{ LS.remove("demo_user"); location.href = "./index.html"; }; }

  if(open){ open.onclick = ()=> modal?.classList.remove("hidden"); }
  if(close){ close.onclick = ()=> modal?.classList.add("hidden"); }
  if(form){
    form.onsubmit = (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if(!data.email || !data.password){ return; }
      LS.set("demo_user", { email: data.email });
      form.reset();
      modal?.classList.add("hidden");
      alert("تم تسجيل الدخول بنجاح (تجريبي).");
      location.href = "./dashboard.html";
    };
  }
}

function dashboardInit(){
  const wrap = document.getElementById("myServices");
  const form = document.getElementById("serviceForm");
  const user = LS.get("demo_user");
  if(!wrap || !form) return;
  if(!user){ alert("فضلاً قم بتسجيل الدخول أولاً."); location.href = "./index.html"; return; }

  const my = LS.get("my_services", []);
  const draw = ()=>{
    wrap.innerHTML = "";
    my.forEach((s, idx)=>{
      const el = document.createElement("div");
      el.className = "p-3 bg-white border rounded-xl";
      el.innerHTML = `
        <img src="${s.image || 'https://placehold.co/600x400'}" class="rounded-lg h-32 w-full object-cover"/>
        <div class="mt-2 font-semibold">${s.title}</div>
        <div class="text-sm text-gray-600">$${s.price}</div>
        <button data-idx="${idx}" class="mt-2 w-full px-3 py-1.5 rounded-lg border">حذف</button>
      `;
      wrap.appendChild(el);
    });
    wrap.querySelectorAll("button").forEach(btn=>{
      btn.onclick = ()=>{
        const idx = +btn.dataset.idx;
        my.splice(idx,1);
        LS.set("my_services", my);
        draw();
      };
    });
  };
  draw();

  form.onsubmit = (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    my.push({
      title: data.title, price: Number(data.price || 0), image: data.image, desc: data.desc
    });
    LS.set("my_services", my);
    form.reset();
    draw();
  };
}

// Init
document.addEventListener("DOMContentLoaded", ()=>{
  if(document.getElementById("grid")){
    renderServices(servicesSeed);
    document.getElementById("searchInput")?.addEventListener("input", filterServices);
  }
  authInit();
  dashboardInit();
});
