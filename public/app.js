import {firebaseConfig} from './firebase-config.js';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,collection,doc,onSnapshot,addDoc,updateDoc,deleteDoc} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const $=id=>document.getElementById(id), money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});let items=[],uid=null,stop=null,editing=null;
// sem firebase configurado? roda no banco local, só neste navegador
const useLocal=!firebaseConfig.apiKey||!firebaseConfig.projectId;
const status=(message='')=>$('status').textContent=message;
function render(){ $('count').textContent=items.length;$('units').textContent=items.reduce((s,p)=>s+p.quantity,0);$('low').textContent=items.filter(p=>p.quantity<=5).length;$('total').textContent=money(items.reduce((s,p)=>s+p.quantity*p.price,0));const body=$('rows');body.replaceChildren();const q=$('search').value.toLowerCase();for(const p of items.filter(p=>(p.name+' '+p.category).toLowerCase().includes(q))){const tr=body.insertRow();const pic=tr.insertCell();if(p.photo){const img=document.createElement('img');img.src=p.photo;img.alt=p.name;img.onerror=()=>img.remove();pic.append(img)}for(const v of [p.name,p.category,p.quantity,money(p.price)])tr.insertCell().textContent=v;const actions=tr.insertCell();for(const [label,fn] of [['Editar',()=>open(p)],['Excluir',()=>remove(p)]]){const b=document.createElement('button');b.textContent=label;b.className=label==='Excluir'?'danger':'secondary';b.onclick=fn;actions.append(b)}}if(!body.rows.length){const c=body.insertRow().insertCell();c.colSpan=6;c.textContent='Nenhum item encontrado.'}}
function open(p){editing=p?.id??null;$('editorTitle').textContent=p?'Editar item':'Novo item';for(const k of ['name','category','quantity','price'])$(k).value=p?.[k]??'';$('editStatus').textContent='';$('editor').showModal()}
// banco local: guarda os itens no navegador
const localKey='cafeflow-items';
const localLoad=()=>{try{return JSON.parse(localStorage.getItem(localKey))||[]}catch{return[]}};
const localSave=()=>localStorage.setItem(localKey,JSON.stringify(items));
let auth,db;
const itemsCol=()=>collection(db,'users',uid,'items');
async function remove(p){if(!confirm('Excluir '+p.name+'?'))return;try{if(useLocal){items=items.filter(i=>i.id!==p.id);localSave();render()}else await deleteDoc(doc(itemsCol(),p.id));status('Item excluído.')}catch(e){status(e.message)}}
// salvar: se já tem id edita, se não cria
async function saveItem(data){if(useLocal){if(editing){const i=items.findIndex(x=>x.id===editing);items[i]={...items[i],...data}}else items.push({...data,id:'local-'+Date.now()});localSave();render()}else if(editing)await updateDoc(doc(itemsCol(),editing),data);else await addDoc(itemsCol(),data)}
async function authenticate(create){if(!$('login').reportValidity())return;try{status('');await (create?createUserWithEmailAndPassword:signInWithEmailAndPassword)(auth,$('email').value,$('password').value);$('password').value=''}catch(e){status('Não foi possível autenticar: '+e.code)}}
if(useLocal){
  // modo local: sem login, sem nuvem. os dados ficam aqui mesmo
  items=localLoad();
  // primeira vez: bota os exemplos com foto
  // as fotos ficam na pasta public/img/ e aqui vão os links delas na web,
  // porque o GitHub por aqui não aceita subir arquivo de imagem
  if(!items.length){items=[
    {id:'ex-charpi',name:'CHARPI Café 500g',category:'Cafés',quantity:12,price:45.00,photo:'https://date-time-magic-09.lovable.app/charpi/charpi-pacote.png'},
    {id:'ex-espresso',name:'Café Espresso',category:'Cafés',quantity:20,price:8.00,photo:'https://api.rajrestro.com/media/dishes/espresso.webp'},
    {id:'ex-cappuccino',name:'Cappuccino',category:'Cafés',quantity:15,price:12.00,photo:'https://cdn.prod.website-files.com/681494e33ae5ace0e69c94f8/6874fe0a0d6113e5314cf0ba_capuccino.jpg'},
    {id:'ex-latte',name:'Café Latte',category:'Cafés',quantity:15,price:12.00,photo:'https://vdc01-cdnv2.akinsoft.com.tr/qrmenu-storage/b9e3fec8-b322-4016-9abc-bf0cb447d692.jpg'},
    {id:'ex-coado',name:'Café Coado',category:'Cafés',quantity:25,price:7.00,photo:'https://images.squarespace-cdn.com/content/v1/63b6137df8b2930293ac10c0/205cc48e-aab2-48c5-9c08-6e55ae3afc73/front-view-cup-coffee-wooden-table.jpg?format=2500w'},
  ];localSave()}
  render();
  $('auth').hidden=true;$('dashboard').hidden=false;$('logout').hidden=true;
  status('Modo local: os dados ficam só neste navegador. Configure o Firebase pra salvar na nuvem.');
  $('login').querySelectorAll('button').forEach(b=>b.disabled=true);
}else{
  const app=initializeApp(firebaseConfig);auth=getAuth(app);db=getFirestore(app);
  $('login').onsubmit=e=>{e.preventDefault();authenticate(false)};$('register').onclick=()=>authenticate(true);$('logout').onclick=()=>signOut(auth).catch(e=>status(e.message));
  onAuthStateChanged(auth,user=>{stop?.();stop=null;uid=user?.uid??null;items=[];render();if($('editor').open)$('editor').close();$('auth').hidden=!!user;$('dashboard').hidden=!user;$('logout').hidden=!user;$('account').textContent=user?.email??'';status('');if(user)stop=onSnapshot(itemsCol(),s=>{items=s.docs.map(d=>({...d.data(),id:d.id}));render()},e=>status('Erro no banco: '+e.message))});
}
$('search').oninput=render;$('add').onclick=()=>open();$('cancel').onclick=()=>$('editor').close();
$('product').onsubmit=async e=>{e.preventDefault();const data={name:$('name').value.trim(),category:$('category').value.trim(),quantity:Number($('quantity').value),price:Number($('price').value)};if(!data.name||!data.category)return $('editStatus').textContent='Preencha todos os campos.';const b=e.target.querySelector('button');b.disabled=true;try{await saveItem(data);$('editor').close();status('Item salvo.')}catch(err){$('editStatus').textContent=err.message}finally{b.disabled=false}};
