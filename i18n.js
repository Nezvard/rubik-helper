// UA / EN strings and the language switch
const I18N=(()=>{
const UC=s=>s[0].toUpperCase()+s.slice(1);
const CUK={W:['білий','білим','білого','біле'],Y:['жовтий','жовтим','жовтого','жовте'],G:['зелений','зеленим','зеленого','зелене'],B:['синій','синім','синього','синє'],R:['червоний','червоним','червоного','червоне'],O:['помаранчевий','помаранчевим','помаранчевого','помаранчеве']};
const CEN={W:'white',Y:'yellow',G:'green',B:'blue',R:'red',O:'orange'};
const F={n:0,i:1,g:2,a:3};
const D={
uk:{
  pageApp:'Кубик Рубика: розв\'язувач',pageGuide:'Як зібрати кубик Рубика: гайд для новачків',
  brand:'Кубик-помічник',navSolver:'Розв\'язувач',navGuide:'Гайд для новачків',
  color:(c,f='n')=>CUK[c][F[f]],
  appTitle:'Кубик Рубика: що крутити далі',
  appLead:'Розфарбуй розгортку як свій кубик, і сайт покаже кожен поворот стрілками.',
  how1t:'Розфарбуй',how1d:'Обери колір і натискай на клітинки, щоб розгортка була як твій кубик.',
  how2t:'Натисни «Розв\'язати»',how2d:'Новачкам — режим «Вчитися»: той самий метод, що в гайді.',
  how3t:'Крути за стрілками',how3d:'Повтори поворот на справжньому кубику і тисни «Далі».',
  viewReset:'Вирівняти вигляд',dragHint:'тягни, щоб глянути з іншого боку',
  idle:'Тут з\'явиться перший поворот, коли натиснеш «Розв\'язати».',
  bStart:'На початок',bPrev:'Назад',bNext:'Далі',bPlay:'Програти все',bPause:'Пауза',slow:'Повільна анімація',
  yourCube:'Твій кубик',step1:'Крок 1',step2:'Крок 2',
  paintHint:'Тримай кубик білим центром угору, зеленим до себе, і розфарбуй кожну грань.',
  sample:'Для прикладу тут уже перемішаний кубик. Перефарбуй клітинки під свій.',
  mode:'Як збирати?',mLearn:'Вчитися пошарово',mLearnSub:'7 етапів, як у гайді',mFast:'Швидко',mFastSub:'найкоротший шлях, ~20 ходів',
  bSolve:'Розв\'язати',bMix:'Перемішати',bReset:'Зібраний',bClear:'Очистити',
  fU:'Верх',fL:'Ліва',fF:'Перед',fR:'Права',fB:'Зад',fD:'Низ',cell:(f,k)=>`${f}, клітинка ${k}`,
  tips:'<li><b>Перед, Права, Зад, Ліва:</b> дивись прямо на грань, верхній центр угорі.</li><li><b>Верх:</b> дивись згори, передня грань унизу.</li><li><b>Низ:</b> дивись знизу, передня грань угорі.</li><li>3D-кубик одразу показує розфарбовку, тож можна звіритися.</li>',
  legend:'<b>R L U D F B</b> — права, ліва, верхня, нижня, передня, задня грань за годинниковою стрілкою (якщо дивитися прямо на неї). <b>R\'</b> — проти. <b>R2</b> — двічі. <b>y, z2</b> — повернути весь кубик. Пиф-паф = <b>R U R\' U\'</b>.',
  legendLink:'Повний гайд для новачків →',
  hold:(u,f)=>`Кубик у руках зараз: <b>${CUK[u][1]} центром угору</b>, <b>${CUK[f][1]} центром до себе</b>.`,
  needAll:'Розфарбуй усі клітинки, поки що є порожні.',
  counts:l=>'Кожного кольору має бути рівно 9. Не сходиться: '+l.map(([c,n])=>CUK[c][0]+' '+n).join(', ')+'.',
  centers:'Центри всіх шести граней мають бути різних кольорів.',
  already:'Кубик уже зібраний.',searching:'Шукаю найкоротший шлях… (перший раз кілька секунд)',
  loadFail:'Не вдалося завантажити розв\'язувач. Перевір інтернет і онови сторінку.',
  readyLearn:n=>`Готово: 7 етапів, ${n} ${plUk(n)}. Тисни «Далі».`,readyFast:n=>`Готово: ${n} ${plUk(n)}. Тисни «Далі».`,
  mixed:'Перемішано випадково. Тисни «Розв\'язати».',cleared:'Тепер розфарбуй усі клітинки.',
  sampleSolved:'Для прикладу кубик уже розв\'язаний. Розфарбуй свій і натисни «Розв\'язати».',
  ePieces:'Такої комбінації кольорів на кутику чи ребрі не буває. Перевір розфарбовку, особливо грані Зад і Низ.',
  eTwist:'Один кутик виходить перекрученим, на справжньому кубику так не буває. Перевір кольори на кутиках.',
  eFlip:'Одне ребро виходить перевернутим. Перевір кольори на ребрах.',
  eParity:'Схоже, дві деталі переплутані місцями. Перевір розфарбовку.',
  eFail:'З такою розфарбовкою кубик не збирається. Перевір кольори, особливо грані Зад і Низ.',
  stT:[A=>`${UC(CUK[A][0])} хрест`,()=>'Кути першого шару, пиф-паф',()=>'Другий шар',(A,Z)=>`${UC(CUK[Z][0])} хрест`,()=>'Ребра хреста на місця',()=>'Кути на місця',()=>'Розвертаємо кути, пиф-паф'],
  stE:[
    A=>`Збираємо хрест знизу: кожне ${CUK[A][3]} ребро стає ${CUK[A][1]} кольором униз, а другим кольором до свого центру збоку. Ходи тут прості, просто повторюй за стрілками.`,
    ()=>'Пиф-паф = R U R\' U\'. Повертаємо кубик, щоб гніздо кута було спереду праворуч унизу, крутимо верх, поки кут не стане над гніздом, і повторюємо пиф-паф, поки кут не сяде на місце.',
    (A,Z)=>`Беремо зверху ребро без ${CUK[Z][2]} кольору, ставимо так, щоб колір спереду збігся з центром, і вставляємо праворуч або ліворуч.`,
    (A,Z)=>`F, пиф-паф, F'. Повторюємо, поки зверху не складеться ${CUK[Z][0]} хрест; між повторами іноді треба повернути верх.`,
    ()=>'R U R\' U R U2 R\' міняє ребра місцями. Мета: кольори ребер хреста збігаються з центрами збоку.',
    ()=>'U R U\' L\' U R\' U\' L переставляє три кути, а кут спереду праворуч лишається. Кути можуть стояти розвернуті, це нормально.',
    (A,Z)=>`Кубик ${CUK[Z][1]} униз. Кут спереду праворуч унизу крутимо пиф-пафом, поки ${CUK[Z][0]} не дивиться вниз. Кубик тимчасово «розвалиться», це нормально. Далі крутимо тільки низ (D), щоб підвести наступний кут.`],
  stageHead:(i,tt)=>`Етап ${i} з 7: ${tt}`,fastHead:(i,n)=>`Найкоротший шлях · крок ${i} з ${n}`,
  aFlip:'Переворот кубика',aRot:'Поворот усього кубика',aAim:'Підводимо верхній шар',aAimD:'Підводимо нижній шар',
  aPif:(r,o)=>`Пиф-паф R U R' U' (${r} з ${o})`,aPifout:'Пиф-паф один раз: виймаємо кут нагору',
  aRight:'Ребро праворуч: U R U\' R\' U\' F\' U F',aLeft:'Ребро ліворуч: U\' L\' U L U F U\' F\'',aOut:'Виймаємо ребро нагору (алгоритм «праворуч»)',
  aYcross:'F + пиф-паф + F\'',aSune:'R U R\' U R U2 R\'',aNik:'U R U\' L\' U R\' U\' L',aCross:(A,S)=>`Хрест: ребро ${CUK[A][0]}–${CUK[S][0]}`,
  face:{U:'верхню',D:'нижню',F:'передню',B:'задню',R:'праву',L:'ліву'},
  dir:{'':'за годинниковою стрілкою',"'":'проти годинникової стрілки','2':'на пів оберту'},
  turn:(f,c,s)=>`Поверни ${D.uk.face[f]} грань (з ${CUK[c][1]} центром) ${D.uk.dir[s]}`,
  turnSub:'Напрямок як дивитися прямо на цю грань. Стрілки на кубику показують, куди їдуть наліпки.',
  rotZ2:'Переверни кубик догори дном, як кермо: передня грань лишається до тебе.',rotZ2Sub:(u,f)=>`Тепер угорі ${CUK[u][0]} центр, до тебе ${CUK[f][0]}.`,
  rotY:m=>`Поверни весь кубик у руках: ${m==='y'?'передня грань іде ліворуч':m==="y'"?'передня грань іде праворуч':'на пів оберту'}.`,
  rotYSub:(f,u)=>`Тепер до тебе ${CUK[f][0]} центр. Верх лишається ${CUK[u][1]}.`,
  done:'Кубик зібраний!',doneSub:'«На початок» покаже все ще раз.',
  // guide player
  pReset:'Спочатку',pPrev:'Назад',pNext:'Далі',pPlay:'Показати',pTry:'Натискай на хід, і кубик його покаже:',
  ov:['білий хрест (вигляд знизу)','перший шар (знизу)','другий шар','жовтий хрест','ребра на місцях','кути на місцях','зібрано'],
  stage:'Етап',goal:'Мета'
},
en:{
  pageApp:'Rubik\'s Cube solver',pageGuide:'How to solve a Rubik\'s Cube: beginner guide',
  brand:'Cube helper',navSolver:'Solver',navGuide:'Beginner guide',
  color:(c)=>CEN[c],
  appTitle:'Rubik\'s Cube: what to turn next',
  appLead:'Paint the map to match your cube, and the site shows every turn with arrows.',
  how1t:'Paint',how1d:'Pick a colour and tap the squares so the map matches your cube.',
  how2t:'Press “Solve”',how2d:'New to cubing? Choose “Learn”: the same method as in the guide.',
  how3t:'Follow the arrows',how3d:'Copy the turn on your real cube and press “Next”.',
  viewReset:'Reset view',dragHint:'drag to look from another side',
  idle:'The first turn shows up here once you press “Solve”.',
  bStart:'Restart',bPrev:'Back',bNext:'Next',bPlay:'Play all',bPause:'Pause',slow:'Slow animation',
  yourCube:'Your cube',step1:'Step 1',step2:'Step 2',
  paintHint:'Hold the cube with white on top and green facing you, then paint every face.',
  sample:'This is a scrambled example. Repaint the squares to match your cube.',
  mode:'How to solve?',mLearn:'Learn layer by layer',mLearnSub:'7 stages, as in the guide',mFast:'Fast',mFastSub:'shortest path, ~20 moves',
  bSolve:'Solve',bMix:'Scramble',bReset:'Solved',bClear:'Clear',
  fU:'Top',fL:'Left',fF:'Front',fR:'Right',fB:'Back',fD:'Bottom',cell:(f,k)=>`${f}, square ${k}`,
  tips:'<li><b>Front, Right, Back, Left:</b> look straight at the face with the top centre up.</li><li><b>Top:</b> look from above, front face at the bottom.</li><li><b>Bottom:</b> look from below, front face at the top.</li><li>The 3D cube shows your painting right away, so you can compare.</li>',
  legend:'<b>R L U D F B</b> — right, left, up, down, front, back face clockwise (looking straight at it). <b>R\'</b> — counter-clockwise. <b>R2</b> — twice. <b>y, z2</b> — turn the whole cube. Sexy move = <b>R U R\' U\'</b>.',
  legendLink:'Full beginner guide →',
  hold:(u,f)=>`Hold the cube: <b>${CEN[u]} centre on top</b>, <b>${CEN[f]} centre facing you</b>.`,
  needAll:'Paint every square first, some are still empty.',
  counts:l=>'Each colour must appear exactly 9 times. Off: '+l.map(([c,n])=>CEN[c]+' '+n).join(', ')+'.',
  centers:'All six centres must be different colours.',
  already:'The cube is already solved.',searching:'Looking for the shortest path… (a few seconds the first time)',
  loadFail:'Couldn\'t load the solver. Check your connection and reload the page.',
  readyLearn:n=>`Done: 7 stages, ${n} turns. Press “Next”.`,readyFast:n=>`Done: ${n} turns. Press “Next”.`,
  mixed:'Scrambled at random. Press “Solve”.',cleared:'Now paint every square.',
  sampleSolved:'The example is already solved. Paint your cube and press “Solve”.',
  ePieces:'That colour combination can\'t exist on a corner or edge. Check your painting, especially the Back and Bottom faces.',
  eTwist:'One corner comes out twisted, which a real cube can\'t do. Check the corner colours.',
  eFlip:'One edge comes out flipped. Check the edge colours.',
  eParity:'Looks like two pieces are swapped. Check your painting.',
  eFail:'The cube can\'t be solved with these colours. Check them, especially the Back and Bottom faces.',
  stT:[A=>`${UC(CEN[A])} cross`,()=>'First-layer corners',()=>'Second layer',(A,Z)=>`${UC(CEN[Z])} cross`,()=>'Cross edges into place',()=>'Corners into place',()=>'Twist the corners'],
  stE:[
    A=>`Build a cross on the bottom: every ${CEN[A]} edge goes ${CEN[A]} side down, its other colour next to the matching side centre. The turns are simple, just follow the arrows.`,
    ()=>'Sexy move = R U R\' U\'. Turn the cube so the corner\'s slot is front-right-bottom, turn the top until the corner sits above the slot, and repeat the sexy move until the corner drops in.',
    (A,Z)=>`Take a top edge with no ${CEN[Z]}, line its front colour up with the centre below, and insert it to the right or left.`,
    (A,Z)=>`F, sexy move, F'. Repeat until a ${CEN[Z]} cross shows on top; sometimes turn the top between repeats.`,
    ()=>'R U R\' U R U2 R\' swaps the edges. Goal: the cross edges match the side centres.',
    ()=>'U R U\' L\' U R\' U\' L cycles three corners and keeps the front-right one. Corners may stay twisted, that\'s fine.',
    (A,Z)=>`Cube ${CEN[Z]} side down. Twist the front-right-bottom corner with the sexy move until ${CEN[Z]} faces down. The cube looks messed up for a while, that\'s normal. Then turn only the bottom (D) to bring the next corner.`],
  stageHead:(i,tt)=>`Stage ${i} of 7: ${tt}`,fastHead:(i,n)=>`Shortest path · step ${i} of ${n}`,
  aFlip:'Flip the cube',aRot:'Turn the whole cube',aAim:'Line up the top layer',aAimD:'Line up the bottom layer',
  aPif:(r,o)=>`Sexy move R U R' U' (${r} of ${o})`,aPifout:'One sexy move: pop the corner up',
  aRight:'Edge to the right: U R U\' R\' U\' F\' U F',aLeft:'Edge to the left: U\' L\' U L U F U\' F\'',aOut:'Pop the edge out (the “right” algorithm)',
  aYcross:'F + sexy move + F\'',aSune:'R U R\' U R U2 R\'',aNik:'U R U\' L\' U R\' U\' L',aCross:(A,S)=>`Cross: ${CEN[A]}–${CEN[S]} edge`,
  face:{U:'top',D:'bottom',F:'front',B:'back',R:'right',L:'left'},
  dir:{'':'clockwise',"'":'counter-clockwise','2':'a half turn'},
  turn:(f,c,s)=>`Turn the ${D.en.face[f]} face (${CEN[c]} centre) ${D.en.dir[s]}`,
  turnSub:'Direction as if you look straight at that face. The arrows show where the stickers go.',
  rotZ2:'Flip the cube upside down like a steering wheel: the front face stays facing you.',rotZ2Sub:(u,f)=>`Now ${CEN[u]} is on top and ${CEN[f]} faces you.`,
  rotY:m=>`Turn the whole cube in your hands: ${m==='y'?'the front face goes left':m==="y'"?'the front face goes right':'a half turn'}.`,
  rotYSub:(f,u)=>`Now the ${CEN[f]} centre faces you. Top stays ${CEN[u]}.`,
  done:'Solved!',doneSub:'“Restart” shows it all again.',
  pReset:'Restart',pPrev:'Back',pNext:'Next',pPlay:'Play',pTry:'Tap a move and the cube shows it:',
  ov:['white cross (seen from below)','first layer (from below)','second layer','yellow cross','edges in place','corners in place','solved'],
  stage:'Stage',goal:'Goal'
}};
function plUk(n){const a=n%10,b=n%100;return a===1&&b!==11?'поворот':a>=2&&a<=4&&(b<12||b>14)?'повороти':'поворотів'}
let lang='uk';
try{
  const q=new URLSearchParams(location.search).get('lang'),s=localStorage.getItem('cube-lang');
  lang=(q==='en'||q==='uk')?q:(s==='en'||s==='uk')?s:/^(uk|ru|be)/i.test(navigator.language||'')?'uk':'en';
}catch(e){}
function t(k,...a){const v=D[lang][k]??D.uk[k];return typeof v==='function'?v(...a):v}
function apply(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-t]').forEach(e=>{e.innerHTML=t(e.dataset.t)});
  document.querySelectorAll('[data-ta]').forEach(e=>{e.setAttribute('aria-label',t(e.dataset.ta));e.title=t(e.dataset.ta)});
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
  if(document.body.dataset.page)document.title=t(document.body.dataset.page);
}
function set(l){if(l===lang)return;lang=l;try{localStorage.setItem('cube-lang',l)}catch(e){}apply();dispatchEvent(new Event('langchange'))}
document.addEventListener('click',e=>{const b=e.target.closest('.lang button');if(b)set(b.dataset.l)});
return{t,set,apply,get lang(){return lang}};
})();
