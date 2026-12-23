/* Order ahead: every choice changes the real footage on screen; the name is written on the shop's own paper cup. */
window.FEATURE = (() => {
 const D = { v60: ['V60', 'V60', 'v60', 'filter', 3.5], flat: ['Flat white', 'فلات وايت', 'latte', 'espresso', 2], esp: ['Espresso', 'إسبريسو', 'espresso', 'espresso', 1], iced: ['Iced latte', 'لاتيه مثلج', 'iced', 'iced', 2], matcha: ['Matcha', 'ماتشا', 'matcha', 'iced', 2.5] };
 const R = { light: ['Light, fruity', 'فاتح وفاكهي'], mid: ['Medium, nutty', 'وسط بنكهة المكسرات'], dark: ['Dark, cocoa', 'داكن بنكهة الكاكاو'] }, M = { milk: ['Whole milk', 'حليب كامل'], oat: ['Oat', 'شوفان'], none: ['No milk', 'بدون حليب'] }, S = { 0: ['No sugar', 'بدون سكر'], 1: ['One', 'واحدة'], 2: ['Two', 'اثنتان'] };
 const line = i => [D, R, M, S].map((o, n) => o[[st.d, st.r, st.m, st.s][n]][i]).join(i ? '، ' : ', '), st = { d: 'v60', r: 'light', m: 'none', s: '0', cup: '' };
 return KIT.feat({
  st, head: [['Order ahead', 'اطلب مسبقًا'], ['Your cup, <em>your name on it.</em>', 'كوبك <em>واسمك عليه.</em>'], ['Choose how you like it. We start when you are five minutes away.', 'اختر كما تحب، ونبدأ قبل وصولك بخمس دقائق.']],
  html: k => `<div class="sp-g"><div class="sp-v k-st"><video id="spV" muted loop playsinline preload="none"></video><p class="k-cap"><b id="spN"></b><span id="spT"></span></p></div><div class="sp-c k-st"><img src="media/cup.jpg" alt="${k.tx(['A STEPS paper cup', 'كوب ستيبس الورقي'])}"><i id="spC"></i></div>
   <div class="k-card">${k.lab(['Drink', 'المشروب'])}${k.seg('d', Object.entries(D))}<div id="spR">${k.lab(['Roast', 'التحميص'])}${k.seg('r', Object.entries(R))}</div>${k.lab(['Milk', 'الحليب'])}${k.seg('m', Object.entries(M))}${k.lab(['Sugar', 'السكر'])}${k.seg('s', Object.entries(S))}<label><span>${k.tx(['Name on the cup', 'الاسم على الكوب'])}</span><input id="spI" maxlength="10" value="${k.st.cup}"></label>${k.form({ day: ['Today or later', 'اليوم أو لاحقًا'], def: 0, times: ['08:30', '10:00', '12:00', '15:00', '18:00', '20:00', '22:00', '00:00'], btn: ['Order this cup', 'اطلب هذا الكوب'] })}</div></div>`,
  draw: k => { const d = D[k.st.d], v = k.$('#spV'); if (v.dataset.n !== d[2]) { v.dataset.n = d[2]; v.poster = `media/v/${d[2]}.jpg`; v.src = `media/v/${d[2]}.mp4`; v.play().catch(() => {}); } k.$('#spN').textContent = k.tx(d); k.$('#spT').textContent = k.tx([`about ${d[4]} min`, `نحو ${d[4]} دقيقة`]); k.$('#spC').textContent = k.st.cup || k.tx(['your name', 'اسمك']); k.$('#spR').hidden = k.st.d === 'matcha'; },
  bind: k => { k.$('#spI').oninput = e => { k.st.cup = e.target.value; k.draw(); }; },
  rec: k => ({ services: [D[k.st.d][3]], cup: line(0), cupname: k.st.cup, guests: 1, where: 'go' }), msg: k => line(k.i)
 });
})();
