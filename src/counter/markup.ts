import { CONTACT_BY } from '../contact'
import type { Copy } from '../content'
import { EXTRA_USER, PLANS } from '../plans'
import { rs } from './art'

const WHATSAPP =
  '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 1.500A11.300 11.300 0 0 0 3.300 18.600L1.800 24.300L7.700 22.800A11.300 11.300 0 1 0 13 1.500Z" fill="#fff" stroke="#08251A" stroke-width="1.800"/><path d="M9.200 7.200C8.300 7.600 7.400 8.800 7.800 10.600C8.500 13.900 11.700 17.200 15.200 18.200C17 18.600 18.300 17.700 18.600 16.600C18.800 16 18.500 15.700 18.100 15.500L16 14.400C15.600 14.200 15.200 14.300 14.900 14.700L14.300 15.500C12.700 14.900 11.300 13.500 10.700 12L11.400 11.300C11.700 11 11.800 10.600 11.700 10.200L10.900 7.900C10.600 7.100 9.900 6.900 9.200 7.200Z" fill="#08251A"/></svg>'
const ENVELOPE =
  '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M2 5H24V21H2Z" fill="#fff" stroke="#08251A" stroke-width="1.8" stroke-linejoin="round"/><path d="M2 6L13 15L24 6" fill="none" stroke="#08251A" stroke-width="1.8" stroke-linejoin="round"/></svg>'

const pair = (words: { r: string; s: string }) => `<span class="r">${words.r}</span><span class="s">${words.s}</span>`
/** {pro} becomes the price of Pro, {proUsers} its users, {extra} the price of one more user. */
const withPrices = (text: string) =>
  text.replace(/\{(\w+)\}/g, (all, name: string) => {
    if (name === 'extra') return rs(EXTRA_USER)
    const plan = PLANS.find((p) => name.startsWith(p.name.toLowerCase()))
    return plan ? (name.endsWith('Users') ? String(plan.users) : rs(plan.price)) : all
  })

/**
 * The whole page as HTML. Objects are placed in design units through CSS variables:
 * --x --y --w --hh on a computer (a drawing 1364 units wide), --mx --my --mw --mhh on a phone (390 wide).
 * Classes: r restaurant only, s shop only, nom computers only, mo phones only, dock = where the ticket stops.
 */
