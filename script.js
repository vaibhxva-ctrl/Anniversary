const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const screens=$$('.screen');
function go(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));

/* Keep this array in the intended gallery order. */
const photos=[
  ['21942.jpg','our silly little selfie'],
  ['21943.jpg','a dressed-up little moment'],
  ['21944.jpg','piggyback privileges ♡'],
  ['21945.jpg','chaos, but make it us'],
  ['21946.jpg','a favourite kind of close'],
  ['21947.jpg','the fit-check moment'],
  ['21948.jpg','just us being us'],
  ['21949.jpg','third-wheeling: Shrek edition 💚']
];
const grid=$('#photos');
photos.forEach(([file,caption],i)=>{
  const b=document.createElement('button');
  b.className='polaroid';
  b.innerHTML=`<img loading="lazy" src="${file}" alt="Photo memory ${i+1}"><p>${caption}</p><small>MEMORY ${String(i+1).padStart(2,'0')} · TAP TO OPEN</small>`;
  b.addEventListener('click',()=>{
    $('#bigPhoto').src=file;
    $('#caption').textContent=caption;
    $('#photoDialog').showModal();
  });
  grid.append(b);
});
$('#closeDialog').onclick=()=>$('#photoDialog').close();
$('#photoDialog').addEventListener('click',e=>{if(e.target===$('#photoDialog'))$('#photoDialog').close()});

const questions=[
{q:'Who is the bigger baby? 🧸',a:['Vaibhav 😌','Het 🥹','Both of us, obviously!'],correct:2,feedback:'Correct answer: both. No further questions. 😂'},
{q:'What is the most powerful thing in our universe? ✨',a:['Snacks 🍟','A silly face 🥺','One hug from your person 🫂'],correct:2,feedback:'Exactly. One hug and the whole world feels softer. ♡'},
{q:'Who gets the final say in this relationship? 👀',a:['Vaibhav, obviously','Het, obviously','The Shrek photo'],correct:1,feedback:'A very wise answer. Vaibhav has accepted his fate. 💗'}];
let qi=0;
function render(){
  const q=questions[qi];
  $('#count').textContent=`QUESTION ${qi+1} OF ${questions.length}`;
  $('#question').textContent=q.q;
  $('#feedback').textContent='';
  $('#next').classList.add('hide');
  const box=$('#answers');box.innerHTML='';
  q.a.forEach((answer,i)=>{
    const b=document.createElement('button');b.className='answer';b.textContent=answer;
    b.onclick=()=>{
      if(i!==q.correct){$('#feedback').textContent='Hmmmm… try thinking with your heart. ♡ Try again!';return;}
      $$('.answer').forEach(x=>x.disabled=true);
      b.classList.add('selected');$('#feedback').textContent=q.feedback;
      $('#next').textContent=qi===questions.length-1?'Unlock our little universe →':'Next question →';
      $('#next').classList.remove('hide');
    };
    box.append(b);
  });
}
$('#next').onclick=()=>{if(qi<questions.length-1){qi++;render()}else go('journey')};render();

$$('[data-note]').forEach(b=>b.onclick=()=>{
  $('#note').textContent=b.dataset.note;
  b.classList.add('opened');
});

const letter=`Meraa bacchaaa,

Firsttt of alll so crazy that ekk saalll itni Jldii hogyaa i can't believe itt anddd that hum ek dusre se itne close hongee we would have never thought in the startt of our rs thatt we are gonna bee inn so love with each other i lovee how this rs has turned out ilysmmmm babyyy you are my everything you are my world I lovee youuu I will always stay by your side andd we will make it to the enddd fss I am damn sure ilysmmmm babyyyy you mean the world to mee jabse tu mere life mein aayi haii I have been the happiest version of myselfff i feel so grateful to have youu ,you made me the best version offff myself andd i am so lucky that even after making soo many mistakes youuu didn't leave meee anddd you lovee me smm i just want us to be together forever and thee happiestt with each other anddd happiest one year babyy  ilysmmmmmmmmmmmmm mwahhhhhh mwahhhhhh mwahhhhhh mwahhhhhh mwahhhhhh mwahhhhhh mwahhhhhh`;
$('#openLetter').onclick=()=>{
  $('#letterText').textContent=letter;
  $('#letterText').classList.remove('hide');
  $('#toHug').classList.remove('hide');
  $('#openLetter').classList.add('hide');
  $('#letterText').scrollIntoView({behavior:'smooth',block:'center'});
};
$('#toHug').onclick=()=>go('hug');

/* Virtual hug: no photo, just an interactive hug animation and floating hearts. */
$('#hugButton').onclick=()=>{
  const hug=$('.hug');
  hug.classList.remove('hugging');
  void hug.offsetWidth;
  hug.classList.add('hugging');
  $('#hugMessage').classList.remove('hide');
  $('#hugButton').textContent='Hug delivered 💗';
  $('#final').classList.remove('hide');
  $('#hugButton').disabled=true;
  for(let i=0;i<14;i++){
    const heart=document.createElement('span');
    heart.className='floating-heart';
    heart.textContent=['♥','♡','💗','💕'][i%4];
    heart.style.left=(8+Math.random()*84)+'%';
    heart.style.setProperty('--drift',((Math.random()*100)-50)+'px');
    heart.style.animationDelay=(Math.random()*.8)+'s';
    hug.append(heart);
    setTimeout(()=>heart.remove(),3200);
  }
  $('#final').scrollIntoView({behavior:'smooth',block:'center'});
};
$('#restart').onclick=()=>{
  qi=0;render();
  $('#letterText').classList.add('hide');
  $('#toHug').classList.add('hide');
  $('#openLetter').classList.remove('hide');
  $('#final').classList.add('hide');
  $('#hugButton').classList.remove('hide');
  $('#hugButton').disabled=false;
  $('#hugButton').textContent='Give me a hug 🫂';
  $('.hug').classList.remove('hugging');
  $('#hugMessage').classList.add('hide');
  $$('.floating-heart').forEach(x=>x.remove());
  $$('[data-note]').forEach(b=>b.classList.remove('opened'));
  $('#note').textContent='Choose a heart to uncover a little note ✨';
  go('welcome');
};
