const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const screens = $$('.screen');
function go(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
$$('[data-go]').forEach(btn=>btn.addEventListener('click',()=>go(btn.dataset.go)));

// Swap these caption strings for your own memories when you're ready.
const photos = [
 {file:'21942.jpg',caption:'our silly little selfie',tag:'MEMORY 01',tilt:'-2deg',pos:'center'},
 {file:'21943.jpg',caption:'a dressed-up little moment',tag:'MEMORY 02',tilt:'2deg',pos:'center'},
 {file:'21944.jpg',caption:'piggyback privileges ♡',tag:'MEMORY 03',tilt:'-3deg',pos:'center'},
 {file:'21945.jpg',caption:'chaos, but make it us',tag:'MEMORY 04',tilt:'3deg',pos:'center'},
 {file:'21946.jpg',caption:'a favourite kind of close',tag:'MEMORY 05',tilt:'-1deg',pos:'center'},
 {file:'21947.jpg',caption:'the fit-check moment',tag:'MEMORY 06',tilt:'2deg',pos:'center'},
 {file:'21948.jpg',caption:'just us being us',tag:'MEMORY 07',tilt:'-2deg',pos:'center'},
 {file:'21949.jpg',caption:'third-wheeling: Shrek edition 💚',tag:'MEMORY 08',tilt:'2deg',pos:'center'}
];
const grid=$('#photoGrid');
photos.forEach((p,i)=>{const card=document.createElement('button');card.className='polaroid';card.style.setProperty('--tilt',p.tilt);card.innerHTML=`<img loading="lazy" src="assets/${p.file}" alt="Photo memory ${i+1} of Vaibhav and Het" style="object-position:${p.pos}"><p>${p.caption}</p><small>${p.tag} · TAP TO OPEN</small>`;card.addEventListener('click',()=>openPhoto(p));grid.append(card)});
const dlg=$('#photoDialog');function openPhoto(p){$('#dialogImage').src=`assets/${p.file}`;$('#dialogCaption').textContent=p.caption;dlg.showModal()}$('#closeDialog').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

const questions=[
 {q:'Who is the bigger baby? 🧸',a:['Vaibhav 😌','Het 🥹','Both of us, obviously!'],correct:2,feedback:'Correct answer: both. No further questions. 😂'},
 {q:'What is the most powerful thing in our universe? ✨',a:['Snacks 🍟','A silly face 🥺','One hug from your person 🫂'],correct:2,feedback:'Exactly. One hug and the whole world feels softer. ♡'},
 {q:'Who gets the final say in this relationship? 👀',a:['Vaibhav, obviously','Het, obviously','The Shrek photo'],correct:1,feedback:'A very wise answer. Vaibhav has accepted his fate. 💗'}
];let qi=0;
function renderQuestion(){const q=questions[qi];$('#questionText').textContent=q.q;$('#quizCount').textContent=`QUESTION ${qi+1} OF ${questions.length}`;$('#quizProgress').style.width=`${((qi+1)/questions.length)*100}%`;$('#quizFeedback').textContent='';$('#nextQuestion').classList.add('hidden');const box=$('#answers');box.innerHTML='';q.a.forEach((a,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=a;b.addEventListener('click',()=>{ $$('.answer',box).forEach(x=>x.disabled=true);b.classList.add('selected');$('#quizFeedback').textContent=i===q.correct?q.feedback:(i===0&&qi===0?'Nice try. You know that is not the whole truth. 😭':'Hmmmm… try thinking with your heart. ♡');$('#nextQuestion').textContent=qi===questions.length-1?'Unlock our little universe →':'Next question →';$('#nextQuestion').classList.remove('hidden');});box.append(b)});}
$('#nextQuestion').addEventListener('click',()=>{if(qi<questions.length-1){qi++;renderQuestion()}else go('journey')});renderQuestion();
$$('.path-heart').forEach(b=>b.addEventListener('click',()=>{b.classList.add('opened');$('#noteCard').textContent=b.dataset.note}));
const envelope=$('#envelope');function openEnvelope(){envelope.classList.add('open');$('#letterIntro').textContent='The envelope is open. Your original words will be placed here exactly as written.';$('#openLetter').textContent='Read the letter ♡';}
envelope.addEventListener('click',openEnvelope);envelope.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnvelope()}});
$('#openLetter').addEventListener('click',()=>{openEnvelope();$('#letterContent').classList.remove('hidden');$('#toHug').classList.remove('hidden');$('#letterContent').scrollIntoView({behavior:'smooth',block:'center'})});
$('#toHug').addEventListener('click',()=>go('hug'));
$('#hugButton').addEventListener('click',()=>{$('#hugScene').classList.add('hugging');$('#finalMessage').classList.remove('hidden');$('#hugButton').classList.add('hidden');setTimeout(()=>$('#finalMessage').scrollIntoView({behavior:'smooth',block:'center'}),250);for(let i=0;i<18;i++){const h=document.createElement('span');h.textContent=['♡','♥','✦'][i%3];h.style.cssText=`position:fixed;z-index:10;left:${Math.random()*100}%;top:${35+Math.random()*45}%;font-size:${14+Math.random()*18}px;color:${i%2?'#dc809b':'#e9b6c7'};pointer-events:none;animation:float 2s ease-out forwards`;document.body.append(h);setTimeout(()=>h.remove(),2100)}});
$('#restart').addEventListener('click',()=>{qi=0;renderQuestion();$$('.path-heart').forEach(b=>b.classList.remove('opened'));$('#noteCard').textContent='Choose a heart to uncover a little note ✨';$('#letterContent').classList.add('hidden');$('#toHug').classList.add('hidden');$('#hugScene').classList.remove('hugging');$('#finalMessage').classList.add('hidden');$('#hugButton').classList.remove('hidden');envelope.classList.remove('open');go('welcome')});