export function markup(t: Copy) {
  const byEmail = CONTACT_BY === 'email',
    icon = byEmail ? ENVELOPE : WHATSAPP
  const write = byEmail ? t.chat.email : t.chat.whatsapp,
    writeShort = byEmail ? t.chat.emailShort : t.chat.whatsappShort,
    open = byEmail ? t.chat.openEmail : t.chat.openWhatsapp
  const questions = t.questions.items
    .map((i) => `<details class="slip${i.only ? ' ' + i.only[0] : ''}"><summary>${i.q}</summary><p>${withPrices(i.a)}</p></details>`)
    .join('')
  const go = CONTACT_BY ? icon + (byEmail ? t.demo.goEmail : t.demo.goWhatsapp) : t.demo.go
  return /* html */ `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="bs" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter>
</defs></svg>

<div id="rail"><button id="play" type="button" aria-pressed="false" aria-label="${t.rail.playLabel}"><i></i><em>${t.rail.play}</em><span id="cap"></span></button><button class="snd nom" type="button" data-sound></button><div id="tix"></div><button class="rlink" data-go="s-plans">${t.rail.prices}</button><button class="wa" data-chat>${icon}<span class="nom">${write}</span><span class="mo">${writeShort}</span></button></div>
<p id="say" aria-hidden="true"></p>
<dialog id="chat" aria-label="${t.chat.title}"><div class="top"><span>${t.chat.title}</span><button type="button" id="chatX">${t.chat.close}</button></div><div class="bd"><div class="chips" role="group" aria-label="${t.chat.about}"></div><p class="bub" aria-live="polite"></p><button class="wa" id="chatGo" type="button">${icon}${open}</button><p class="note" aria-live="polite"></p></div></dialog>

<main id="world">

<!-- ================= first screen ================= -->
<section id="s-hero" style="--h:830;--mh:740">
  <div class="bg"></div>
  <div class="o" style="--x:60;--y:30;--w:160;--mx:16;--my:16;--mw:88"><img src="/logo.png" alt="Lokal360" style="width:100%;display:block;filter:brightness(0) invert(1)"></div>
  <div class="o on-dark" style="--x:246;--y:38;--w:420;--mx:114;--my:14;--mw:220">
    <div class="pick"><span class="nom">${t.hero.pick}</span><div class="seg" role="group" aria-label="${t.hero.pick}"><button data-trade-btn="restaurant" aria-pressed="true">${t.hero.restaurant}</button><button data-trade-btn="shop" aria-pressed="false">${t.hero.shop}</button></div></div>
  </div>
  <div class="o on-dark" style="--x:60;--y:124;--w:520;--mx:16;--my:68;--mw:362">
    <h1>${pair(t.hero.title)}</h1>
  </div>
  <button class="o lang on-dark" type="button" data-lang aria-label="${t.other.label}" lang="${t.other.short.toLowerCase()}" style="--x:1196;--y:38;--w:130;--mx:332;--my:14;--mw:46"><span class="nom">${t.other.label}</span><span class="mo">${t.other.short}</span></button>
  <div class="o on-dark" style="--x:60;--y:378;--w:430;--mx:16;--my:160;--mw:362">
    <p class="r nom">${t.hero.text.r}</p>
    <p class="s nom">${t.hero.text.s}</p>
    <p class="mo" style="font-size:15.5px;white-space:nowrap">${pair(t.hero.textPhone)}</p>
  </div>
  <div class="o art" id="lip" style="--x:580;--y:36;--w:340;--hh:156;--mx:132;--my:184;--mw:256;--mhh:80"></div>
  <div class="o front art" id="printer" style="--x:580;--y:36;--w:340;--hh:156;--mx:132;--my:184;--mw:256;--mhh:80"></div>
  <div class="o on-dark nom" style="--x:950;--y:84;--w:170;font-weight:600">${pair(t.hero.hint)}</div>
  <div id="menuItems"></div>
  <div class="o sign on-dark small" style="--x:640;--y:764;--w:300;--mx:16;--my:690;--mw:356;display:flex;align-items:center;justify-content:space-between;background:none;box-shadow:none"><span>${t.hero.sample}</span><button class="snd" type="button" data-sound="text"></button></div>
  <i class="o dock" data-d="T0" data-r="0" style="--x:750;--y:391;--mx:260;--my:440"></i>
</section>

<!-- ================= table ================= -->
<section id="s-table" style="--h:840;--mh:710" data-stop="405" data-mstop="330">
  <div class="bg"></div>
  <div class="o sign on-dark" style="--x:60;--y:130;--w:372;--mx:18;--my:30;--mw:350">
    <div class="r"><h2>${t.table.title.r}</h2><p>${t.table.text.r}</p>
      <p style="margin-top:.8em" class="nom">${t.table.colours}</p></div>
    <div class="s"><h2>${t.table.title.s}</h2><p>${t.table.text.s}</p></div>
  </div>
  <div class="o art r" id="matt" style="--x:475;--y:90;--w:620;--hh:620;--mx:-130;--my:185;--mw:430;--mhh:430"></div>
  <div class="o phone r" style="--x:655;--y:135;--w:266;--hh:500;--mx:6;--my:208;--mw:186;--mhh:380">
    <div class="scr" id="phoneScr"></div><div class="ripple" id="ripple"></div></div>
  <div class="o sign on-dark small r nom" style="--x:655;--y:692;--w:330"><span class="tape">${t.table.phone}</span><br>${t.table.phoneText}</div>
  <div class="o art s" id="scanArt" style="--x:480;--y:100;--w:480;--hh:520;--mx:-40;--my:215;--mw:290;--mhh:330"></div>
  <div class="o sign on-dark small s nom" style="--x:600;--y:665;--w:330"><span class="tape">${t.table.scanner}</span><br>${t.table.scannerText}</div>
  <i class="o dock" data-d="T1" data-r="0" style="--x:1110;--y:390;--mx:266;--my:420"></i>
  <div class="edge"></div>
  <div class="o art nom" id="towel" style="--x:1010;--y:720;--w:330;--hh:210;z-index:4"></div>
</section>

<!-- ================= kitchen / weigh ================= -->
<section id="s-kitchen" style="--h:930;--mh:790" data-stop="458" data-mstop="382">
  <div class="bg"></div><div class="lip"></div>
  <div class="o sign r" style="--x:655;--y:160;--w:640;--mx:18;--my:30;--mw:352"><h2>${t.kitchen.title}</h2><p style="max-width:33em">${t.kitchen.text}</p></div>
  <div class="o sign s" style="--x:70;--y:80;--w:470;--mx:18;--my:30;--mw:352"><h2>${t.weigh.title}</h2><p>${t.weigh.text}</p><p class="small nom" style="margin-top:.7em">${t.weigh.note}</p></div>

  <div class="o other r nom" id="oth1" style="--x:30;--y:80;--w:236;--hh:330"><b>Table 3</b>ORD-1040<br>2 Café<br>1 Gâteau patate</div>
  <div class="o other r nom" id="oth2" style="--x:-250;--y:80;--w:236;--hh:290"><b>Table 12</b>ORD-1039<br>1 Curry crevettes</div>
  <div class="o front rail art r" style="--y:60;--hh:52;--my:178;--mhh:30"></div>
  <i class="o dock r" data-d="KY" data-r="0" style="--x:440;--y:318;--mx:140;--my:382"></i>

  <div class="o tablet front r" id="ktab" style="--x:885;--y:374;--w:420;--hh:320;--mx:12;--my:322;--mw:300;--mhh:206"><div class="scr2">
    <div class="oth nom"><span>Table 3, ORD-1040</span><span>${t.ticket.ready}</span></div>
    <div class="mine"><div class="top"><b>Table 7</b><span id="ktime">0 min</span></div><div id="klines"></div><div id="kstat" style="font-weight:700;margin-top:.2em" aria-live="polite">${t.kitchen.preparing}</div></div>
    <div class="acts"><button class="btn" id="kready">${t.ticket.ready}</button><button class="btn" id="klate">${t.kitchen.whatIfLate}</button></div>
  </div></div>
  <div class="o sign small r nom" style="--x:885;--y:728;--w:250"><span class="tape">${t.kitchen.tablet}</span><br>${t.kitchen.tabletText}</div>
  <div class="o art r nom" id="wok" style="--x:20;--y:470;--w:430;--hh:430"></div>
  <div class="o art r nom" id="wokIn" style="--x:106;--y:556;--w:258;--hh:258;will-change:transform"></div>
  <button class="o bell r" id="bell" aria-label="${t.kitchen.bell}" style="--x:1170;--y:716;--w:140;--hh:140;--mx:22;--my:584;--mw:104;--mhh:104"></button>

  <div class="o art s" id="nailPile" style="--x:70;--y:430;--w:430;--hh:430;--mx:-70;--my:560;--mw:220;--mhh:220"></div>
  <div class="o tablet front s" style="--x:940;--y:90;--w:370;--hh:540;--mx:20;--my:196;--mw:350;--mhh:306"><div class="scr2">
    <div><b>${t.items.nails}</b>, Rs 180 ${t.weigh.perKg}</div><div class="amt"><span id="gOut">500 g</span><span id="gPrice">Rs 90</span></div>
    <div class="keypad" id="keypad"></div></div></div>
  <div class="o sign small s nom" style="--x:940;--y:668;--w:340"><span class="tape">${t.weigh.till}</span><br>${t.weigh.tillText}</div>
  <i class="o dock" data-d="K1" data-r="0" data-sx="715" data-sy="430" style="--x:712;--y:590;--mx:262;--my:552"></i>
</section>

<!-- ================= bill ================= -->
<section id="s-bill" style="--h:900;--mh:805" data-stop="450" data-mstop="425">
  <div class="bg"></div><div class="lip"></div>
  <div class="o sign" style="--x:712;--y:50;--w:350;--mx:18;--my:30;--mw:352">
    <h2 class="h60">${pair(t.bill.title)}</h2>
    <p class="r">${t.bill.text.r}</p>
    <p class="s">${t.bill.text.s}</p>
    <div class="seg dark r" role="group" aria-label="${t.bill.splitLabel}" style="margin-top:.6em"><button id="one" aria-pressed="true">${t.bill.one}</button><button id="two" aria-pressed="false">${t.bill.two}</button></div>
  </div>
  <div class="o till art nom" style="--x:80;--y:50;--w:560;--hh:460">
    <div class="drawer" id="drawer"></div><div class="box"></div>
    <div class="tablet tab2"><div class="scr2"><div id="tillWho"></div><div class="big" id="tillTot"></div><div id="tillPay" style="font-weight:600"></div></div></div>
  </div>
  <div class="o sign small nom" style="--x:80;--y:540;--w:560">${t.bill.drawer}</div>
  <div id="methods" role="radiogroup" aria-label="${t.bill.methodLabel}">
    <button class="o method" role="radio" data-m="cash" style="--x:70;--y:588;--w:190;--mx:10;--my:204;--mw:120"><span class="art"></span><span class="lb">${t.methods.cash}</span></button>
    <button class="o method" role="radio" data-m="card" style="--x:270;--y:588;--w:190;--mx:135;--my:204;--mw:120"><span class="art"></span><span class="lb">${t.methods.card}</span></button>
    <button class="o method r" role="radio" data-m="juice" style="--x:470;--y:588;--w:190;--mx:260;--my:204;--mw:120"><span class="art"></span><span class="lb">${t.methods.juice}</span></button>
  </div>
  <p class="o sign small nom" style="--x:80;--y:804;--w:590">${t.bill.terminal}</p>
  <div class="o mat nom" style="--x:712;--y:368;--w:320;--hh:474"></div>
  <div class="o art" id="stampTool" style="--x:842;--y:418;--w:190;--hh:130;--mx:111;--my:365;--mw:150;--mhh:104"></div>
  <div class="o art" id="ink" style="--x:1096;--y:200;--w:220;--hh:150;--mx:-40;--my:679;--mw:150;--mhh:102"></div>
  <i class="o dock" data-d="BW" data-r="0" style="--x:872;--y:600;--mx:130;--my:518"></i>
  <i class="o dock" data-d="BP" data-r="0" style="--x:1152;--y:578;--mx:266;--my:546"></i>
</section>

<!-- ================= stock ================= -->
<section id="s-stock" class="r" style="--h:880;--mh:830" data-stop="425" data-mstop="372">
  <div class="bg"></div><div class="lip"></div>
  <div class="o sign" style="--x:60;--y:58;--w:880;--mx:18;--my:26;--mw:354"><h2>${t.stock.title}</h2><p>${t.stock.text}</p></div>
  <!-- one box at a time: what left it, the dishes it became, and what never became a dish -->
  <button class="o box" id="takeOne" type="button" style="--x:60;--y:232;--w:324;--hh:300;--mx:14;--my:138;--mw:112;--mhh:87"><span class="tape" id="boxName"></span><span class="btn">${t.stock.takeOne}</span></button>
  <div id="store"><div id="dishes"></div><div id="rings"></div><div id="bits" aria-hidden="true"></div></div>
  <p class="o tally" id="tOut" style="--x:60;--y:550;--w:324;--mx:14;--my:233;--mw:112"><b></b><span></span></p>
  <p class="o tally" id="tSold" style="--x:410;--y:550;--w:290;--mx:134;--my:233;--mw:116"><b></b><span></span></p>
  <p class="o tally" id="tMiss" style="--x:726;--y:550;--w:232;--mx:258;--my:233;--mw:118" aria-live="polite"><b></b><span></span></p>
  <div id="boxes" role="group" aria-label="${t.stock.choose}"></div>
  <div class="o board art" style="--x:1010;--y:54;--w:330;--hh:500;--mx:170;--my:304;--mw:206;--mhh:396"></div>
  <div class="o art front" id="clipS" style="--x:1105;--y:38;--w:140;--hh:64;--mx:228;--my:292;--mw:90;--mhh:42"></div>
  <i class="o dock" data-d="S" data-r="0" style="--x:1175;--y:305;--mx:273;--my:540"></i>
</section>

<!-- ================= books ================= -->
<section id="s-books" style="--h:900;--mh:900" data-stop="425" data-mstop="490">
  <div class="bg"></div><div id="lamp"></div>
  <div class="o sign on-dark" style="--x:60;--y:44;--w:840;--mx:18;--my:30;--mw:352"><h2>${t.books.title}</h2><p style="max-width:38em"><span class="nom">${t.books.lead} </span>${pair(t.books.text)}</p></div>
  <div class="o ledger" style="--x:78;--y:246;--w:820;--hh:560;--mx:20;--my:164;--mw:350;--mhh:672"><div class="cover"></div>
    <div class="page l"></div>
    <div class="page rr"><h3>${t.books.today}</h3><div id="salesRows"></div><div class="r0 sum"><span>${t.ticket.total}</span><span id="dayTot"></span></div><div class="r0 mo" style="font-weight:700"><span>${t.books.profitWeek}</span><span id="plP2"></span></div><div class="week" id="week" aria-hidden="true"></div></div></div>
  <div class="o art front" id="clipA" style="--x:210;--y:216;--w:140;--hh:64;--mx:150;--my:408;--mw:90;--mhh:42"></div>
  <div class="o laptop nom" style="--x:975;--y:120;--w:330;--hh:480"><div class="lid2"><div><b>${t.books.week}</b><p><span>${t.books.sales}</span><span id="plS"></span></p><p><span>${t.books.purchases}</span><span>38,200</span></p><p><span>${t.books.expenses}</span><span>21,500</span></p><p><b>${t.books.profit}</b><b id="plP"></b></p></div></div><div class="base"><div class="keys"></div><div class="pad" style="min-height:0"></div></div></div>
  <div class="o sign on-dark small nom" style="--x:975;--y:660;--w:320"><span class="tape">${t.books.office}</span><br>${t.books.officeText}</div>
  <i class="o dock" data-d="A" data-r="0" style="--x:280;--y:484;--mx:195;--my:616"></i>
</section>

<!-- ================= plans ================= -->
<section id="s-plans">
  <div class="bg"></div>
  <div class="in on-dark">
    <h2>${t.plans.title}</h2>
    <p>${t.plans.text}</p>
    <div class="leaves" id="leaves"></div>
    <div id="priceRow"><strong id="priceNow" aria-live="polite"></strong><button class="btn" data-go="s-demo" id="planGo"></button>
      <p class="small">${t.plans.hardware}</p></div>
    <div class="people"><div><h3 id="crewQ">${t.people.title}</h3><div class="step" role="group" aria-labelledby="crewQ"><button type="button" id="less" aria-label="${t.people.less}">&minus;</button><output id="crewN"></output><button type="button" id="more" aria-label="${t.people.more}">+</button></div></div>
      <ul class="row" id="crew" aria-hidden="true"></ul><p id="crewSay" aria-live="polite"></p></div>
  </div>
</section>

<!-- ================= hardware ================= -->
<section id="s-gear">
  <div class="bg"></div>
  <div class="in"><h2>${t.gear.title}</h2><p>${t.gear.text}</p>
    <div class="gears" id="gears"></div>
    <div class="gearEnd"><button class="btn" data-go="s-demo" id="gearGo"></button><p class="small">${t.gear.soon}</p></div></div>
</section>

<!-- ================= questions ================= -->
<section id="s-questions">
  <div class="bg"></div>
  <div class="in">
    <h2 class="on-dark">${t.questions.title}</h2>
    <div class="slips">${questions}</div>
  </div>
</section>

<!-- ================= demo ================= -->
<section id="s-demo">
  <div class="bg"></div>
  <div class="o art nom" id="d1" style="--x:90;--y:450;--w:170;--hh:170"></div><div class="o art nom" id="d2" style="--x:280;--y:430;--w:230;--hh:230"></div>
  <div class="in">
    <div class="on-dark"><h2>${pair(t.demo.title)}</h2><p style="max-width:25em;margin-bottom:1em">${t.demo.text}</p><button class="wa" data-chat>${icon}${write}</button></div>
    <div class="pad" id="pad"><div class="leafp p"></div>
      <div class="leafp y"><div class="ins copy" id="copyOut" tabindex="-1" hidden>
        <div class="top"><i role="img" aria-label="Lokal360"></i></div><span class="mark" aria-hidden="true">${t.ticket.ready}</span>
        <h3>${t.demo.callMe}</h3><p class="who" id="cName"></p><dl id="cLines"></dl>
        <p class="proto" id="cNote">${t.demo.sent}</p>
        <div class="acts2"><button class="btn" id="openAgain" type="button">${open}</button><button class="plain" id="again" type="button">${t.demo.again}</button></div></div></div>
      <form class="leafp w" id="form" novalidate><div class="ins">
        <div class="top"><i role="img" aria-label="Lokal360"></i><button class="planb" type="button" data-go="s-plans" aria-label="${t.demo.changePlan}">${t.demo.plan}<b id="fPlan"></b></button></div>
        <div class="lines">
          <label class="fld"><span>${t.demo.name}</span><input name="name" autocomplete="name" autocapitalize="words" enterkeyhint="next" aria-describedby="eName"><svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13L9.500 19.500L21 5"/></svg><p class="err" id="eName"></p></label>
          <label class="fld"><span>${t.demo.yourPhone}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="done" aria-describedby="ePhone"><svg class="ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13L9.500 19.500L21 5"/></svg><p class="err" id="ePhone"></p></label>
        </div>
        <fieldset class="ask"><legend>${t.demo.type}</legend><div class="opts" id="oType"></div></fieldset>
        <fieldset class="ask"><legend>${t.demo.need}</legend><div class="opts long" id="oNeed"></div></fieldset>
        <button class="btn go" type="submit">${go}</button>
        <p class="hint" id="hint" role="status"></p></div></form>
      <div class="staple"></div>
    </div>
  </div>
</section>
<footer><div class="in"><img src="/logo.png" alt="Lokal360"><span>${t.footer.text}</span><nav aria-label="${t.footer.more}"><a href="/about.html">${t.footer.about}</a><a href="/privacy.html">${t.footer.privacy}</a><a href="/terms.html">${t.footer.terms}</a></nav><button data-go="s-hero">${t.footer.back}</button></div></footer>

<div id="plies"></div>
<p class="vh" id="live" aria-live="polite"></p>`
}
