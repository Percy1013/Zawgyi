/* Admin panel logic:
   - Login is simulated (localStorage flag)
   - CRUD for Announcements, News, Tenants, Events
   - Confirmation dialogs + success toasts for system status
*/

(function(){
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

  function uid(prefix){
    return prefix + Math.random().toString(16).slice(2,8) + Date.now().toString(16).slice(-4);
  }

  function requireZP(){
    if(!window.ZP){
      alert("Missing app.js (ZP helpers). Ensure app.js loads before admin.js.");
      throw new Error("ZP missing");
    }
  }

  // ---------- Login page ----------
  function initLogin(){
    const form = $("#loginForm");
    if(!form) return;

    // Demo credentials (usable for coursework):
    // username: admin
    // password: admin123
    form.addEventListener("submit", (e)=>{
      e.preventDefault();
      const u = $("#username").value.trim();
      const p = $("#password").value;

      // error prevention + clear message
      if(!u || !p){
        window.ZP.toast("Missing fields", "Please enter username and password.", "warn");
        return;
      }

      if(u === "admin" && p === "admin123"){
        localStorage.setItem(window.ZP.AUTH_KEY, "1");
        window.ZP.toast("Login success", "Redirecting to dashboard…");
        setTimeout(()=> location.href="admin.html", 500);
      }else{
        window.ZP.toast("Login failed", "Incorrect username or password.", "error");
      }
    });

    $("#demoHint")?.addEventListener("click", ()=>{
      $("#username").value = "admin";
      $("#password").value = "admin123";
      window.ZP.toast("Filled demo credentials", "Now press Login.");
    });
  }

  // ---------- Admin dashboard ----------
  function initAdmin(){
    const root = $("#adminRoot");
    if(!root) return;

    // auth guard (heuristic: error prevention)
    const auth = localStorage.getItem(window.ZP.AUTH_KEY);
    if(auth !== "1"){
      location.replace("login.html");
      return;
    }

    const logoutBtn = $("#logoutBtn");
    logoutBtn?.addEventListener("click", ()=>{
      localStorage.removeItem(window.ZP.AUTH_KEY);
      window.ZP.toast("Logged out", "Returning to login…");
      setTimeout(()=> location.href="login.html", 400);
    });

    const tabs = $$(".tab");
    const panels = $$(".admin-panel");

    function setTab(id){
      tabs.forEach(t=>{
        t.setAttribute("aria-selected", t.dataset.tab === id ? "true" : "false");
      });
      panels.forEach(p=>{
        p.style.display = (p.dataset.panel === id) ? "block" : "none";
      });
      // announce system status
      window.ZP.toast("Switched section", `Now managing: ${id}`);
    }

    tabs.forEach(t=>{
      t.addEventListener("click", ()=> setTab(t.dataset.tab));
    });

    // default tab
    setTab("announcements");

    // load + render all managers
    const data = window.ZP.getData();
    renderAll(data);

    // Wire forms
    wireAnnouncements();
    wireNews();
    wireEvents();
    wireTenants();

    $("#resetSeedBtn")?.addEventListener("click", ()=>{
      if(window.ZP.confirmDialog("Reset all content to starter dataset? This will overwrite admin changes.")){
        localStorage.setItem(window.ZP.STORAGE_KEY, JSON.stringify(window.ZP_SEED));
        window.ZP.toast("Reset complete", "Starter dataset restored.");
        renderAll(window.ZP.getData());
      }
    });

    function saveAndRefresh(data, message="Saved successfully"){
      window.ZP.setData(data);
      window.ZP.toast("Success", message);
      renderAll(data);
    }

    // ---------- Render tables ----------
    function renderAll(data){
      renderAnnouncementsTable(data);
      renderNewsTable(data);
      renderEventsTable(data);
      renderTenantsTable(data);
      $("#lastUpdated").textContent = new Date().toLocaleString();
    }

    function renderAnnouncementsTable(data){
      const body = $("#annTableBody");
      const anns = [...(data.announcements||[])].sort((a,b)=> (b.dateISO||"").localeCompare(a.dateISO||""));
      body.innerHTML = anns.map(a=>`
        <tr>
          <td>${window.ZP.isoToNice(a.dateISO)}</td>
          <td><strong>${window.ZP.safeText(a.title)}</strong><div class="small">${window.ZP.safeText(a.message)}</div></td>
          <td>
            <div class="btn-row">
              <button class="btn" data-act="editAnn" data-id="${a.id}">Edit</button>
              <button class="btn danger" data-act="delAnn" data-id="${a.id}">Delete</button>
            </div>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="3" class="small">No announcements yet.</td></tr>`;

      body.onclick = (e)=>{
        const btn = e.target.closest("button");
        if(!btn) return;
        const act = btn.dataset.act;
        const id = btn.dataset.id;

        const d = window.ZP.getData();
        if(act === "delAnn"){
          const item = d.announcements.find(x=>x.id===id);
          if(window.ZP.confirmDialog(`Delete announcement: "${item?.title}"?`)){
            d.announcements = d.announcements.filter(x=>x.id!==id);
            saveAndRefresh(d, "Announcement deleted");
          }
        }
        if(act === "editAnn"){
          const item = d.announcements.find(x=>x.id===id);
          $("#annId").value = item.id;
          $("#annTitle").value = item.title;
          $("#annMessage").value = item.message;
          $("#annDate").value = item.dateISO;
          window.ZP.toast("Edit mode", "Update fields then click Save.");
        }
      };
    }

    function renderNewsTable(data){
      const body = $("#newsTableBody");
      const items = [...(data.news||[])].sort((a,b)=> (b.dateISO||"").localeCompare(a.dateISO||""));
      body.innerHTML = items.map(n=>`
        <tr>
          <td>${window.ZP.isoToNice(n.dateISO)}</td>
          <td><strong>${window.ZP.safeText(n.title)}</strong><div class="small">${window.ZP.safeText(n.excerpt||"")}</div></td>
          <td>
            <div class="btn-row">
              <button class="btn" data-act="editNews" data-id="${n.id}">Edit</button>
              <button class="btn danger" data-act="delNews" data-id="${n.id}">Delete</button>
            </div>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="3" class="small">No news posts.</td></tr>`;

      body.onclick = (e)=>{
        const btn = e.target.closest("button");
        if(!btn) return;
        const act = btn.dataset.act;
        const id = btn.dataset.id;
        const d = window.ZP.getData();

        if(act === "delNews"){
          const item = d.news.find(x=>x.id===id);
          if(window.ZP.confirmDialog(`Delete news: "${item?.title}"?`)){
            d.news = d.news.filter(x=>x.id!==id);
            saveAndRefresh(d, "News deleted");
          }
        }
        if(act === "editNews"){
          const item = d.news.find(x=>x.id===id);
          $("#newsId").value = item.id;
          $("#newsTitle").value = item.title;
          $("#newsExcerpt").value = item.excerpt;
          $("#newsContent").value = item.content;
          $("#newsDate").value = item.dateISO;
          window.ZP.toast("Edit mode", "Update fields then click Save.");
        }
      };
    }

    function renderEventsTable(data){
      const body = $("#eventsTableBody");
      const items = [...(data.events||[])].sort((a,b)=> (a.dateISO||"").localeCompare(b.dateISO||""));
      body.innerHTML = items.map(ev=>`
        <tr>
          <td>${window.ZP.isoToNice(ev.dateISO)}<div class="small">${window.ZP.safeText(ev.time||"")}</div></td>
          <td><strong>${window.ZP.safeText(ev.title)}</strong><div class="small">${window.ZP.safeText(ev.description||"")}</div></td>
          <td>${window.ZP.safeText(ev.location||"")}</td>
          <td>
            <div class="btn-row">
              <button class="btn" data-act="editEv" data-id="${ev.id}">Edit</button>
              <button class="btn danger" data-act="delEv" data-id="${ev.id}">Delete</button>
            </div>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="4" class="small">No events.</td></tr>`;

      body.onclick = (e)=>{
        const btn = e.target.closest("button");
        if(!btn) return;
        const act = btn.dataset.act;
        const id = btn.dataset.id;
        const d = window.ZP.getData();

        if(act === "delEv"){
          const item = d.events.find(x=>x.id===id);
          if(window.ZP.confirmDialog(`Delete event: "${item?.title}"?`)){
            d.events = d.events.filter(x=>x.id!==id);
            saveAndRefresh(d, "Event deleted");
          }
        }
        if(act === "editEv"){
          const item = d.events.find(x=>x.id===id);
          $("#evId").value = item.id;
          $("#evTitle").value = item.title;
          $("#evLocation").value = item.location;
          $("#evDate").value = item.dateISO;
          $("#evTime").value = item.time;
          $("#evDesc").value = item.description;
          window.ZP.toast("Edit mode", "Update fields then click Save.");
        }
      };
    }

    function renderTenantsTable(data){
      const body = $("#tenantsTableBody");
      const items = data.tenants || [];
      body.innerHTML = items.map(t=>`
        <tr>
          <td><strong>${window.ZP.safeText(t.name)}</strong><div class="small">${window.ZP.safeText(t.type)}</div></td>
          <td><div class="small">${window.ZP.safeText(t.summary||"")}</div></td>
          <td><div class="small">${window.ZP.safeText(t.contact||"")}</div><div class="small">${window.ZP.safeText(t.hours||"")}</div></td>
          <td>
            <div class="btn-row">
              <button class="btn" data-act="editTen" data-id="${t.id}">Edit</button>
              <button class="btn danger" data-act="delTen" data-id="${t.id}">Delete</button>
            </div>
          </td>
        </tr>
      `).join("") || `<tr><td colspan="4" class="small">No tenants.</td></tr>`;

      body.onclick = (e)=>{
        const btn = e.target.closest("button");
        if(!btn) return;
        const act = btn.dataset.act;
        const id = btn.dataset.id;
        const d = window.ZP.getData();

        if(act === "delTen"){
          const item = d.tenants.find(x=>x.id===id);
          if(window.ZP.confirmDialog(`Delete tenant: "${item?.name}"?`)){
            d.tenants = d.tenants.filter(x=>x.id!==id);
            saveAndRefresh(d, "Tenant deleted");
          }
        }
        if(act === "editTen"){
          const item = d.tenants.find(x=>x.id===id);
          $("#tenId").value = item.id;
          $("#tenName").value = item.name;
          $("#tenType").value = item.type;
          $("#tenSummary").value = item.summary;
          $("#tenContact").value = item.contact;
          $("#tenHours").value = item.hours;
          window.ZP.toast("Edit mode", "Update fields then click Save.");
        }
      };
    }

    // ---------- Forms ----------
    function wireAnnouncements(){
      const form = $("#annForm");
      if(!form) return;

      $("#annClear")?.addEventListener("click", ()=>{
        form.reset();
        $("#annId").value = "";
        window.ZP.toast("Cleared", "Announcement form cleared.");
      });

      form.addEventListener("submit", (e)=>{
        e.preventDefault();
        const d = window.ZP.getData();

        const id = $("#annId").value.trim();
        const title = $("#annTitle").value.trim();
        const message = $("#annMessage").value.trim();
        const dateISO = $("#annDate").value;

        if(!title || !message || !dateISO){
          window.ZP.toast("Missing fields", "Title, message, and date are required.", "warn");
          return;
        }

        if(id){
          const item = d.announcements.find(x=>x.id===id);
          item.title = title; item.message = message; item.dateISO = dateISO;
          saveAndRefresh(d, "Announcement updated");
        }else{
          d.announcements.unshift({ id: uid("a_"), title, message, dateISO });
          saveAndRefresh(d, "Announcement added");
        }

        form.reset();
        $("#annId").value = "";
      });
    }

    function wireNews(){
      const form = $("#newsForm");
      if(!form) return;

      $("#newsClear")?.addEventListener("click", ()=>{
        form.reset();
        $("#newsId").value = "";
        window.ZP.toast("Cleared", "News form cleared.");
      });

      form.addEventListener("submit", (e)=>{
        e.preventDefault();
        const d = window.ZP.getData();

        const id = $("#newsId").value.trim();
        const title = $("#newsTitle").value.trim();
        const excerpt = $("#newsExcerpt").value.trim();
        const content = $("#newsContent").value.trim();
        const dateISO = $("#newsDate").value;

        if(!title || !excerpt || !content || !dateISO){
          window.ZP.toast("Missing fields", "All fields are required for news posts.", "warn");
          return;
        }

        if(id){
          const item = d.news.find(x=>x.id===id);
          item.title = title; item.excerpt = excerpt; item.content = content; item.dateISO = dateISO;
          saveAndRefresh(d, "News updated");
        }else{
          d.news.unshift({ id: uid("n_"), title, excerpt, content, dateISO });
          saveAndRefresh(d, "News added");
        }

        form.reset();
        $("#newsId").value = "";
      });
    }

    function wireEvents(){
      const form = $("#evForm");
      if(!form) return;

      $("#evClear")?.addEventListener("click", ()=>{
        form.reset();
        $("#evId").value = "";
        window.ZP.toast("Cleared", "Event form cleared.");
      });

      form.addEventListener("submit", (e)=>{
        e.preventDefault();
        const d = window.ZP.getData();

        const id = $("#evId").value.trim();
        const title = $("#evTitle").value.trim();
        const location_ = $("#evLocation").value.trim();
        const dateISO = $("#evDate").value;
        const time = $("#evTime").value.trim();
        const description = $("#evDesc").value.trim();

        if(!title || !location_ || !dateISO || !time || !description){
          window.ZP.toast("Missing fields", "All event fields are required.", "warn");
          return;
        }

        if(id){
          const item = d.events.find(x=>x.id===id);
          item.title = title; item.location = location_; item.dateISO = dateISO; item.time = time; item.description = description;
          saveAndRefresh(d, "Event updated");
        }else{
          d.events.push({ id: uid("e_"), title, location: location_, dateISO, time, description });
          saveAndRefresh(d, "Event added");
        }

        form.reset();
        $("#evId").value = "";
      });
    }

    function wireTenants(){
      const form = $("#tenForm");
      if(!form) return;

      $("#tenClear")?.addEventListener("click", ()=>{
        form.reset();
        $("#tenId").value = "";
        window.ZP.toast("Cleared", "Tenant form cleared.");
      });

      form.addEventListener("submit", (e)=>{
        e.preventDefault();
        const d = window.ZP.getData();

        const id = $("#tenId").value.trim();
        const name = $("#tenName").value.trim();
        const type = $("#tenType").value.trim();
        const summary = $("#tenSummary").value.trim();
        const contact = $("#tenContact").value.trim();
        const hours = $("#tenHours").value.trim();

        if(!name || !type || !summary || !contact || !hours){
          window.ZP.toast("Missing fields", "All tenant fields are required.", "warn");
          return;
        }

        if(id){
          const item = d.tenants.find(x=>x.id===id);
          item.name = name; item.type = type; item.summary = summary; item.contact = contact; item.hours = hours;
          saveAndRefresh(d, "Tenant updated");
        }else{
          d.tenants.push({ id: uid("t_"), name, type, summary, contact, hours });
          saveAndRefresh(d, "Tenant added");
        }

        form.reset();
        $("#tenId").value = "";
      });
    }
  }

  // Boot
  document.addEventListener("DOMContentLoaded", ()=>{
    requireZP();
    initLogin();
    initAdmin();
  });
})();