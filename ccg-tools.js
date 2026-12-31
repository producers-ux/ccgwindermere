/* Shared CCG tools: compare list (saved in the visitor's browser), compare tray,
   parcel artwork, money formatting and lead forms. */
(function(){
  const KEY = "ccg-compare-v1";
  const LEAD_EMAIL = "kate.ccgteam@gmail.com";
  /* Leads go to the private "CCG Leads" Google Sheet (Apps Script web app), which also emails Kate.
     Paste the web app URL here. While it's empty, forms fall back to FormSubmit. */
  const LEAD_ENDPOINT = "";
  /* Web3Forms access key (free, emailed to kate.ccgteam@gmail.com from web3forms.com). Used before FormSubmit. */
  const WEB3FORMS_KEY = "1f7a2244-aca9-49b0-b4b2-9b4d1bd21c87";
  /* Klaviyo: signups from these forms are added to the matching list (public site key, safe to publish).
     Only forms listed here subscribe people to email; other lead forms just notify Kate. */
  const KLAVIYO_COMPANY_ID = "UTbZ3B";
  const KLAVIYO_LISTS = { "2027 Outlook reservation": "RfyBsE" };
  async function toKlaviyo(email, source){
    const KLAVIYO_LIST_ID = KLAVIYO_LISTS[source];
    if(!KLAVIYO_COMPANY_ID || !KLAVIYO_LIST_ID || !email) return;
    try{ await fetch("https://a.klaviyo.com/client/subscriptions/?company_id=" + KLAVIYO_COMPANY_ID, {method:"POST", headers:{"Content-Type":"application/json", revision:"2024-10-15"},
      body: JSON.stringify({data:{type:"subscription", attributes:{custom_source:source, profile:{data:{type:"profile", attributes:{email}}}}, relationships:{list:{data:{type:"list", id:KLAVIYO_LIST_ID}}}}})}); }catch(e){}
  }

  const store = {
    get(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {ids:[],custom:[]}; }catch(e){ return {ids:[],custom:[]}; } },
    set(v){ try{ localStorage.setItem(KEY, JSON.stringify(v)); }catch(e){} render(); },
    has(id){ return this.get().ids.includes(id); },
    toggle(id){ const v=this.get(); const i=v.ids.indexOf(id); if(i>=0) v.ids.splice(i,1); else v.ids.push(id); this.set(v); return i<0; },
    count(){ const v=this.get(); return v.ids.length + v.custom.length; }
  };

  const listings = () => window.CCG_LISTINGS || [];
  const byId = id => listings().find(l => l.id === id);

  function money(n){
    if(n === null || n === undefined || n === "" || isNaN(n)) return null;
    n = Number(n);
    if(n >= 1e6) return "$" + (n/1e6).toFixed(n % 1e6 === 0 ? 0 : 2).replace(/\.?0+$/,"") + "M";
    return "$" + Math.round(n).toLocaleString("en-US");
  }
  const tbd = v => (v === null || v === undefined || v === "" || v === "TBD") ? "To be confirmed" : v;

  function parcelSVG(seed){
    return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><pattern id="g${seed}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#D9D4CA" stroke-width="1"/></pattern></defs>
      <rect width="800" height="600" fill="#EDEAE4"/><rect width="800" height="600" fill="url(#g${seed})"/>
      <g fill="none" stroke="#CFC8BB" stroke-width="1.4">
        <path d="M-20 470 C120 420 230 455 330 520 S520 640 820 560"/><path d="M-20 510 C110 470 230 500 320 560 S520 680 820 610"/>
        <path d="M-20 90 C150 40 300 80 430 40 S700 -10 820 30"/><path d="M-20 130 C150 85 300 120 430 85 S700 40 820 75"/>
      </g>
      <path d="M0 540 L800 470" stroke="#121212" stroke-width="6"/>
      <path d="M0 540 L800 470" stroke="#fff" stroke-width="1.5" stroke-dasharray="10 10"/>
      <polygon points="250,170 560,150 590,420 230,440" fill="rgba(138,108,118,.14)" stroke="#8A6C76" stroke-width="3"/>
      <text x="410" y="300" text-anchor="middle" style="font:600 26px Inter Tight,Arial;fill:#121212;letter-spacing:2px">SUBJECT PARCEL</text>
      <text x="410" y="332" text-anchor="middle" style="font:500 13px Inter,Arial;fill:#55524D;letter-spacing:3px">ILLUSTRATIVE · NOT TO SCALE</text>
    </svg>`;
  }

  /* compare tray on every page that includes this script */
  function render(){
    let tray = document.querySelector(".tray");
    if(!tray){
      tray = document.createElement("div");
      tray.className = "tray";
      tray.innerHTML = `<div class="wrap"><span class="count"></span><span class="names"></span><a class="btn" href="compare.html">Compare side by side</a></div>`;
      document.body.appendChild(tray);
    }
    const v = store.get();
    const names = v.ids.map(id => (byId(id)||{}).title).filter(Boolean).concat(v.custom.map(c => c.name));
    const n = names.length;
    tray.querySelector(".count").textContent = n + (n === 1 ? " property saved" : " properties saved");
    tray.querySelector(".names").textContent = names.join("  ·  ");
    tray.classList.toggle("show", n > 0 && !document.body.dataset.noTray);
    document.querySelectorAll("[data-compare]").forEach(b => {
      const on = store.has(b.dataset.compare);
      b.classList.toggle("added", on);
      b.textContent = on ? "Saved to compare" : "Add to compare";
    });
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-compare]");
    if(b){ e.preventDefault(); store.toggle(b.dataset.compare); }
  });

  /* lead forms: email to Kate through FormSubmit; falls back to a prefilled email */
  document.addEventListener("submit", async e => {
    const form = e.target.closest(".js-lead");
    if(!form) return;
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    const data = Object.fromEntries(new FormData(form).entries());
    if(form.dataset.extra && window[form.dataset.extra]) Object.assign(data, window[form.dataset.extra]());
    data._subject = "New CCG lead: " + form.dataset.source + (data.request ? " (" + data.request + ")" : "");
    data.source = form.dataset.source; data.page = location.pathname; data._template = "table"; data._captcha = "false";
    const label = btn.textContent; btn.disabled = true; btn.textContent = "Sending";
    let sent = false, why = "";
    /* never hang: give FormSubmit 12 seconds, and read its answer, since it returns 200 even when it refuses */
    try{
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 12000);
      const r = WEB3FORMS_KEY
        ? await fetch("https://api.web3forms.com/submit", {method:"POST", headers:{"Content-Type":"application/json", Accept:"application/json"},
            body: JSON.stringify(Object.assign({access_key: WEB3FORMS_KEY, subject: data._subject, from_name: "844ccgteam.com", replyto: data.email || ""},
              Object.fromEntries(Object.entries(data).filter(([k]) => !k.startsWith("_"))))), signal: ctl.signal})
        : LEAD_ENDPOINT
        ? await fetch(LEAD_ENDPOINT, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body: JSON.stringify(data), signal: ctl.signal, redirect:"follow"})
        : await fetch("https://formsubmit.co/ajax/" + LEAD_EMAIL, {method:"POST", headers:{"Content-Type":"application/json", Accept:"application/json"}, body: JSON.stringify(data), signal: ctl.signal});
      clearTimeout(t);
      const j = await r.json().catch(() => ({}));
      sent = r.ok && String(j.success) === "true";
      why = j.message || "";
    }catch(err){ why = "timeout"; }
    toKlaviyo(data.email, form.dataset.source);
    const ok = form.querySelector(".ok") || form.nextElementSibling;
    if(sent){ form.querySelectorAll("input,select,textarea,button").forEach(el => el.disabled = true); if(ok) ok.style.display = "block"; btn.textContent = "Sent"; }
    else{
      if(why) console.warn("CCG lead form:", why);
      const body = Object.entries(data).filter(([k]) => !k.startsWith("_")).map(([k,v]) => k + ": " + v).join("\n");
      const mail = "mailto:" + LEAD_EMAIL + "?subject=" + encodeURIComponent(data._subject) + "&body=" + encodeURIComponent(body);
      btn.disabled = false; btn.textContent = label;
      let note = form.parentNode.querySelector(".lead-fail");
      if(!note){ note = document.createElement("div"); note.className = "lead-fail"; form.insertAdjacentElement("afterend", note); }
      note.innerHTML = 'That didn\'t go through. <a href="' + mail + '">Email Kate directly</a> or call <a href="tel:+18442248326">1-844-CCG-TEAM</a>.';
      note.style.cssText = "display:block;margin-top:12px;font-size:.9rem";
    }
  });

  window.CCG = { store, byId, listings, money, tbd, parcelSVG, render };
  document.addEventListener("DOMContentLoaded", render);
})();
