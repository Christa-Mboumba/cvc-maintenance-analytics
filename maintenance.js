"use strict";
(() => {
 const root=document.createElement("section");root.className="panel";root.style.marginTop="18px";document.querySelector("#app").after(root);
 const make=(tag,parent,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;parent.append(e);return e};
 const fmt=(n,d=0)=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:d}).format(n);
 const rows=window.PORTFOLIO.rows;
 make("h2",root,"Analyse technique et priorisation des interventions");
 make("p",root,"Les indicateurs sont agrégés à partir des données site/mois. Les heures d’arrêt par intervention ne sont pas un MTTR : le nombre de pannes et les durées de réparation ne sont pas disponibles.");
 const filters=make("div",root);filters.className="filters";
 const filter=(label,key)=>{const l=make("label",filters,label),s=make("select",l),a=make("option",s,"Tous");a.value="";[...new Set(rows.map(r=>r[key]))].sort().forEach(x=>{const o=make("option",s,x);o.value=x});return s};
 const site=filter("Site","site"),period=filter("Mois","periode"),equip=filter("Famille","action");
 const order=make("select",make("label",filters,"Trier les sites par"));
 [["heures_arret","Heures d’arrêt"],["interventions","Interventions"],["opex_eur","OPEX"],["co2_t","Émissions"]].forEach(([v,t])=>{const o=make("option",order,t);o.value=v});
 const cards=make("div",root);cards.className="kpis";const chart=make("div",root);const wrap=make("div",root);wrap.className="tablewrap";wrap.style.overflowX="auto";const table=make("table",wrap),head=make("tr",make("thead",table));["Site","Arrêt (h)","Interventions","h / intervention","Charges hors énergie (€)","OPEX (€)","CO₂e (t)"].forEach(x=>make("th",head,x));const body=make("tbody",table);
 const sum=(r,k)=>r.reduce((a,x)=>a+x[k],0), filtered=()=>rows.filter(r=>(!site.value||r.site===site.value)&&(!period.value||r.periode===period.value)&&(!equip.value||r.action===equip.value));
 function grouped(r,key){const g=new Map();r.forEach(x=>{if(!g.has(x[key]))g.set(x[key],[]);g.get(x[key]).push(x)});return [...g]}
 function render(){const r=filtered(),h=sum(r,"heures_arret"),i=sum(r,"interventions");cards.replaceChildren();for(const [k,v] of [["Heures d’arrêt",fmt(h)+" h"],["Interventions",fmt(i)],["Arrêt / intervention",i>0?fmt(h/i,2)+" h":"—"],["Charges hors énergie",fmt(sum(r,"opex_hors_energie_eur"))+" €"]]){const card=make("div",cards);card.className="card";make("small",card,k);make("strong",card,v)}
 chart.replaceChildren();make("h3",chart,"Arrêts par mois");const months=grouped(r,"periode").sort((a,b)=>a[0].localeCompare(b[0])),max=Math.max(1,...months.map(([k,a])=>sum(a,"heures_arret")));for(const [k,a] of months){const row=make("div",chart);row.className="bar";make("span",row,k);const track=make("div",row);track.className="track";const fill=make("div",track);fill.className="fill";fill.style.width=sum(a,"heures_arret")/max*100+"%";make("span",row,fmt(sum(a,"heures_arret"))+" h")}
 body.replaceChildren();for(const [k,a] of grouped(r,"site").sort((a,b)=>sum(b[1],order.value)-sum(a[1],order.value))){const tr=make("tr",body),h=sum(a,"heures_arret"),i=sum(a,"interventions");[k,fmt(h),fmt(i),i>0?fmt(h/i,2):"—",fmt(sum(a,"opex_hors_energie_eur")),fmt(sum(a,"opex_eur")),fmt(sum(a,"co2_t"),2)].forEach(x=>make("td",tr,x))}
 }
 [site,period,equip,order].forEach(e=>e.onchange=render);
 const ex=make("button",root,"Exporter les indicateurs techniques CSV");ex.onclick=()=>{const fields=["site","heures_arret","interventions","heures_arret_par_intervention","opex_hors_energie_eur","opex_eur","co2_t"];const lines=grouped(filtered(),"site").map(([k,a])=>[k,sum(a,"heures_arret"),sum(a,"interventions"),sum(a,"interventions")?sum(a,"heures_arret")/sum(a,"interventions"):"",sum(a,"opex_hors_energie_eur"),sum(a,"opex_eur"),sum(a,"co2_t")].join(","));const u=URL.createObjectURL(new Blob([fields.join(",")+"\n"+lines.join("\n")],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="maintenance-indicateurs.csv";a.click();URL.revokeObjectURL(u)};
 render();
})();