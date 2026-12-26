const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5545999870082";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Tole Fitness e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// horário de Toledo
const S=[[5,10.5],[14,22]],H={0:[],1:S,2:S,3:S,4:S,5:S,6:[[8,11],[14,17]]},ND=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],F=x=>`${Math.floor(x)}h${x%1?"30":""}`;
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,o=H[d].find(([a,b])=>t>=a&&t<b),pr=H[d].find(([a])=>t<a);
let s;if(o)s=`até as ${F(o[1])} de hoje`;else if(pr)s=`abre hoje às ${F(pr[0])}`;else{let k=1;while(!H[(d+k)%7].length)k++;s=`abre ${k==1?"amanhã":ND[(d+k)%7]} às ${F(H[(d+k)%7][0][0])}`}
$("[data-est]").textContent=o?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(o?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",!!o));
$$(".dias li").forEach(l=>{const e=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",e);let j=$(".ja",l);if(e&&o){if(!j){$(".tri",l).insertAdjacentHTML("beforeend",'<svg class="ja" viewBox="305 232 90 92"><use href="#cor"/></svg>');j=$(".ja",l)}j.style.left=Math.max(2,Math.min(97,(t-5)/17*100))+"%"}else j?.remove()})};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(e=>io.observe(e));
