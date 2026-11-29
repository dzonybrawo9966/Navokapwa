const demoAccounts=[
 {bank:"Vivid Money",label:"Rachunek główny",iban:"•••• 4821",balance:"—",symbol:"V"},
 {bank:"Sparkasse",label:"Rachunek bieżący",iban:"•••• 1904",balance:"—",symbol:"S"}
];
const demoActivity=[
 {name:"Przykładowa operacja",detail:"Dane demonstracyjne · nie z banku",amount:"—",symbol:"·"}
];
const $=s=>document.querySelector(s);
function accountMarkup(a){return `<div class="account-row"><div class="bank-icon">${a.symbol}</div><div class="row-main"><b>${a.bank}</b><p>${a.label} · ${a.iban}</p></div><div class="row-amount">${a.balance}</div></div>`}
function activityMarkup(a){return `<div class="activity-row"><div class="activity-symbol">${a.symbol}</div><div class="row-main"><b>${a.name}</b><p>${a.detail}</p></div><div class="row-amount">${a.amount}</div></div>`}
$("#accountPreview").innerHTML=demoAccounts.map(accountMarkup).join("");
$("#allAccounts").innerHTML=demoAccounts.map(accountMarkup).join("");
$("#activityPreview").innerHTML=demoActivity.map(activityMarkup).join("");
$("#allActivity").innerHTML=demoActivity.map(activityMarkup).join("");
$("#accountCount").textContent="0";
$("#totalBalance").textContent="Niedostępne";
function showToast(msg){const t=$("#toast");t.textContent=msg;t.style.display="block";clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.display="none",3500)}
function navigate(page){
 const pages=["overview","accounts","activity","payments","cards","settings"];
 pages.forEach(p=>{const el=$("#"+p+"Page");if(el)el.classList.toggle("hidden",p!==page)});
 document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.classList.contains("nav-item")&&b.dataset.page===page));
 window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
$("#connectBank").addEventListener("click",()=>showToast("Połączenie wymaga aktywnego endpointu Navoka i autoryzacji OAuth 2.1 PKCE. Nie rozpoczęto logowania ani nie wysłano danych."));
$("#profileButton").addEventListener("click",()=>navigate("settings"));
$("#transferForm").addEventListener("submit",e=>{e.preventDefault();showToast("Przelewy są wyłączone w wersji demonstracyjnej.")});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
