(function(){
var API='https://dywhikydfvpnxytawoty.supabase.co/functions/v1/rdv';
var FR=document.documentElement.lang!=='en',L=FR?'fr-FR':'en-GB';
var root=document.getElementById('rdv-app');if(!root)return;
var T=FR?{
 who:'Hamza Ben Azouz',role:'Chef de projets cybersécurité et infrastructures',title:'Échange de 30 minutes',
 dur:'30 minutes',visio:'Visioconférence',intro:'Cadrons votre besoin : mission, périmètre, calendrier. Choisissez un créneau.',
 pick:'Choisissez une date',tzn:'Fuseau horaire',parisAt:'heure de Paris',loading:'Chargement des disponibilités…',
 none:'Aucun créneau disponible pour le moment. Écrivez-moi par e-mail.',pickDay:'Sélectionnez un jour pour voir les horaires.',
 prev:'Mois précédent',next:'Mois suivant',back:'Retour',name:'Nom et prénom',email:'Adresse e-mail',company:'Société (facultatif)',
 msg:'Votre besoin (facultatif)',msgph:'Contexte, périmètre, échéance…',consent:"J'accepte que mes données soient utilisées pour organiser ce rendez-vous et me répondre. Elles ne sont ni revendues ni conservées au-delà de cet échange.",
 confirm:'Confirmer le rendez-vous',sending:'Envoi…',done:'Rendez-vous confirmé',doneSub:'Un e-mail de confirmation avec le lien de visioconférence vous est envoyé.',
 doneSub2:'Votre créneau est réservé. Vous recevrez le lien de visioconférence par e-mail.',addcal:'Ajouter à mon agenda',cancel:'Annuler ce rendez-vous',
 cancelq:'Annuler ce rendez-vous ?',cancelok:'Confirmer l\'annulation',canceled:'Rendez-vous annulé',canceledSub:'Le créneau est de nouveau disponible. Vous pouvez en réserver un autre.',
 again:'Réserver un autre créneau',err:'Une erreur est survenue. Réessayez ou écrivez-moi par e-mail.',gone:'Ce rendez-vous est introuvable, déjà annulé ou passé.',
 wd:['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'],slot:'créneaux disponibles',plat:'Plateforme de visioconférence',platerr:'Choisissez une plateforme.',cal:'Calendrier de réservation'
}:{
 who:'Hamza Ben Azouz',role:'Cybersecurity and infrastructure project manager',title:'30 minute call',
 dur:'30 minutes',visio:'Video call',intro:'Let us scope your need: assignment, perimeter, timeline. Pick a time slot.',
 pick:'Select a date',tzn:'Time zone',parisAt:'Paris time',loading:'Loading availability…',
 none:'No slot available right now. Please email me.',pickDay:'Select a day to see available times.',
 prev:'Previous month',next:'Next month',back:'Back',name:'Full name',email:'Email address',company:'Company (optional)',
 msg:'Your need (optional)',msgph:'Context, scope, deadline…',consent:'I agree that my data is used to organise this appointment and reply to me. It is not resold nor kept beyond this exchange.',
 confirm:'Confirm appointment',sending:'Sending…',done:'Appointment confirmed',doneSub:'A confirmation email with the video link is on its way.',
 doneSub2:'Your slot is booked. You will receive the video link by email.',addcal:'Add to my calendar',cancel:'Cancel this appointment',
 cancelq:'Cancel this appointment?',cancelok:'Confirm cancellation',canceled:'Appointment cancelled',canceledSub:'The slot is available again. You can book another one.',
 again:'Book another slot',err:'Something went wrong. Try again or email me.',gone:'This appointment cannot be found, is already cancelled or has passed.',
 wd:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],slot:'slots available',plat:'Video call platform',platerr:'Please choose a platform.',cal:'Booking calendar'
};
var vtz='Europe/Paris';try{vtz=Intl.DateTimeFormat().resolvedOptions().timeZone||vtz}catch(e){}
var S={platform:'teams',byDay:{},days:[],month:null,day:null,meta:{slot_minutes:30,tz:'Europe/Paris'},slot:null,token:null,res:null};
var fKey=new Intl.DateTimeFormat('en-CA',{timeZone:vtz,year:'numeric',month:'2-digit',day:'2-digit'});
var fTime=new Intl.DateTimeFormat(L,{timeZone:vtz,hour:'2-digit',minute:'2-digit'});
var fLong=new Intl.DateTimeFormat(L,{timeZone:vtz,weekday:'long',day:'numeric',month:'long',year:'numeric'});
var fParis=new Intl.DateTimeFormat(L,{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit'});
var fMonth=new Intl.DateTimeFormat(L,{month:'long',year:'numeric'});
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function key(d){return fKey.format(d)}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function info(extra){
 return '<aside class="rdv-info"><div class="rdv-who"><img src="'+(root.dataset.avatar||'')+'" alt="" width="48" height="48"><div><b>'+T.who+'</b><span>'+T.role+'</span></div></div>'+
 '<h3>'+T.title+'</h3><ul class="rdv-facts"><li><i aria-hidden="true">⏱</i>'+T.dur+'</li><li><i aria-hidden="true">🎥</i>'+T.visio+'</li><li><i aria-hidden="true">🌍</i>'+esc(vtz.replace('_',' '))+'</li></ul>'+
 (extra||'<p class="rdv-intro">'+T.intro+'</p>')+'</aside>'}
function today(){return new Date()}
function load(){
 root.innerHTML='<div class="rdv-grid">'+info()+'<div class="rdv-main"><p class="rdv-load">'+T.loading+'</p></div></div>';
 var now=new Date(),to=new Date(now.getTime()+75*864e5);
 var f=now.toISOString().slice(0,10),t=to.toISOString().slice(0,10);
 fetch(API+'?action=slots&from='+f+'&to='+t).then(function(r){return r.json()}).then(function(j){
  S.meta={slot_minutes:j.slot_minutes||30,tz:j.tz||'Europe/Paris'};S.byDay={};
  (j.slots||[]).forEach(function(iso){var k=key(new Date(iso));(S.byDay[k]=S.byDay[k]||[]).push(iso)});
  S.days=Object.keys(S.byDay).sort();
  if(S.days.length){var p=S.days[0].split('-');S.month={y:+p[0],m:+p[1]-1}}
  pick()
 }).catch(function(){root.innerHTML='<div class="rdv-grid">'+info()+'<div class="rdv-main"><p class="rdv-err" role="alert">'+T.err+'</p></div></div>'})
}
function pick(){
 if(!S.days.length){root.innerHTML='<div class="rdv-grid">'+info()+'<div class="rdv-main"><p class="rdv-load">'+T.none+'</p></div></div>';return}
 var y=S.month.y,m=S.month.m,first=new Date(y,m,1),n=new Date(y,m+1,0).getDate(),off=(first.getDay()+6)%7;
 var firstP=S.days[0].split('-'),lastP=S.days[S.days.length-1].split('-');
 var canPrev=(y>+firstP[0]||(y===+firstP[0]&&m>+firstP[1]-1)),canNext=(y<+lastP[0]||(y===+lastP[0]&&m<+lastP[1]-1));
 var h='<div class="rdv-cal"><div class="rdv-mh"><button type="button" class="rdv-nav" data-a="prev" aria-label="'+T.prev+'"'+(canPrev?'':' disabled')+'>‹</button><b>'+cap(fMonth.format(first))+'</b><button type="button" class="rdv-nav" data-a="next" aria-label="'+T.next+'"'+(canNext?'':' disabled')+'>›</button></div><div class="rdv-wd" aria-hidden="true">';
 T.wd.forEach(function(w){h+='<span>'+w+'</span>'});h+='</div><div class="rdv-days" role="group" aria-label="'+T.cal+'">';
 for(var i=0;i<off;i++)h+='<span></span>';
 for(var d=1;d<=n;d++){var k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),av=S.byDay[k];
  h+=av?'<button type="button" class="rdv-d av'+(S.day===k?' sel':'')+'" data-day="'+k+'" aria-pressed="'+(S.day===k)+'" aria-label="'+esc(fLong.format(new Date(av[0])))+', '+av.length+' '+T.slot+'">'+d+'</button>':'<span class="rdv-d off" aria-hidden="true">'+d+'</span>'}
 h+='</div></div>';
 var tm='<div class="rdv-times">';
 if(S.day){tm+='<b class="rdv-th">'+cap(fLong.format(new Date(S.byDay[S.day][0])))+'</b><div class="rdv-tl">';
  S.byDay[S.day].forEach(function(iso){tm+='<button type="button" class="rdv-t" data-slot="'+iso+'">'+fTime.format(new Date(iso))+'</button>'});tm+='</div>'}
 else tm+='<p class="rdv-hint">'+T.pickDay+'</p>';
 tm+='</div>';
 root.innerHTML='<div class="rdv-grid">'+info()+'<div class="rdv-main"><h3 class="rdv-h">'+T.pick+'</h3><div class="rdv-pick'+(S.day?' has-day':'')+'">'+h+tm+'</div></div></div>'
}
var PL=[['teams','Microsoft Teams'],['meet','Google Meet'],['zoom','Zoom']];
function plats(){
 var h='<fieldset class="rdv-pf"><legend>'+T.plat+'</legend><div class="rdv-pfl">';
 PL.forEach(function(p){h+='<label class="rdv-p"><input type="radio" name="platform" value="'+p[0]+'"'+(S.platform===p[0]?' checked':'')+' required><span><img src="'+(root.dataset.logos||'')+p[0]+'.png" alt="" width="40" height="40"><b>'+p[1]+'</b></span></label>'});
 return h+'</div></fieldset>'
}
function form(err){
 var d=new Date(S.slot);
 var paris=(vtz==='Europe/Paris')?'':' <small>('+fParis.format(d)+' '+T.parisAt+')</small>';
 root.innerHTML='<div class="rdv-grid">'+info('<div class="rdv-sel"><b>'+cap(fLong.format(d))+'</b><span>'+fTime.format(d)+' à '.replace(' à ',FR?' · ':' · ')+fTime.format(new Date(d.getTime()+S.meta.slot_minutes*6e4))+paris+'</span></div>')+
 '<div class="rdv-main"><button type="button" class="rdv-back" data-a="back">‹ '+T.back+'</button><form class="rdv-form" novalidate>'+
 plats()+'<label>'+T.name+'<input name="name" autocomplete="name" required maxlength="120"></label>'+
 '<label>'+T.email+'<input name="email" type="email" autocomplete="email" required maxlength="200"></label>'+
 '<label>'+T.company+'<input name="company" autocomplete="organization" maxlength="160"></label>'+
 '<label>'+T.msg+'<textarea name="message" rows="4" maxlength="2000" placeholder="'+T.msgph+'"></textarea></label>'+
 '<div class="rdv-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>'+
 '<label class="rdv-chk"><input type="checkbox" name="consent" required><span>'+T.consent+'</span></label>'+
 '<p class="rdv-err" role="alert" id="rdv-err">'+(err?esc(err):'')+'</p><button class="btn primary rdv-go" type="submit">'+T.confirm+'</button></form></div></div>'
}
function ics(r){
 function f(s){return new Date(s).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}
 var t=[ 'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//hamza-benazouz.com//rdv//FR','BEGIN:VEVENT','UID:'+r.id+'@hamza-benazouz.com','DTSTAMP:'+f(new Date()),'DTSTART:'+f(r.starts_at),'DTEND:'+f(r.ends_at),
 'SUMMARY:'+(FR?'Échange avec Hamza Ben Azouz':'Call with Hamza Ben Azouz'),(r.meeting_url?'LOCATION:'+r.meeting_url:'DESCRIPTION:'+(FR?'Lien de visioconférence envoyé par e-mail':'Video link sent by email')),'END:VEVENT','END:VCALENDAR'].join('\r\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='rendez-vous.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)
}
function done(r){
 S.res=r;var d=new Date(r.starts_at);
 root.innerHTML='<div class="rdv-grid">'+info('<p class="rdv-intro">'+T.intro+'</p>')+'<div class="rdv-main rdv-ok"><div class="rdv-check" aria-hidden="true">✓</div><h3>'+T.done+'</h3><p class="rdv-when"><b>'+cap(fLong.format(d))+'</b><br>'+fTime.format(d)+' · '+S.meta.slot_minutes+' min'+((vtz!=='Europe/Paris')?' <small>('+fParis.format(d)+' '+T.parisAt+')</small>':'')+'</p><p>'+(r.client_mail?T.doneSub:T.doneSub2)+'</p>'+
 '<div class="rdv-acts"><button type="button" class="btn primary" data-a="ics">'+T.addcal+'</button><button type="button" class="btn" data-a="cancelmine">'+T.cancel+'</button></div></div></div>'
}
function cancelView(token){
 root.innerHTML='<div class="rdv-grid">'+info('<p class="rdv-intro">'+T.intro+'</p>')+'<div class="rdv-main"><p class="rdv-load">'+T.loading+'</p></div></div>';
 fetch(API+'?action=booking&token='+encodeURIComponent(token)).then(function(r){return r.json()}).then(function(j){
  var m=root.querySelector('.rdv-main');
  if(j.error||j.status!=='confirmed'||new Date(j.starts_at)<new Date()){m.innerHTML='<p class="rdv-err">'+T.gone+'</p><button type="button" class="btn" data-a="restart">'+T.again+'</button>';return}
  var d=new Date(j.starts_at);
  m.innerHTML='<div class="rdv-ok"><h3>'+T.cancelq+'</h3><p class="rdv-when"><b>'+cap(fLong.format(d))+'</b><br>'+fTime.format(d)+'</p><p class="rdv-err" id="rdv-err" role="alert"></p><div class="rdv-acts"><button type="button" class="btn primary" data-a="docancel" data-token="'+esc(token)+'">'+T.cancelok+'</button><button type="button" class="btn" data-a="restart">'+T.back+'</button></div></div>'
 }).catch(function(){root.querySelector('.rdv-main').innerHTML='<p class="rdv-err">'+T.err+'</p>'})
}
function cancelNow(token,btn){
 btn.disabled=true;
 fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'cancel',token:token})}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})}).then(function(x){
  if(!x.ok){btn.disabled=false;var e=document.getElementById('rdv-err');if(e)e.textContent=x.j.error||T.err;return}
  root.querySelector('.rdv-main').innerHTML='<div class="rdv-ok"><div class="rdv-check off" aria-hidden="true">✓</div><h3>'+T.canceled+'</h3><p>'+T.canceledSub+'</p><div class="rdv-acts"><button type="button" class="btn primary" data-a="restart">'+T.again+'</button></div></div>';
  try{history.replaceState(null,'',location.pathname+'#rdv')}catch(e){}
 }).catch(function(){btn.disabled=false;var e=document.getElementById('rdv-err');if(e)e.textContent=T.err})
}
root.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;
 var a=b.dataset.a;
 if(b.dataset.day){S.day=b.dataset.day;pick();var t=root.querySelector('.rdv-times');if(t&&window.innerWidth<760)t.scrollIntoView({behavior:'smooth',block:'nearest'});return}
 if(b.dataset.slot){S.slot=b.dataset.slot;form();return}
 if(a==='prev'||a==='next'){var mo=S.month.m+(a==='next'?1:-1),yy=S.month.y;if(mo<0){mo=11;yy--}if(mo>11){mo=0;yy++}S.month={y:yy,m:mo};S.day=null;pick();return}
 if(a==='back'){pick();return}
 if(a==='ics'){ics(S.res);return}
 if(a==='cancelmine'){cancelView(S.res.cancel_token);return}
 if(a==='docancel'){cancelNow(b.dataset.token,b);return}
 if(a==='restart'){S.day=null;load();return}
});
root.addEventListener('submit',function(e){
 e.preventDefault();var f=e.target,go=f.querySelector('.rdv-go'),er=document.getElementById('rdv-err');er.textContent='';
 var pr=f.querySelector('input[name=platform]:checked');S.platform=pr?pr.value:'teams';
 var v={action:'book',platform:S.platform,start:S.slot,lang:FR?'fr':'en',name:f.name.value,email:f.email.value,company:f.company.value,message:f.message.value,website:f.website.value,consent:f.consent.checked};
 if(!S.platform){er.textContent=T.platerr;return}
 if(v.name.trim().length<2){er.textContent=FR?'Indiquez votre nom.':'Please enter your name.';f.name.focus();return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())){er.textContent=FR?'Adresse e-mail invalide.':'Invalid email address.';f.email.focus();return}
 if(!v.consent){er.textContent=FR?'Veuillez accepter le traitement de vos données.':'Please accept data processing.';return}
 go.disabled=true;go.textContent=T.sending;
 fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)}).then(function(r){return r.json().then(function(j){return{ok:r.ok,s:r.status,j:j}})}).then(function(x){
  if(x.ok&&x.j.ok){if(x.j.fake){x.j={id:'x',starts_at:S.slot,ends_at:new Date(new Date(S.slot).getTime()+S.meta.slot_minutes*6e4).toISOString(),cancel_token:'',client_mail:false}}done(x.j);return}
  if(x.s===409){S.day=null;load();setTimeout(function(){var m=root.querySelector('.rdv-main');if(m)m.insertAdjacentHTML('afterbegin','<p class="rdv-err" role="alert">'+esc(x.j.error)+'</p>')},700);return}
  go.disabled=false;go.textContent=T.confirm;er.textContent=x.j.error||T.err
 }).catch(function(){go.disabled=false;go.textContent=T.confirm;er.textContent=T.err})
});
var q=new URLSearchParams(location.search),tk=q.get('annuler')||q.get('cancel');
if(tk&&/^[0-9a-f]{48}$/.test(tk)){cancelView(tk);setTimeout(function(){root.scrollIntoView({block:'start'})},300)}else load();
})();
