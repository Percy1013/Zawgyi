/* Shared public JavaScript:
   - Seeds LocalStorage on first load
   - Renders announcements/news/events/tenants on relevant pages
   - Product list with search + category filter
   - Product details via URL query (?id=p1)
   - Breadcrumb, mobile nav, back-to-top, toasts
*/

(function(){
  const STORAGE_KEY = "ZP_DATA_V1";
  const AUTH_KEY = "ZP_ADMIN_AUTH";

  // ---------- Utilities ----------
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

  function isoToNice(iso){
    if(!iso) return "";
    const d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString(undefined, { year:"numeric", month:"short", day:"2-digit" });
  }

  function safeText(s){
    return String(s ?? "").replace(/[<>]/g, "");
  }

  function toast(title, desc, kind="ok"){
    let wrap = $(".toast-wrap");
    if(!wrap){
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const t = document.createElement("div");
    t.className = "toast" + (kind==="error" ? " error" : kind==="warn" ? " warn" : "");
    t.innerHTML = `<div class="t">${safeText(title)}</div><div class="d">${safeText(desc)}</div>`;
    wrap.appendChild(t);
    setTimeout(()=>{ t.style.opacity="0"; t.style.transform="translateY(-6px)"; }, 2600);
    setTimeout(()=>{ t.remove(); }, 3200);
  }

  function confirmDialog(message){
    return window.confirm(message);
  }

  function getData(){
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return null;
    try { return JSON.parse(raw); } catch { return null; }
  }

  function setData(data){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function seedIfNeeded(){
    if(getData()) return;
    if(!window.ZP_SEED){
      console.warn("Seed dataset missing (data.js).");
      setData({ announcements:[], news:[], events:[], tenants:[], products:[], healthTips:[] });
      return;
    }
    setData(window.ZP_SEED);
  }

  function sortByDateDesc(arr){
    return [...arr].sort((a,b)=> (b.dateISO||"").localeCompare(a.dateISO||""));
  }

  function todayISO(){
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth()+1).padStart(2,"0");
    const dd = String(d.getDate()).padStart(2,"0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function upcomingEvents(events, limit=3){
    // show next upcoming by date >= today
    const t = todayISO();
    return [...events]
      .filter(e => (e.dateISO||"") >= t)
      .sort((a,b)=> (a.dateISO||"").localeCompare(b.dateISO||""))
      .slice(0, limit);
  }

  // ---------- UI Shell ----------
  function initNav(){
    const toggle = $("#mobileToggle");
    const mob = $("#mobileNav");
    if(toggle && mob){
      toggle.addEventListener("click", ()=>{
        const show = mob.classList.toggle("show");
        toggle.setAttribute("aria-expanded", show ? "true" : "false");
      });
    }

    // set aria-current for nav
    const path = (location.pathname.split("/").pop() || "index.html");
    $$(".navlink").forEach(a=>{
      const href = a.getAttribute("href");
      if(href === path) a.setAttribute("aria-current", "page");
    });

    // breadcrumb
    const bc = $("#breadcrumb");
    if(bc){
      const nameMap = {
        "index.html":"Home",
        "products.html":"Products",
        "product.html":"Product",
        "health.html":"Health Tips",
        "news.html":"News & Updates",
        "events.html":"Events & Calendar",
        "tenants.html":"Partners",
        "contact.html":"Contact & FAQ",
        "login.html":"Admin Login",
        "admin.html":"Admin Dashboard",
      };
      const label = nameMap[path] || "Page";
      bc.innerHTML = `<a href="index.html">Home</a> / <span>${safeText(label)}</span>`;
    }

    // back-to-top
    const btt = $("#backToTop");
    if(btt){
      const btn = btt.querySelector("button");
      window.addEventListener("scroll", ()=>{
        btt.style.display = (window.scrollY > 700) ? "block" : "none";
      });
      btn?.addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}));
    }
  }

  // ---------- Rendering ----------
  function renderHome(data){
    const annWrap = $("#homeAnnouncements");
    const newsWrap = $("#homeNews");
    const evWrap = $("#homeEvents");

    if(annWrap){
      const anns = sortByDateDesc(data.announcements).slice(0,3);
      annWrap.innerHTML = anns.length ? anns.map(a=>`
        <div class="item" role="listitem">
          <div>
            <strong>${safeText(a.title)}</strong>
            <div class="meta">${safeText(a.message)}</div>
          </div>
          <div class="meta">${isoToNice(a.dateISO)}</div>
        </div>
      `).join("") : `<div class="notice"><strong>No announcements yet</strong><div class="muted">Admin can add announcements in the dashboard.</div></div>`;
    }

    if(newsWrap){
      const items = sortByDateDesc(data.news).slice(0,3);
      newsWrap.innerHTML = items.length ? items.map(n=>`
        <div class="item">
          <div>
            <strong>${safeText(n.title)}</strong>
            <div class="meta">${safeText(n.excerpt || "")}</div>
          </div>
          <div class="meta">${isoToNice(n.dateISO)}</div>
        </div>
      `).join("") : `<div class="notice"><strong>No news yet</strong><div class="muted">Admin can add news posts in the dashboard.</div></div>`;
    }

    if(evWrap){
      const up = upcomingEvents(data.events, 3);
      evWrap.innerHTML = up.length ? up.map(e=>`
        <div class="item">
          <div>
            <strong>${safeText(e.title)}</strong>
            <div class="meta">${safeText(e.location)} • ${safeText(e.time)}</div>
            <div class="meta">${safeText(e.description)}</div>
          </div>
          <div class="meta">${isoToNice(e.dateISO)}</div>
        </div>
      `).join("") : `<div class="notice"><strong>No upcoming events</strong><div class="muted">Admin can add events in the dashboard.</div></div>`;
    }
  }

  function renderProducts(data){
    const list = $("#productsList");
    const search = $("#productSearch");
    const filter = $("#productCategory");
    const count = $("#productCount");

    if(!list) return;

    const products = data.products || [];
    const categories = [...new Set(products.map(p=>p.category))].sort();

    if(filter && filter.options.length <= 1){
      categories.forEach(c=>{
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        filter.appendChild(opt);
      });
    }

    function apply(){
      const q = (search?.value || "").trim().toLowerCase();
      const cat = filter?.value || "all";

      const filtered = products.filter(p=>{
        const inCat = (cat === "all") ? true : (p.category === cat);
        const hay = `${p.name} ${p.short} ${p.details}`.toLowerCase();
        const inSearch = q ? hay.includes(q) : true;
        return inCat && inSearch;
      });

      if(count) count.textContent = `${filtered.length} item(s) found`;

      list.innerHTML = filtered.map(p=>`
        <div class="item">
          <div>
            <strong>${safeText(p.name)}</strong>
            <div class="meta">${safeText(p.short)}</div>
            <div class="meta">
              <span class="pill">${safeText(p.category)}</span>
              <span class="pill">SGD ${Number(p.price).toFixed(2)}</span>
            </div>
          </div>
          <div class="btn-row">
            <a class="btn primary" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View details for ${safeText(p.name)}">View</a>
          </div>
        </div>
      `).join("");

      if(!filtered.length){
        list.innerHTML = `<div class="notice"><strong>No matching products</strong><div class="muted">Try clearing the search or selecting “All categories”.</div></div>`;
      }
    }

    search?.addEventListener("input", apply);
    filter?.addEventListener("change", apply);
    apply();
  }

  function renderProductDetail(data){
    const wrap = $("#productDetail");
    if(!wrap) return;

    const params = new URLSearchParams(location.search);
    const id = params.get("id");

    const p = (data.products || []).find(x=>x.id === id);
    if(!p){
      wrap.innerHTML = `
        <div class="notice">
          <strong>Product not found</strong>
          <div class="muted">Please return to the Products page and select an item.</div>
          <div class="btn-row" style="margin-top:10px;">
            <a class="btn primary" href="products.html">Back to Products</a>
          </div>
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      <div class="card">
        <h2 style="margin:0 0 6px;">${safeText(p.name)}</h2>
        <div class="muted">
          <span class="pill">${safeText(p.category)}</span>
          <span class="pill">SGD ${Number(p.price).toFixed(2)}</span>
        </div>

        <div class="hr"></div>

        <h3>Overview</h3>
        <p class="muted" style="margin-top:6px;">${safeText(p.short)}</p>

        <h3>Details</h3>
        <p class="muted" style="margin-top:6px;">${safeText(p.details)}</p>

        <h3>Usage</h3>
        <p class="muted" style="margin-top:6px;">${safeText(p.usage)}</p>

        <h3>Warnings</h3>
        <div class="notice" role="note">
          <strong>Read label carefully</strong>
          <div class="muted">${safeText(p.warnings)}</div>
        </div>

        <div class="btn-row" style="margin-top:14px;">
          <a class="btn" href="products.html">Back</a>
          <button class="btn primary" id="demoAddCart">Add to Cart (Demo)</button>
        </div>
      </div>
    `;

    $("#demoAddCart")?.addEventListener("click", ()=>{
      toast("Added (Demo)", "Cart is not implemented in this static coursework demo.");
    });
  }

  function renderHealth(data){
    const list = $("#healthList");
    if(!list) return;

    const tips = sortByDateDesc(data.healthTips || []);
    list.innerHTML = tips.map(t=>`
      <div class="card">
        <div class="meta">${isoToNice(t.dateISO)}</div>
        <h3 style="margin:6px 0 6px;">${safeText(t.title)}</h3>
        <p class="muted" style="margin:0 0 10px;">${safeText(t.summary)}</p>
        <details>
          <summary class="btn" style="display:inline-flex;">Read more</summary>
          <p class="muted" style="margin-top:10px;">${safeText(t.content)}</p>
        </details>
      </div>
    `).join("") || `<div class="notice"><strong>No articles yet</strong><div class="muted">Starter content should appear after seeding.</div></div>`;
  }

  function renderNews(data){
    const list = $("#newsList");
    if(!list) return;

    const items = sortByDateDesc(data.news || []);
    list.innerHTML = items.map(n=>`
      <div class="card">
        <div class="meta">${isoToNice(n.dateISO)}</div>
        <h3 style="margin:6px 0 6px;">${safeText(n.title)}</h3>
        <p class="muted" style="margin:0 0 10px;">${safeText(n.excerpt || "")}</p>
        <details>
          <summary class="btn" style="display:inline-flex;">Open post</summary>
          <p class="muted" style="margin-top:10px;">${safeText(n.content)}</p>
        </details>
      </div>
    `).join("") || `<div class="notice"><strong>No news posts</strong><div class="muted">Admin can publish news from the dashboard.</div></div>`;
  }

  function renderEvents(data){
    const table = $("#eventsTableBody");
    const list = $("#eventsList");
    if(!table && !list) return;

    const items = [...(data.events || [])].sort((a,b)=> (a.dateISO||"").localeCompare(b.dateISO||""));

    const rows = items.map(e=>`
      <tr>
        <td>${isoToNice(e.dateISO)}<div class="small">${safeText(e.time || "")}</div></td>
        <td><strong>${safeText(e.title)}</strong><div class="small">${safeText(e.description)}</div></td>
        <td>${safeText(e.location)}</td>
      </tr>
    `).join("");

    if(table) table.innerHTML = rows;
    if(list){
      list.innerHTML = items.map(e=>`
        <div class="item">
          <div>
            <strong>${safeText(e.title)}</strong>
            <div class="meta">${safeText(e.location)} • ${safeText(e.time)}</div>
            <div class="meta">${safeText(e.description)}</div>
          </div>
          <div class="meta">${isoToNice(e.dateISO)}</div>
        </div>
      `).join("") || `<div class="notice"><strong>No events</strong><div class="muted">Admin can add events from dashboard.</div></div>`;
    }
  }

  function renderTenants(data){
    const list = $("#tenantsList");
    if(!list) return;

    const items = data.tenants || [];
    list.innerHTML = items.map(t=>`
      <div class="item">
        <div>
          <strong>${safeText(t.name)}</strong>
          <div class="meta">${safeText(t.summary)}</div>
          <div class="meta">
            <span class="pill">${safeText(t.type)}</span>
            <span class="pill">${safeText(t.hours)}</span>
          </div>
          <div class="meta">Contact: ${safeText(t.contact)}</div>
        </div>
      </div>
    `).join("") || `<div class="notice"><strong>No partners listed</strong><div class="muted">Admin can manage tenants in dashboard.</div></div>`;
  }

  // ---------- Page Boot ----------
  document.addEventListener("DOMContentLoaded", ()=>{
    seedIfNeeded();
    initNav();

    const data = getData() || { announcements:[], news:[], events:[], tenants:[], products:[], healthTips:[] };

    // page-specific hooks
    renderHome(data);
    renderProducts(data);
    renderProductDetail(data);
    renderHealth(data);
    renderNews(data);
    renderEvents(data);
    renderTenants(data);

    // gentle status for first run
    if(!sessionStorage.getItem("ZP_FIRST_RUN")){
      sessionStorage.setItem("ZP_FIRST_RUN", "1");
      toast("Loaded", "Starter content is ready. Admin can modify via Login.");
    }

    // Protect admin page on public JS (extra layer)
    const file = (location.pathname.split("/").pop() || "index.html");
    if(file === "admin.html"){
      const auth = localStorage.getItem(AUTH_KEY);
      if(auth !== "1"){
        location.replace("login.html");
      }
    }
  });

  // Export tiny helpers for admin.js to reuse (optional)
  window.ZP = {
    STORAGE_KEY,
    AUTH_KEY,
    getData,
    setData,
    toast,
    confirmDialog,
    isoToNice,
    safeText
  };
})();