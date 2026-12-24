const defaults={money:120,fields:[{crop:null},{crop:null},{crop:null}],inventory:0,harvested:0};
let game;
try{game=JSON.parse(localStorage.getItem('harvestSave'))||structuredClone(defaults)}catch(e){game=structuredClone(defaults)}
function save(){localStorage.setItem('harvestSave',JSON.stringify(game));render()}
function notify(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}
function render(){
 document.getElementById('money').textContent=game.money;
 document.getElementById('inventory').textContent='مخزونك: '+game.inventory+' محصول';
 document.getElementById('farmCount').textContent=game.fields.length+' حقول';
 document.getElementById('statMoney').textContent=game.money;
 document.getElementById('statFields').textContent=game.fields.length;
 document.getElementById('statHarvest').textContent=game.harvested;
 const box=document.getElementById('fields');box.innerHTML='';
 game.fields.forEach((f,i)=>{const b=document.createElement('button');b.className='field '+(!f.crop?'empty':Date.now()>=f.ready?'ready':'');let icon=!f.crop?'🟫':Date.now()>=f.ready?'🌾':'🌱';let label=!f.crop?'أرض فارغة':Date.now()>=f.ready?'جاهز للحصاد':'ينمو...';b.innerHTML='<span class="plant">'+icon+'</span><span>'+label+'</span>';b.onclick=()=>fieldAction(i);box.appendChild(b)});
}
function fieldAction(i){let f=game.fields[i];if(!f.crop){if(game.money<10){notify('رصيدك لا يكفي لشراء البذور');return}game.money-=10;f.crop='قمح';f.ready=Date.now()+15000;notify('تمت زراعة القمح 🌱');save();return}if(Date.now()<f.ready){notify('محصولك يحتاج بعض الوقت لينمو');return}f.crop=null;f.ready=0;game.inventory++;game.harvested++;notify('حصاد رائع! أضفت محصولًا إلى مخزونك');save()}
function buySeed(price=10,seconds=15){let empty=game.fields.find(f=>!f.crop);if(!empty){notify('كل حقولك مزروعة، احصد أولًا');return}if(game.money<price){notify('رصيدك لا يكفي');return}game.money-=price;empty.crop=price===10?'قمح':'جزر';empty.ready=Date.now()+seconds*1000;notify('تم شراء البذور وزراعتها 🌱');save()}
document.getElementById('sellBtn').onclick=()=>{if(!game.inventory){notify('لا يوجد محصول للبيع');return}let total=game.inventory*18;game.money+=total;notify('تم البيع وربحت '+total+' عملة 🪙');game.inventory=0;save()};
document.getElementById('buyLand').onclick=()=>{if(game.money<75){notify('تحتاج إلى 75 عملة لشراء الأرض');return}game.money-=75;game.fields.push({crop:null});notify('مبروك! أصبحت لديك أرض جديدة 🏡');save()};
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab,.page').forEach(x=>x.classList.remove('active'));t.classList.add('active');document.getElementById(t.dataset.page).classList.add('active')});
document.getElementById('reset').onclick=()=>{if(confirm('هل تريد إعادة بدء اللعبة وحذف تقدمك؟')){game=structuredClone(defaults);save();notify('بدأت مزرعتك من جديد')}};
setInterval(()=>{const active=document.getElementById('farm').classList.contains('active');if(active)render()},1000);
render();
