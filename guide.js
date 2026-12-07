// Beginner guide: text in UA / EN + live 3D illustrations
{
const t=I18N.t,{applySeq,apply,split,isSolved,fpos}=CUBE;
const GS=CUBE_SOLVED_GS,D=[-26,-34],BOT=[30,-34],TOPV=[-58,-34];
const typ=p=>Math.abs(p[0])+Math.abs(p[1])+Math.abs(p[2]);
const mask=(net,keep)=>net.map((c,i)=>{const{p,n}=fpos(i);return keep(p,n)?c:''});
const inv=s=>split(s).reverse().map(m=>m[0]+(m[1]==='2'?'2':m[1]==="'"?'':"'")).join(' ');
const topMask=(net,keep)=>mask(net,(p)=>p[1]<=0||typ(p)===1||(keep&&p.join()===keep.join()));

// stage goals
const GOAL=[
  [mask(GS,p=>typ(p)===1||(p[1]===-1&&typ(p)===2)),BOT],
  [mask(GS,p=>typ(p)===1||p[1]===-1),BOT],
  [mask(GS,p=>typ(p)===1||p[1]<=0),D],
  [mask(GS,(p,n)=>typ(p)===1||p[1]<=0||(p[1]===1&&typ(p)===2&&n[1]===1)),D],
  [mask(GS,p=>typ(p)===1||p[1]<=0||(p[1]===1&&typ(p)===2)),D],
  [applySeq(GS,"R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'"),D],
  [GS,D]
];
const DAISY=GS.map((c,i)=>{const{p,n}=fpos(i);if(typ(p)===1)return c;if(n[1]===1&&typ(p)===2)return'W';return''});

// algorithm players: start state + moves
const RIGHT="U R U' R' U' F' U F",LEFT="U' L' U L U F U' F'",YC="F R U R' U' F'",SU="R U R' U R U2 R' U",NK="U R U' L' U R' U' L";
function stage7(){
  const s7=apply(GS,'z2'),c=applySeq(s7,"R U R' U' R U R' U' D R U R' U' R U R' U' R U R' U' R U R' U' D'");
  let st=c;const out=[],Zc=st[31];
  // index 29 = the down-facing sticker of the front-right-bottom corner
  for(let g=0;g<4;g++){
    const d=['','D','D2',"D'"].find(m=>(m?apply(st,m):st)[29]!==Zc);
    if(d===undefined)break;
    if(d){out.push(d);st=apply(st,d)}
    let n=0;while(st[29]!==Zc&&n<6){out.push("R","U","R'","U'");st=applySeq(st,"R U R' U'");n++}
  }
  const f=['','D','D2',"D'"].find(m=>isSolved(m?apply(st,m):st));if(f)out.push(f);
  return[c,out.join(' ')];
}
const [S7,Q7]=stage7();
const ALG={
  pif:[GS,"R U R' U'"],
  right:[topMask(applySeq(GS,inv(RIGHT)),[0,1,1]),RIGHT],
  left:[topMask(applySeq(GS,inv(LEFT)),[0,1,1]),LEFT],
  ycross:[mask(applySeq(GS,inv(YC)),(p,n)=>p[1]<=0||typ(p)===1||n[1]===1&&typ(p)===2),YC],
  sune:[mask(applySeq(GS,inv(SU)),p=>p[1]<=0||typ(p)<=2),SU],
  nik:[applySeq(GS,inv(NK)),NK],
  pif7:[S7,Q7]
};

const C=s=>`<code class="a">${s}</code>`;
const TXT={
uk:`
<header class="ghero">
  <h1>Як зібрати кубик Рубика</h1>
  <p class="lead">Гайд для новачків. Без складних формул: 7 етапів, і на кожному один короткий алгоритм. Головний — <b>пиф-паф</b>, він знадобиться двічі.</p>
  <p><a class="btn pri" href="index.html">Відкрити розв'язувач</a> <span class="mut">Застрягнеш — розфарбуй свій кубик, і сайт покаже кожен крок цим самим методом.</span></p>
</header>
[[overview]]
<section id="basics">
<h2>Перш ніж почати</h2>
<p>Кубик складається з трьох видів деталей:</p>
<ul><li><b>центр</b> — 1 колір, ніколи не міняє місце;</li><li><b>ребро</b> — 2 кольори, між двома центрами;</li><li><b>кут</b> — 3 кольори, на розі.</li></ul>
<p>Центри завжди стоять навпроти одне одного: білий — жовтий, зелений — синій, червоний — помаранчевий. Тому колір грані — це колір її центру.</p>
<h3>Як читати ходи</h3>
<p>Кожна буква — це грань, яку треба повернути на чверть оберту <b>за годинниковою стрілкою, якщо дивитися прямо на неї</b>.</p>
<div class="tbl"><table><thead><tr><th>Буква</th><th>Грань</th><th>Як це виглядає</th></tr></thead><tbody>
<tr><td>${C('R')}</td><td>права</td><td>права сторона їде вгору</td></tr>
<tr><td>${C('L')}</td><td>ліва</td><td>ліва сторона їде вниз</td></tr>
<tr><td>${C('U')}</td><td>верх</td><td>верх їде ліворуч</td></tr>
<tr><td>${C('D')}</td><td>низ</td><td>низ їде праворуч</td></tr>
<tr><td>${C('F')}</td><td>передня</td><td>крутиш як кермо праворуч</td></tr>
<tr><td>${C('B')}</td><td>задня</td><td>верхній ряд їде ліворуч</td></tr>
</tbody></table></div>
<p>${C("R'")} з рискою — те саме, але <b>проти</b> годинникової стрілки. ${C('R2')} — двічі, на пів оберту.</p>
[[notation]]
<p class="tip">Поки робиш алгоритм, не повертай кубик у руках: передня грань весь час дивиться на тебе.</p>
<h3>Пиф-паф</h3>
<p>${C("R U R' U'")} — права вгору, верх ліворуч, права вниз, верх праворуч. Потренуй його, поки руки не почнуть робити його самі. 6 пиф-пафів підряд повертають кубик у той самий стан — так легко перевірити себе.</p>
[[alg:pif]]
</section>

<section id="s1">
<h2><span class="n">1</span>Білий хрест</h2>
[[goal:0]]
<p><b>Мета:</b> знизу білий хрест, і другий колір кожного ребра збігається з центром збоку.</p>
<p>Тримай кубик <b>жовтим центром угору</b> — так буде аж до етапу 7.</p>
<h3>Крок А — ромашка</h3>
[[daisy]]
<p>Збери навколо жовтого центру 4 білі ребра білою наліпкою вгору. Вийде квітка: жовта серединка і 4 білі пелюстки.</p>
<p>Формул тут немає: знаходиш біле ребро і повертаєш грані, щоб воно піднялося нагору білим угору. Перш ніж піднімати нове ребро, поверни верх (${C('U')}), щоб не збити вже готову пелюстку.</p>
<h3>Крок Б — пелюстки вниз</h3>
<ol><li>Глянь на бічний колір будь-якої пелюстки.</li><li>Крути верх (${C('U')}), поки цей колір не стане над центром такого ж кольору.</li><li>Поверни цю грань двічі (наприклад, ${C('F2')}). Пелюстка опуститься вниз до білого центру.</li><li>Повтори для всіх 4 пелюсток.</li></ol>
<p class="tip">Перевір: глянь на кубик знизу. Там білий хрест, а бічні кольори ребер збігаються з центрами.</p>
</section>

<section id="s2">
<h2><span class="n">2</span>Білі кути — пиф-паф</h2>
[[goal:1]]
<p><b>Мета:</b> нижній шар зібраний повністю: білий низ і рівні смужки внизу кожної бічної грані.</p>
<ol>
<li>Знайди у верхньому шарі кут з білою наліпкою. Два інші його кольори — адреса. Наприклад, біло-зелено-червоний кут має стати внизу між зеленим і червоним центрами.</li>
<li>Поверни весь кубик так, щоб це місце (гніздо) було <b>спереду праворуч унизу</b>. Жовтий центр лишається вгорі.</li>
<li>Крути верх (${C('U')}), поки кут не стане прямо над гніздом.</li>
<li>Роби пиф-паф ${C("R U R' U'")} знову і знову, поки кут не сяде на місце білим униз. Вийде 1, 3 або 5 разів.</li>
<li>Повтори для решти кутів.</li>
</ol>
<p class="tip">Білий кут застряг унизу не на своєму місці? Постав його спереду праворуч і зроби пиф-паф 1 раз — він вискочить нагору. Білий хрест від пиф-пафу не ламається.</p>
</section>

<section id="s3">
<h2><span class="n">3</span>Другий шар</h2>
[[goal:2]]
<p><b>Мета:</b> два нижні шари зібрані.</p>
<ol>
<li>Знайди у верхньому шарі ребро, на якому немає жовтого кольору.</li>
<li>Крути верх (${C('U')}), поки передня наліпка ребра не збіжиться з центром під нею. Вийде вертикальна смужка одного кольору.</li>
<li>Глянь на верхню наліпку ребра: її колір підкаже, куди ребро має їхати — до центру праворуч чи ліворуч.</li>
</ol>
<h3>Праворуч ${C("U R U' R' U' F' U F")}</h3>
[[alg:right]]
<h3>Ліворуч ${C("U' L' U L U F U' F'")}</h3>
<p>Дзеркальна копія: замість R — L, і всі напрямки навпаки.</p>
[[alg:left]]
<p class="tip">Ребро застрягло в середньому шарі неправильно? Постав його спереду праворуч і зроби «праворуч» один раз — воно вискочить нагору.</p>
</section>

<section id="s4">
<h2><span class="n">4</span>Жовтий хрест</h2>
[[goal:3]]
<p><b>Мета:</b> зверху жовтий хрест. Кути поки не важливі, дивимося тільки на ребра.</p>
<p>Алгоритм: ${C("F R U R' U' F'")} — тобто F, пиф-паф, F'.</p>
<div class="tbl"><table><thead><tr><th>Що бачиш зверху</th><th>Що робити</th></tr></thead><tbody>
<tr><td>Точка: жовтий лише центр</td><td>Алгоритм 1 раз — з'явиться куточок</td></tr>
<tr><td>Куточок із 3 жовтих</td><td>Поверни верх, щоб куточок дивився назад і ліворуч, і зроби алгоритм — вийде паличка</td></tr>
<tr><td>Паличка з 3 жовтих</td><td>Постав її горизонтально, зліва направо, і зроби алгоритм — вийде хрест</td></tr>
<tr><td>Хрест</td><td>Готово, переходь далі</td></tr>
</tbody></table></div>
[[alg:ycross]]
</section>

<section id="s5">
<h2><span class="n">5</span>Ребра хреста на свої місця</h2>
[[goal:4]]
<p><b>Мета:</b> бічні кольори всіх чотирьох ребер хреста збігаються з центрами під ними.</p>
<p>Алгоритм: ${C("R U R' U R U2 R' U")}</p>
<ol>
<li>Крути верх, поки щонайменше 2 ребра не збіжаться зі своїми центрами. Збіглися всі 4 — етап готовий.</li>
<li><b>Правильні ребра поруч:</b> поверни весь кубик так, щоб вони були ззаду і справа, і зроби алгоритм.</li>
<li><b>Правильні ребра навпроти:</b> зроби алгоритм 1 раз, знову підкрути верх — тепер це пункт 2.</li>
</ol>
[[alg:sune]]
</section>

<section id="s6">
<h2><span class="n">6</span>Жовті кути на свої місця</h2>
[[goal:5]]
<p><b>Мета:</b> кожен жовтий кут стоїть між своїми центрами. Він може бути розвернутий жовтим убік — це не страшно, головне, щоб три його кольори збігалися з трьома центрами навколо.</p>
<p>Алгоритм: ${C("U R U' L' U R' U' L")}. Він переставляє по колу три кути, а кут спереду праворуч угорі не чіпає.</p>
<ol>
<li>Знайди кут, який уже стоїть на своєму місці.</li>
<li>Поверни весь кубик так, щоб цей кут був спереду праворуч угорі.</li>
<li>Зроби алгоритм 1 або 2 рази, поки всі кути не стануть на свої місця.</li>
</ol>
<p class="tip">Жоден кут не стоїть на місці? Зроби алгоритм 1 раз з будь-якого положення — після цього один кут стане на місце.</p>
[[alg:nik]]
</section>

<section id="s7">
<h2><span class="n">7</span>Розвертаємо кути — знову пиф-паф</h2>
[[goal:6]]
<p><b>Мета:</b> кубик зібраний.</p>
<ol>
<li>Переверни кубик <b>жовтим униз</b>, як кермо: передня грань лишається до тебе.</li>
<li>Поверни кубик так, щоб нижній кут з жовтим убік був <b>спереду праворуч унизу</b>. Далі весь кубик у руках більше не повертай.</li>
<li>Роби пиф-паф ${C("R U R' U'")}, поки жовтий цього кута не подивиться вниз. Це 2 або 4 рази.</li>
<li>Поверни <b>тільки низ</b> (${C('D')}), щоб на те саме місце прийшов наступний кут з жовтим убік, і знову пиф-паф.</li>
<li>Коли всі жовті наліпки дивляться вниз, підкрути низ, щоб усе зійшлося. Готово!</li>
</ol>
<p class="tip"><b>Не лякайся:</b> посередині верхні шари виглядатимуть зіпсованими. Коли розвернеш усі кути, вони самі стануть на місце. Головне — не зупинятися і між кутами крутити тільки низ.</p>
[[alg:pif7]]
</section>

<section id="cheat">
<h2>Шпаргалка</h2>
<div class="tbl"><table><thead><tr><th>Етап</th><th>Що робимо</th><th>Алгоритм</th></tr></thead><tbody>
<tr><td>1</td><td>Ромашка, потім пелюстки вниз</td><td>${C('F2')}</td></tr>
<tr><td>2</td><td>Білий кут над гніздом спереду праворуч</td><td>${C("R U R' U'")} 1, 3 або 5 разів</td></tr>
<tr><td>3</td><td>Ребро другого шару праворуч</td><td>${C("U R U' R' U' F' U F")}</td></tr>
<tr><td>3</td><td>Ребро другого шару ліворуч</td><td>${C("U' L' U L U F U' F'")}</td></tr>
<tr><td>4</td><td>Жовтий хрест</td><td>${C("F R U R' U' F'")}</td></tr>
<tr><td>5</td><td>Правильні ребра ззаду і справа</td><td>${C("R U R' U R U2 R' U")}</td></tr>
<tr><td>6</td><td>Правильний кут спереду праворуч</td><td>${C("U R U' L' U R' U' L")}</td></tr>
<tr><td>7</td><td>Жовтим униз, кут спереду праворуч, між кутами тільки ${C('D')}</td><td>${C("R U R' U'")} 2 або 4 рази</td></tr>
</tbody></table></div>
<h3>Якщо щось пішло не так</h3>
<ul>
<li>Збився посередині алгоритму — не страшно. Повернися до етапу, який ще цілий, і продовжуй звідти.</li>
<li>Кубик зовсім розсипався — розфарбуй його в <a href="index.html">розв'язувачі</a>: режим «Вчитися пошарово» покаже ті самі етапи зі стрілками.</li>
<li>Швидкість не важлива. Спочатку збирай повільно, дивлячись у шпаргалку. За 5–10 спроб алгоритми запам'ятаються самі.</li>
</ul>
</section>`,
en:`
<header class="ghero">
  <h1>How to solve a Rubik's Cube</h1>
  <p class="lead">A beginner guide. No scary formulas: 7 stages, with one short algorithm each. The key one is the <b>sexy move</b>, and you'll use it twice.</p>
  <p><a class="btn pri" href="index.html">Open the solver</a> <span class="mut">Stuck? Paint your cube there and the site shows every step with this same method.</span></p>
</header>
[[overview]]
<section id="basics">
<h2>Before you start</h2>
<p>The cube has three kinds of pieces:</p>
<ul><li><b>centre</b> — 1 colour, never moves;</li><li><b>edge</b> — 2 colours, between two centres;</li><li><b>corner</b> — 3 colours.</li></ul>
<p>Centres always sit opposite each other: white–yellow, green–blue, red–orange. So a face's colour is the colour of its centre.</p>
<h3>Reading moves</h3>
<p>Each letter is a face to turn a quarter turn <b>clockwise, as if you look straight at that face</b>.</p>
<div class="tbl"><table><thead><tr><th>Letter</th><th>Face</th><th>What it looks like</th></tr></thead><tbody>
<tr><td>${C('R')}</td><td>right</td><td>right side goes up</td></tr>
<tr><td>${C('L')}</td><td>left</td><td>left side goes down</td></tr>
<tr><td>${C('U')}</td><td>up (top)</td><td>top goes left</td></tr>
<tr><td>${C('D')}</td><td>down (bottom)</td><td>bottom goes right</td></tr>
<tr><td>${C('F')}</td><td>front</td><td>turn it like a steering wheel to the right</td></tr>
<tr><td>${C('B')}</td><td>back</td><td>top row goes left</td></tr>
</tbody></table></div>
<p>${C("R'")} with a prime means the same face <b>counter-clockwise</b>. ${C('R2')} means twice, a half turn.</p>
[[notation]]
<p class="tip">While doing an algorithm, don't turn the cube in your hands: the front face keeps facing you.</p>
<h3>The sexy move</h3>
<p>${C("R U R' U'")} — right up, top left, right down, top right. Practise until your hands do it on their own. Six in a row bring the cube back to where it was, an easy way to check yourself.</p>
[[alg:pif]]
</section>

<section id="s1">
<h2><span class="n">1</span>White cross</h2>
[[goal:0]]
<p><b>Goal:</b> a white cross on the bottom, with each edge's other colour matching the side centre.</p>
<p>Hold the cube <b>with the yellow centre on top</b>, and keep it that way until stage 7.</p>
<h3>Step A — the daisy</h3>
[[daisy]]
<p>Gather 4 white edges around the yellow centre, white sticker up. You get a flower: a yellow middle and 4 white petals.</p>
<p>No formulas here: find a white edge and turn faces until it pops up, white side up. Before raising a new edge, turn the top (${C('U')}) so you don't knock off a petal that is already there.</p>
<h3>Step B — petals down</h3>
<ol><li>Look at the side colour of any petal.</li><li>Turn the top (${C('U')}) until that colour sits above the centre of the same colour.</li><li>Turn that face twice (for example ${C('F2')}). The petal drops down to the white centre.</li><li>Repeat for all 4 petals.</li></ol>
<p class="tip">Check: look at the bottom. There is a white cross, and the side colours of the edges match the centres.</p>
</section>

<section id="s2">
<h2><span class="n">2</span>White corners — sexy move</h2>
[[goal:1]]
<p><b>Goal:</b> the whole bottom layer: a white bottom and a clean stripe along the bottom of every side.</p>
<ol>
<li>Find a top-layer corner with a white sticker. Its other two colours are its address: a white-green-red corner belongs at the bottom between the green and red centres.</li>
<li>Turn the whole cube so that spot (the slot) is <b>front-right-bottom</b>. Yellow stays on top.</li>
<li>Turn the top (${C('U')}) until the corner is right above the slot.</li>
<li>Do the sexy move ${C("R U R' U'")} again and again until the corner drops in, white down. It takes 1, 3 or 5 times.</li>
<li>Repeat for the other corners.</li>
</ol>
<p class="tip">A white corner stuck in the wrong bottom spot? Put it front-right and do one sexy move: it pops up to the top. The sexy move doesn't break the white cross.</p>
</section>

<section id="s3">
<h2><span class="n">3</span>Second layer</h2>
[[goal:2]]
<p><b>Goal:</b> the two bottom layers are done.</p>
<ol>
<li>Find a top-layer edge with no yellow on it.</li>
<li>Turn the top (${C('U')}) until the edge's front sticker matches the centre below it. You'll see a vertical stripe of one colour.</li>
<li>Look at the edge's top sticker: its colour tells you where the edge goes, to the centre on the right or on the left.</li>
</ol>
<h3>To the right ${C("U R U' R' U' F' U F")}</h3>
[[alg:right]]
<h3>To the left ${C("U' L' U L U F U' F'")}</h3>
<p>The mirror image: L instead of R, and every direction flipped.</p>
[[alg:left]]
<p class="tip">An edge stuck the wrong way in the middle layer? Put it front-right and do “to the right” once: it pops up to the top.</p>
</section>

<section id="s4">
<h2><span class="n">4</span>Yellow cross</h2>
[[goal:3]]
<p><b>Goal:</b> a yellow cross on top. Ignore the corners for now, look only at the edges.</p>
<p>Algorithm: ${C("F R U R' U' F'")} — F, sexy move, F'.</p>
<div class="tbl"><table><thead><tr><th>What you see on top</th><th>What to do</th></tr></thead><tbody>
<tr><td>Dot: only the centre is yellow</td><td>Do the algorithm once — you get an L</td></tr>
<tr><td>L shape of 3 yellows</td><td>Turn the top so the L points back and left, then do the algorithm — you get a line</td></tr>
<tr><td>Line of 3 yellows</td><td>Turn it horizontal, left to right, then do the algorithm — you get the cross</td></tr>
<tr><td>Cross</td><td>Done, move on</td></tr>
</tbody></table></div>
[[alg:ycross]]
</section>

<section id="s5">
<h2><span class="n">5</span>Cross edges into place</h2>
[[goal:4]]
<p><b>Goal:</b> the side colours of all four cross edges match the centres below them.</p>
<p>Algorithm: ${C("R U R' U R U2 R' U")}</p>
<ol>
<li>Turn the top until at least 2 edges match their centres. All 4 match — this stage is done.</li>
<li><b>The matching edges are next to each other:</b> turn the whole cube so they are at the back and on the right, then do the algorithm.</li>
<li><b>The matching edges are opposite:</b> do the algorithm once, turn the top again — now it's case 2.</li>
</ol>
[[alg:sune]]
</section>

<section id="s6">
<h2><span class="n">6</span>Yellow corners into place</h2>
[[goal:5]]
<p><b>Goal:</b> every yellow corner sits between its own centres. It may be twisted with yellow facing sideways — that's fine, as long as its three colours match the three centres around it.</p>
<p>Algorithm: ${C("U R U' L' U R' U' L")}. It cycles three corners and leaves the front-right-top corner alone.</p>
<ol>
<li>Find a corner that is already in its place.</li>
<li>Turn the whole cube so that corner is front-right-top.</li>
<li>Do the algorithm 1 or 2 times until all corners are in place.</li>
</ol>
<p class="tip">No corner is in place? Do the algorithm once from any position, and one corner will land in place.</p>
[[alg:nik]]
</section>

<section id="s7">
<h2><span class="n">7</span>Twist the corners — sexy move again</h2>
[[goal:6]]
<p><b>Goal:</b> a solved cube.</p>
<ol>
<li>Flip the cube <b>yellow side down</b>, like a steering wheel: the front face stays facing you.</li>
<li>Turn the cube so a bottom corner with yellow facing sideways is <b>front-right-bottom</b>. From now on, don't turn the whole cube.</li>
<li>Do the sexy move ${C("R U R' U'")} until that corner's yellow faces down. It takes 2 or 4 times.</li>
<li>Turn <b>only the bottom</b> (${C('D')}) to bring the next sideways-yellow corner to the same spot, and do the sexy move again.</li>
<li>When every yellow sticker faces down, turn the bottom so everything lines up. Done!</li>
</ol>
<p class="tip"><b>Don't panic:</b> halfway through, the upper layers will look scrambled. Once every corner is twisted right, they snap back. Just don't stop, and between corners turn only the bottom.</p>
[[alg:pif7]]
</section>

<section id="cheat">
<h2>Cheat sheet</h2>
<div class="tbl"><table><thead><tr><th>Stage</th><th>What we do</th><th>Algorithm</th></tr></thead><tbody>
<tr><td>1</td><td>Daisy, then petals down</td><td>${C('F2')}</td></tr>
<tr><td>2</td><td>White corner above the front-right slot</td><td>${C("R U R' U'")} 1, 3 or 5 times</td></tr>
<tr><td>3</td><td>Second-layer edge to the right</td><td>${C("U R U' R' U' F' U F")}</td></tr>
<tr><td>3</td><td>Second-layer edge to the left</td><td>${C("U' L' U L U F U' F'")}</td></tr>
<tr><td>4</td><td>Yellow cross</td><td>${C("F R U R' U' F'")}</td></tr>
<tr><td>5</td><td>Matching edges at the back and right</td><td>${C("R U R' U R U2 R' U")}</td></tr>
<tr><td>6</td><td>Correct corner front-right</td><td>${C("U R U' L' U R' U' L")}</td></tr>
<tr><td>7</td><td>Yellow down, corner front-right, only ${C('D')} between corners</td><td>${C("R U R' U'")} 2 or 4 times</td></tr>
</tbody></table></div>
<h3>If something goes wrong</h3>
<ul>
<li>Lost track in the middle of an algorithm? No problem. Go back to the last stage that is still intact and carry on from there.</li>
<li>The cube fell apart completely? Paint it in the <a href="index.html">solver</a>: “Learn layer by layer” shows these same stages with arrows.</li>
<li>Speed doesn't matter. Solve slowly at first, peeking at the cheat sheet. After 5–10 solves the algorithms stick on their own.</li>
</ul>
</section>`
};

const root=document.getElementById('guide');
function render(){
  const L=I18N.lang;
  let h=TXT[L];
  h=h.replace('[[overview]]',`<div class="ovw">${GOAL.map((g,i)=>`<figure><div class="gcx" data-goal="${i}"></div><figcaption><b>${t('stage')} ${i+1}</b>${t('ov')[i]}</figcaption></figure>`).join('')}</div>`);
  h=h.replace(/\[\[goal:(\d)\]\]/g,(_,i)=>`<figure class="goal"><div class="gcx" data-goal="${i}"></div><figcaption>${t('goal')}</figcaption></figure>`);
  h=h.replace('[[daisy]]','<figure class="goal"><div class="gcx" data-daisy="1"></div></figure>');
  h=h.replace('[[notation]]',`<div class="player nota"><div class="pl-cube"></div><div class="pl-side"><p class="mut">${t('pTry')}</p><div class="nbtn">${['R','L','U','D','F','B'].flatMap(f=>[f,f+"'",f+'2']).map(m=>`<button data-m="${m}">${m}</button>`).join('')}</div><p class="ndesc"></p></div></div>`);
  h=h.replace(/\[\[alg:(\w+)\]\]/g,(_,k)=>`<div class="player" data-alg="${k}"><div class="pl-cube"></div><div class="pl-side"><div class="pl-seq"></div><div class="pl-ctl"><button class="btn" data-a="reset">⟲ ${t('pReset')}</button><button class="btn" data-a="prev">◀ ${t('pPrev')}</button><button class="btn pri" data-a="next">${t('pNext')} ▶</button><button class="btn" data-a="play">${t('pPlay')}</button></div><p class="ndesc"></p></div></div>`);
  root.innerHTML=h;
  root.querySelectorAll('[data-goal]').forEach(el=>{const[g,v]=GOAL[+el.dataset.goal];new CubeView(el,{net:g,vx:v[0],vy:v[1],max:40})});
  root.querySelectorAll('[data-daisy]').forEach(el=>new CubeView(el,{net:DAISY,vx:TOPV[0],vy:TOPV[1],max:40}));
  root.querySelectorAll('.player[data-alg]').forEach(mountAlg);
  root.querySelectorAll('.player.nota').forEach(mountNota);
}
const desc=m=>{return `<b>${m}</b> — ${t('turn',m[0],'W',m.slice(1)).replace(/\s*\([^)]*\)/,'')}`};
function mountAlg(el){
  const [startNet,seq]=ALG[el.dataset.alg],moves=split(seq);
  const v=new CubeView(el.querySelector('.pl-cube'),{net:startNet,max:52});
  let i=0,busy=false,playing=false;
  const seqEl=el.querySelector('.pl-seq'),dEl=el.querySelector('.ndesc');
  seqEl.innerHTML=moves.map((m,k)=>`<button class="chip" data-k="${k}">${m}</button>`).join('');
  const show=()=>{
    seqEl.querySelectorAll('.chip').forEach((c,k)=>{c.classList.toggle('done',k<i);c.classList.toggle('cur',k===i)});
    el.querySelector('[data-a=prev]').disabled=i===0;el.querySelector('[data-a=next]').disabled=i>=moves.length;
    el.querySelector('[data-a=play]').textContent=playing?t('bPause'):t('pPlay');
    dEl.innerHTML=i<moves.length?desc(moves[i]):'✓';
    if(!busy)v.drawArrows(i<moves.length?moves[i]:null);
  };
  const next=async()=>{if(busy||i>=moves.length)return;busy=true;v.drawArrows(null);await v.animMove(moves[i]);i++;busy=false;show()};
  const prev=async()=>{if(busy||i===0)return;busy=true;v.drawArrows(null);const m=moves[i-1];await v.animMove(m[0]+(m[1]==='2'?'2':m[1]==="'"?'':"'"));i--;busy=false;show()};
  const jump=k=>{if(busy)return;playing=false;v.build(startNet);moves.slice(0,k).forEach(m=>v.applyMove(m));v.renderAll();i=k;show()};
  const play=async()=>{if(playing){playing=false;show();return}if(i>=moves.length)jump(0);playing=true;show();while(playing&&i<moves.length){await next();await new Promise(r=>setTimeout(r,280))}playing=false;show()};
  el.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.k)return jump(+b.dataset.k);
    ({reset:()=>jump(0),prev,next,play})[b.dataset.a]?.();
  });
  show();
}
function mountNota(el){
  const v=new CubeView(el.querySelector('.pl-cube'),{net:GS,max:52});let busy=false;
  const dEl=el.querySelector('.ndesc');
  el.addEventListener('click',async e=>{
    const b=e.target.closest('button[data-m]');if(!b||busy)return;busy=true;const m=b.dataset.m;
    dEl.innerHTML=desc(m);v.drawArrows(m);await new Promise(r=>setTimeout(r,550));v.drawArrows(null);await v.animMove(m);busy=false;
  });
}
I18N.apply();render();
addEventListener('langchange',render);
}
