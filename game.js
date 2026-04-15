/* =======================================
   BİR RAPÇİ OL - OYUNMABEDI
   Türk Rap Kariyer Simülatörü
   ======================================= */

// ===== HELPERS =====
const $ = id => document.getElementById(id);
const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

// ===== GAME DATA =====
const STYLE_NAMES = { boombox: 'BoomBap / OldSchool', drill: 'Drill', trap: 'Trap / Melodik' };

const RAPPERS = {
    oldschool: [
        { name: 'Ceza', emoji: '🎤', styleName: 'OldSchool / Hızlı Rap', respectNeeded: 70 },
        { name: 'Sagopa Kajmer', emoji: '📖', styleName: 'Lirik / Enstrümantal', respectNeeded: 75 },
        { name: 'Fuat', emoji: '🎧', styleName: 'OldSchool / Underground', respectNeeded: 60 },
        { name: 'Şehinşah', emoji: '👑', styleName: 'Agresif / Lirik', respectNeeded: 50 },
        { name: 'Norm Ender', emoji: '✊', styleName: 'Conscious Rap', respectNeeded: 65 },
    ],
    newschool: [
        { name: 'Lvbel C5', emoji: '🔥', styleName: 'Drill / UK Drill', respectNeeded: 25 },
        { name: 'Çakal', emoji: '🐺', styleName: 'Pop-Rap / Melodik', respectNeeded: 20 },
        { name: 'UZI', emoji: '💎', styleName: 'Trap / Autotune', respectNeeded: 30 },
        { name: 'Reckol', emoji: '⚡', styleName: 'Drill / Aggressive', respectNeeded: 20 },
        { name: 'Blok3', emoji: '🌃', styleName: 'Street Drill', respectNeeded: 20 },
    ]
};

const DISS_SETUPS = [
    "Bol kıyafetler falan, kendini sanırsın rapçi...",
    "Autotune'u kapat bi, o zaman görelim bakalım...",
    "Sahneye çık bi kere, mikrofon tutmayı öğren...",
    "Instagram'da gangster, gerçekte mama kedisin...",
    "Beat'e laf yetiştirsin ama mana sıfır...",
    "Stüdyo değil o, annenin mutfağında kayıt yapıyorsun...",
    "Seni MC diye tanıtan kim, şaka gibisin...",
    "Flow'un akmıyor kardeşim, tam bi tıkanıklık...",
    "Herkes rapçi olmuş, sen de mi başladın...",
    "Paranla flex yapma, o para babanın...",
    "Kafiyene bak, ilkokul şiiri gibi...",
    "Sahne performansın cenaze namazı gibi...",
    "Diss track'inde bile melodi arıyorsun...",
    "Rap'e ne yaptın be, yazık bu kültüre...",
    "Sokaktan gelmiş gibi yapma, villada büyüdün...",
    "Dinleyen yok ama sen çalıyorsun hâlâ...",
    "Lirik diyorsun ama sözlerin kopyala-yapıştır...",
    "Klibindeki araba bile kiralık kardeşim...",
];

const TRACK_PREFIXES = ['Sokak','Gece','Alev','Karanlık','Neon','Beton','Asphalt','Rüzgar','Kara','Yıldız','Ateş','Fırtına','Duman','Gölge','Hız','Çelik','Sis','Kader','Yalnız','Sessiz'];
const TRACK_SUFFIXES = ['Ağıtları','Şarkısı','Marşı','Melodisi','Hikayesi','Destanı','Yolu','Gecesi','Işığı','Dumanı','İzi','Ritmi','Sesi','Fırtınası','Ateşi','Gölgesi','Hayaleti','Kabusu','Çığlığı','Yankısı'];

const OLDSCHOOL_TIPS = [
    '"Kardeşim, lirik önemli. İçinden geleni yaz."',
    '"Bu piyasada kalıcı olmak cesaret ister."',
    '"Beat seçimini asla hafife alma."',
    '"Sahne tecrübesi her şeyin anahtarı."',
    '"Kendi tarzını bul, kimseyi taklit etme."',
    '"Sokağı dinle, en iyi ilham oradan gelir."',
    '"Her kafiyenin bir anlamı olmalı, boş yapma."',
    '"Sabrın olsun, zirve bir günde çıkılmaz."',
    '"Eleştirilere kulak ver ama yolundan sapma."',
    '"Underground\'dan gelmeyen rapçi köksüzdür."',
];

const LEVELS = [
    { min: 0, name: 'Sokak MC\'si', color: '#888' },
    { min: 100, name: 'Underground Yıldızı', color: '#b84dff' },
    { min: 500, name: 'Yükselen MC', color: '#00e5ff' },
    { min: 1500, name: 'Tanınan Rapçi', color: '#39ff14' },
    { min: 3000, name: 'Piyasanın Gözdesi', color: '#ff8c00' },
    { min: 5000, name: 'Ünlü Rapçi', color: '#FFD700' },
    { min: 8000, name: 'Türk Rap Efsanesi', color: '#ff2d95' },
    { min: 12000, name: '👑 GOAT 👑', color: '#FFD700' },
];

// ===== GAME STATE =====
let G = getDefaultState();

function getDefaultState() {
    return {
        playerName: '',
        playerStyle: '',
        week: 1,
        fame: 0,
        respect: 10,
        money: 500,
        musicality: 10,
        ap: 2,
        maxAp: 2,
        beats: 0,
        tracks: [],
        relationships: {},
        dissCount: 0,
        featCount: 0,
        wonGame: false,
    };
}

// ===== SCREEN MANAGEMENT =====
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(id).classList.add('active');
}

// ===== CHARACTER CREATION =====
let selectedStyle = null;

function selectStyle(btn) {
    document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedStyle = btn.dataset.style;
    checkCreateReady();
}

function checkCreateReady() {
    const name = $('player-name').value.trim();
    $('start-game-btn').disabled = !(name && selectedStyle);
}

function startGame() {
    const name = $('player-name').value.trim();
    if (!name || !selectedStyle) return;
    G = getDefaultState();
    G.playerName = name;
    G.playerStyle = selectedStyle;
    const allRappers = [...RAPPERS.oldschool, ...RAPPERS.newschool];
    allRappers.forEach(r => { G.relationships[r.name] = 0; });
    showScreen('game-screen');
    updateUI();
    addLog(`<strong>${G.playerName}</strong> olarak rap yolculuğun başlıyor! Tarzın: <em>${STYLE_NAMES[G.playerStyle]}</em>`, 'legendary');
    addLog('18 yaşındasın, cebin delik ama hayallerin büyük. Mikrofonu kap ve zirveye çık!', 'info');
    addLog('📌 Her hafta 2 Aksiyon Puanın (AP) var. Harcadıktan sonra "Sonraki Hafta"ya bas.', 'info');
    autoSave();
}

// ===== UI UPDATE =====
function updateUI() {
    flashStat('stat-week', G.week);
    flashStat('stat-fame', G.fame);
    flashStat('stat-respect', G.respect);
    flashStat('stat-money', G.money.toLocaleString('tr-TR') + ' ₺');
    flashStat('stat-music', G.musicality);
    $('stat-ap').textContent = G.ap + '/' + G.maxAp;
    $('beat-count').textContent = G.beats;
    $('player-display-name').textContent = '🎤 ' + G.playerName;
    $('player-display-style').textContent = STYLE_NAMES[G.playerStyle] || '';
    const lvl = getLevel();
    $('player-level').textContent = lvl.name;
    $('player-level').style.color = lvl.color;
}

let prevStats = {};
function flashStat(id, val) {
    const el = $(id);
    const str = String(val);
    if (prevStats[id] !== undefined && prevStats[id] !== str) {
        el.classList.remove('flash');
        void el.offsetWidth;
        el.classList.add('flash');
    }
    el.textContent = str;
    prevStats[id] = str;
}

function getLevel() {
    let lvl = LEVELS[0];
    for (const l of LEVELS) {
        if (G.fame >= l.min) lvl = l;
    }
    return lvl;
}

function generateTrackName() {
    return pick(TRACK_PREFIXES) + ' ' + pick(TRACK_SUFFIXES);
}

// ===== LOG SYSTEM =====
function addLog(msg, type = 'info') {
    const el = $('log-messages');
    const div = document.createElement('div');
    div.className = `log-entry log-${type}`;
    div.innerHTML = `<span class="log-week">Hafta ${G.week}</span> ${msg}`;
    el.prepend(div);
    while (el.children.length > 80) el.removeChild(el.lastChild);
}

// ===== ACTION POINT CHECK =====
function useAP(cost = 1) {
    if (G.ap < cost) {
        addLog('⚠️ Aksiyon puanın kalmadı! "Sonraki Hafta" butonuna bas.', 'warning');
        return false;
    }
    G.ap -= cost;
    updateUI();
    return true;
}

// ===== ACTIONS =====
function kafiyeCalis() {
    if (!useAP()) return;
    const gain = rand(3, 7);
    G.musicality += gain;
    addLog(`📝 Kafiye çalıştın! Punchline'ların keskinleşti. <strong>Müzikalite +${gain}</strong>`, 'success');
    updateUI();
}

function partTimeIs() {
    if (!useAP()) return;
    const money = rand(200, 450);
    const rLoss = rand(1, 3);
    G.money += money;
    G.respect = Math.max(0, G.respect - rLoss);
    addLog(`💼 Part-time çalıştın. <strong>+${money}₺</strong> kazandın ama piyasa "ne rapçisi, garson bu" dedi. <strong>Saygı -${rLoss}</strong>`, 'warning');
    updateUI();
}

function beatSatinAl() {
    const cost = rand(300, 800);
    if (G.money < 300) {
        addLog('🎵 Beat almak için en az 300₺ lazım! Paran yetmiyor.', 'error');
        return;
    }
    const actualCost = Math.min(cost, G.money);
    G.money -= actualCost;
    G.beats++;
    const quality = actualCost > 600 ? 'kaliteli bir' : actualCost > 400 ? 'fena olmayan bir' : 'ucuz bir';
    addLog(`🎵 Yeni ${quality} beat aldın! <strong>-${actualCost}₺</strong>. Toplam beat: <strong>${G.beats}</strong>`, 'info');
    updateUI();
}

function kayitYap() {
    if (!useAP()) return;
    if (G.beats <= 0) {
        addLog('🎙️ Kayıt yapmak için önce bir beat satın al!', 'error');
        G.ap++;
        return;
    }
    const studioCost = 500;
    if (G.money < studioCost) {
        addLog(`🎙️ Stüdyo kirası ${studioCost}₺, paran yetmiyor!`, 'error');
        G.ap++;
        return;
    }
    G.money -= studioCost;
    G.beats--;

    const quality = G.musicality + rand(-10, 20);
    const trackName = generateTrackName();
    G.tracks.push({ name: trackName, week: G.week, quality });

    if (quality > 50) {
        const fg = rand(80, 200);
        const mg = rand(1500, 4000);
        const rg = rand(8, 20);
        G.fame += fg; G.money += mg; G.respect += rg;
        addLog(`🔥🔥 "<strong>${trackName}</strong>" PATLADI! Sokaklar çalıyor, trending girdin! <strong>Şöhret +${fg}, Para +${mg}₺, Saygı +${rg}</strong>`, 'legendary');
    } else if (quality > 35) {
        const fg = rand(30, 80);
        const rg = rand(3, 10);
        const mg = rand(300, 800);
        G.fame += fg; G.respect += rg; G.money += mg;
        addLog(`✅ "<strong>${trackName}</strong>" güzel oldu! Underground'da dönüyor. <strong>Şöhret +${fg}, Para +${mg}₺, Saygı +${rg}</strong>`, 'success');
    } else if (quality > 20) {
        const fg = rand(5, 20);
        G.fame += fg;
        addLog(`😐 "<strong>${trackName}</strong>" çıktı ama çok konuşulmadı. <strong>Şöhret +${fg}</strong>`, 'info');
    } else {
        const fl = rand(5, 20);
        const rl = rand(3, 8);
        G.fame = Math.max(0, G.fame - fl);
        G.respect = Math.max(0, G.respect - rl);
        addLog(`💩 "<strong>${trackName}</strong>" fiyasko! "Bu ne?" yorumları geldi. <strong>Şöhret -${fl}, Saygı -${rl}</strong>`, 'error');
    }
    updateUI();
    checkMilestones();
}

// ===== WEEKLY CYCLE =====
function nextWeek() {
    G.week++;
    G.ap = G.maxAp;
    addLog(`📅 <strong>Hafta ${G.week}</strong> başladı. Aksiyon puanların yenilendi!`, 'info');

    if (Math.random() < 0.30) triggerRandomEvent();
    if (G.fame > 200 && Math.random() < 0.12) randomNewschoolBeef();

    updateUI();
    checkMilestones();
    autoSave();
}

function randomNewschoolBeef() {
    const rapper = pick(RAPPERS.newschool);
    const rl = rand(3, 8);
    G.respect = Math.max(0, G.respect - rl);
    G.relationships[rapper.name] = Math.max(-100, (G.relationships[rapper.name] || 0) - 15);
    addLog(`⚡ <strong>${rapper.emoji} ${rapper.name}</strong> sosyal medyada sana salladı! "Bu adam kim ya?" yazdı. <strong>Saygı -${rl}</strong>. Piyasaya gidip diss atabilirsin!`, 'error');
    updateUI();
}

// ===== RANDOM EVENTS =====
function triggerRandomEvent() {
    const events = [
        {
            title: '🎪 Festival Davetiyesi!',
            desc: 'Bir underground festival küçük bir sahne teklif ediyor. Çıkar mısın?',
            choices: [
                { text: '🎤 Sahneye Çık', action: () => { const f = rand(30, 100); const r = rand(5, 15); G.fame += f; G.respect += r; addLog(`🎪 Festivalde sahneye çıktın! Kalabalık çok beğendi. <strong>Şöhret +${f}, Saygı +${r}</strong>`, 'legendary'); updateUI(); } },
                { text: '❌ Vazgeç', action: () => { addLog('Festivali pas geçtin. Belki başka sefere...', 'info'); } },
            ]
        },
        {
            title: '📱 Viral Video!',
            desc: 'Sokakta freestyle yaparken çekilen bir video internette viral oldu!',
            choices: [
                { text: '💪 Harika!', action: () => { const f = rand(50, 150); G.fame += f; addLog(`📱 Freestyle videon viral oldu! <strong>Şöhret +${f}</strong>`, 'legendary'); updateUI(); } },
            ]
        },
        {
            title: '💰 Sponsorluk Teklifi!',
            desc: 'Bir enerji içeceği markası reklam teklif ediyor. Para iyi ama piyasa "sellout" diyebilir.',
            choices: [
                { text: '💵 Parayı Al', action: () => { const m = rand(2000, 5000); const rl = rand(5, 15); G.money += m; G.respect = Math.max(0, G.respect - rl); addLog(`💰 Sponsorluk kabul ettin! <strong>+${m}₺</strong> ama "satıldı" dediler. <strong>Saygı -${rl}</strong>`, 'warning'); updateUI(); } },
                { text: '✊ Reddet', action: () => { const r = rand(5, 10); G.respect += r; addLog(`✊ Sponsorluğu reddettin. Piyasa saygı duydu. <strong>Saygı +${r}</strong>`, 'success'); updateUI(); } },
            ]
        },
        {
            title: '🎵 Beat Çalındı!',
            desc: 'Bir prodüktör senin beat\'ini çalıp başkasına sattı!',
            choices: [
                { text: '😤 Kabullendim', action: () => { if (G.beats > 0) { G.beats--; addLog('🎵 Bir beat\'in çalındı! <strong>Beat -1</strong>', 'error'); } else { addLog('Beat\'in yoktu zaten, bir şey kaybetmedin.', 'info'); } updateUI(); } },
            ]
        },
        {
            title: '📰 Dergi Röportajı!',
            desc: 'Bir müzik dergisi seninle röportaj yapmak istiyor.',
            choices: [
                { text: '🗣️ Röportaj Ver', action: () => { const f = rand(40, 120); const r = rand(3, 8); G.fame += f; G.respect += r; addLog(`📰 Röportajın yayınlandı! <strong>Şöhret +${f}, Saygı +${r}</strong>`, 'success'); updateUI(); } },
                { text: '🤐 Geçeyim', action: () => { addLog('Röportajı es geçtin. Gizemli kalmak da bir tarz...', 'info'); } },
            ]
        },
        {
            title: '🏴 Underground Battle!',
            desc: 'Bir bodrum katta rap battle düzenleniyor. Katılmak ister misin?',
            choices: [
                { text: '🎤 Katıl', action: () => {
                    if (G.musicality > rand(15, 40)) {
                        const f = rand(60, 200); const r = rand(10, 25); const m = rand(500, 1500);
                        G.fame += f; G.respect += r; G.money += m;
                        addLog(`🏆 Battle'ı kazandın! Herkes ayakta alkışladı! <strong>Şöhret +${f}, Saygı +${r}, Para +${m}₺</strong>`, 'legendary');
                    } else {
                        const fl = rand(10, 30); const rl = rand(5, 10);
                        G.fame = Math.max(0, G.fame - fl); G.respect = Math.max(0, G.respect - rl);
                        addLog(`😞 Battle'ı kaybettin... Rake sana ağır geldi. <strong>Şöhret -${fl}, Saygı -${rl}</strong>`, 'error');
                    }
                    updateUI();
                }},
                { text: '❌ Pas Geç', action: () => { addLog('Battle\'ı pas geçtin.', 'info'); } },
            ]
        },
        {
            title: '🎁 Fan Hediyesi!',
            desc: 'Bir hayranın sana kaliteli bir mikrofon hediye etti!',
            choices: [
                { text: '🙏 Teşekkürler!', action: () => { const mg = rand(2, 5); G.musicality += mg; addLog(`🎁 Fan hediyesi! Yeni ekipmanla kayıtların daha iyi olacak. <strong>Müzikalite +${mg}</strong>`, 'success'); updateUI(); } },
            ]
        },
        {
            title: '🔧 Ekipman Arızası!',
            desc: 'Kayıt ekipmanın bozuldu, tamir masrafı çıktı.',
            choices: [
                { text: '💸 Tamir Et', action: () => { const cost = rand(300, 800); G.money = Math.max(0, G.money - cost); addLog(`🔧 Ekipman tamiri! <strong>-${cost}₺</strong>`, 'error'); updateUI(); } },
            ]
        },
        {
            title: '🤝 Prodüktör Tanıştırması!',
            desc: 'Bir arkadaşın seni yetenekli bir prodüktörle tanıştırdı. Ücretsiz bir beat veriyor!',
            choices: [
                { text: '🎵 Al!', action: () => { G.beats += 2; addLog('🤝 Prodüktör 2 beat hediye etti! <strong>Beat +2</strong>', 'success'); updateUI(); } },
            ]
        },
        {
            title: '📈 Spotify Patlaması!',
            desc: 'Son parçan bir Spotify playlist\'ine girdi! Dinlenme sayıların fırladı.',
            choices: [
                { text: '🔥 Harika!', action: () => { const f = rand(80, 250); const m = rand(1000, 3000); G.fame += f; G.money += m; addLog(`📈 Spotify patlaması! <strong>Şöhret +${f}, Para +${m}₺</strong>`, 'legendary'); updateUI(); } },
            ]
        },
    ];

    const event = pick(events);
    showEvent(event);
}

function showEvent(event) {
    $('event-title').textContent = event.title;
    $('event-description').textContent = event.desc;
    const choicesDiv = $('event-choices');
    choicesDiv.innerHTML = '';
    event.choices.forEach(c => {
        const btn = document.createElement('button');
        btn.className = 'event-btn';
        btn.textContent = c.text;
        btn.onclick = () => {
            c.action();
            $('event-overlay').classList.remove('active');
        };
        choicesDiv.appendChild(btn);
    });
    $('event-overlay').classList.add('active');
}

// ===== MILESTONES =====
let shownMilestones = {};
function checkMilestones() {
    if (G.fame >= 100 && !shownMilestones[100]) {
        shownMilestones[100] = true;
        addLog('🌟 <strong>MİLESTONE:</strong> Underground Yıldızı oldun! Adın duyulmaya başladı.', 'legendary');
    }
    if (G.fame >= 500 && !shownMilestones[500]) {
        shownMilestones[500] = true;
        addLog('🌟 <strong>MİLESTONE:</strong> Yükselen MC! Herkes seni konuşuyor.', 'legendary');
    }
    if (G.fame >= 1500 && !shownMilestones[1500]) {
        shownMilestones[1500] = true;
        addLog('🌟 <strong>MİLESTONE:</strong> Tanınan Rapçi! Artık piyasada bir isimsin.', 'legendary');
    }
    if (G.fame >= 3000 && !shownMilestones[3000]) {
        shownMilestones[3000] = true;
        addLog('🌟 <strong>MİLESTONE:</strong> Piyasanın Gözdesi! Herkes seni feat\'e istiyor.', 'legendary');
    }
    if (G.fame >= 5000 && !shownMilestones[5000]) {
        shownMilestones[5000] = true;
        addLog('🌟 <strong>MİLESTONE:</strong> Ünlü Rapçi! Türk Rap tarihine adını yazdırıyorsun.', 'legendary');
    }
    if (G.fame >= 10000 && !G.wonGame) {
        G.wonGame = true;
        showWin();
    }
}

function showWin() {
    $('win-stats').innerHTML = `
        <strong>${G.playerName}</strong>, Türk Rap'inin tartışmasız efsanesi oldun!<br><br>
        📅 Toplam Hafta: <strong>${G.week}</strong><br>
        ⭐ Şöhret: <strong>${G.fame}</strong><br>
        🤝 Saygı: <strong>${G.respect}</strong><br>
        💰 Para: <strong>${G.money.toLocaleString('tr-TR')}₺</strong><br>
        🎵 Müzikalite: <strong>${G.musicality}</strong><br>
        💿 Toplam Parça: <strong>${G.tracks.length}</strong><br>
        🤝 Feat Sayısı: <strong>${G.featCount}</strong><br>
        💀 Diss Sayısı: <strong>${G.dissCount}</strong>
    `;
    $('win-overlay').classList.add('active');
}

function closeWin() {
    $('win-overlay').classList.remove('active');
    addLog('👑 EFSANE statüsüne ulaştın! Oynamaya devam edebilirsin.', 'legendary');
}

// ===== PIYASA SYSTEM =====
function showPiyasa() {
    if (!useAP()) return;
    $('piyasa-overlay').classList.add('active');
    renderPiyasa('oldschool');
    document.querySelectorAll('.piyasa-tabs .tab-btn').forEach((b, i) => {
        b.classList.toggle('active', i === 0);
    });
}

function closePiyasa() { $('piyasa-overlay').classList.remove('active'); }

function switchPiyasaTab(tab, btn) {
    document.querySelectorAll('.piyasa-tabs .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPiyasa(tab);
}

function renderPiyasa(tab) {
    const list = $('piyasa-list');
    list.innerHTML = '';
    RAPPERS[tab].forEach(rapper => {
        const rel = G.relationships[rapper.name] || 0;
        const canFeat = rel >= 40 && G.respect >= rapper.respectNeeded;
        const card = document.createElement('div');
        card.className = 'rapper-card';
        card.innerHTML = `
            <div class="rapper-info">
                <h4>${rapper.emoji} ${rapper.name}</h4>
                <div class="rapper-details">
                    <span>Tarz: ${rapper.styleName}</span>
                    <span>İlişki: <span class="${rel > 0 ? 'positive' : rel < 0 ? 'negative' : ''}">${rel > 0 ? '+' : ''}${rel}</span></span>
                    <span>Gerekli Saygı: ${rapper.respectNeeded}</span>
                </div>
                <div class="relationship-bar">
                    <div class="relationship-fill" style="width:${Math.min(Math.abs(rel), 100)}%;background:${rel >= 0 ? 'var(--neon-green)' : 'var(--neon-red)'}"></div>
                </div>
            </div>
            <div class="rapper-actions">
                ${tab === 'oldschool' ? `<button class="small-btn" onclick="tavsiyeAl('${rapper.name}')">💬 Tavsiye Al</button>` : ''}
                <button class="small-btn" onclick="featIste('${rapper.name}')" ${!canFeat ? 'disabled title="İlişki≥40 ve yeterli Saygı gerekli"' : ''}>🎤 Feat İste</button>
                <button class="small-btn diss-small" onclick="startDissFromPiyasa('${rapper.name}')">💀 Diss At</button>
            </div>
        `;
        list.appendChild(card);
    });
}

function findRapper(name) {
    return [...RAPPERS.oldschool, ...RAPPERS.newschool].find(r => r.name === name);
}

function tavsiyeAl(name) {
    const rapper = findRapper(name);
    if (!rapper) return;
    if (G.respect < rapper.respectNeeded / 2) {
        addLog(`${rapper.emoji} ${name} seninle konuşmaya değer görmedi. Daha çok saygı kazan!`, 'error');
        closePiyasa(); return;
    }
    const relGain = rand(5, 12);
    const musicGain = rand(1, 4);
    G.relationships[name] = Math.min(100, (G.relationships[name] || 0) + relGain);
    G.musicality += musicGain;
    const tip = pick(OLDSCHOOL_TIPS);
    addLog(`${rapper.emoji} <strong>${name}</strong> sana tavsiye verdi: ${tip} <strong>İlişki +${relGain}, Müzikalite +${musicGain}</strong>`, 'success');
    closePiyasa();
    updateUI();
}

function featIste(name) {
    const rapper = findRapper(name);
    if (!rapper) return;
    const rel = G.relationships[name] || 0;
    if (rel < 40 || G.respect < rapper.respectNeeded) {
        addLog(`${rapper.emoji} ${name} feat teklifini reddetti. Daha çok saygı ve ilişki kazan! (İlişki≥40, Saygı≥${rapper.respectNeeded} gerekli)`, 'error');
        closePiyasa(); return;
    }
    const isOld = RAPPERS.oldschool.some(r => r.name === name);
    const fg = isOld ? rand(250, 600) : rand(100, 300);
    const rg = isOld ? rand(20, 40) : rand(10, 20);
    const mg = isOld ? rand(2000, 5000) : rand(800, 2000);
    G.fame += fg; G.respect += rg; G.money += mg;
    G.relationships[name] = Math.min(100, rel + 15);
    G.featCount++;
    const trackName = `${G.playerName} ft. ${name} - ${generateTrackName()}`;
    G.tracks.push({ name: trackName, week: G.week, quality: 80, feat: name });
    addLog(`🔥🔥🔥 <strong>${name}</strong> ile feat yaptın! "<strong>${trackName}</strong>" çıktı! <strong>Şöhret +${fg}, Para +${mg}₺, Saygı +${rg}</strong>`, 'legendary');
    closePiyasa();
    updateUI();
    checkMilestones();
}

// ===== DISS SYSTEM =====
let currentDissTarget = null;

function showDissSelect() {
    $('diss-select-overlay').classList.add('active');
    const targets = $('diss-targets');
    targets.innerHTML = '';
    [...RAPPERS.newschool, ...RAPPERS.oldschool].forEach(r => {
        const btn = document.createElement('button');
        btn.className = 'diss-target-btn';
        btn.textContent = `${r.emoji} ${r.name}`;
        btn.onclick = () => { closeDissSelect(); startDiss(r.name); };
        targets.appendChild(btn);
    });
}

function closeDissSelect() { $('diss-select-overlay').classList.remove('active'); }

function startDissFromPiyasa(name) {
    closePiyasa();
    startDiss(name);
}

function startDiss(name) {
    if (!useAP()) return;
    currentDissTarget = name;
    const rapper = findRapper(name);
    const setup = pick(DISS_SETUPS);
    $('diss-target-name').textContent = `🎯 Hedef: ${rapper ? rapper.emoji : ''} ${name}`;
    $('diss-setup-line').textContent = `"${setup}"`;
    $('diss-input').value = '';
    $('diss-submit-btn').disabled = false;
    $('diss-input-area').classList.remove('hidden');
    $('diss-progress').classList.add('hidden');
    $('diss-result').classList.add('hidden');
    $('diss-overlay').classList.add('active');
    setTimeout(() => $('diss-input').focus(), 300);
}

function submitDiss() {
    const input = $('diss-input').value.trim();
    if (!input) {
        addLog('Bir şeyler yaz! Boş punch olmaz!', 'error');
        return;
    }
    $('diss-submit-btn').disabled = true;
    $('diss-input-area').classList.add('hidden');
    $('diss-progress').classList.remove('hidden');

    const fill = $('diss-progress-fill');
    fill.style.width = '0%';
    let progress = 0;
    const iv = setInterval(() => {
        progress += rand(5, 18);
        if (progress >= 100) {
            progress = 100;
            clearInterval(iv);
            setTimeout(() => showDissResult(input), 500);
        }
        fill.style.width = progress + '%';
    }, 180);
}

function showDissResult(input) {
    $('diss-progress').classList.add('hidden');
    $('diss-result').classList.remove('hidden');

    const lengthFactor = Math.min(input.length / 25, 1);
    const score = (G.musicality * 0.4) + (lengthFactor * 30) + rand(0, 30);
    const resultDiv = $('diss-result');

    if (score > 55) {
        const fg = rand(150, 600);
        const rg = rand(10, 30);
        G.fame += fg; G.respect += rg;
        G.relationships[currentDissTarget] = Math.max(-100, (G.relationships[currentDissTarget] || 0) - 30);
        const reactions = [
            `🔥 ÇILGIN BİR PUNCH! Piyasa yerle bir oldu! <strong>Şöhret +${fg}, Saygı +${rg}</strong>`,
            `💀 ÖLDÜRÜCÜ DİSS! ${currentDissTarget} seni engelledi! <strong>Şöhret +${fg}, Saygı +${rg}</strong>`,
            `⚡ MİKROFON DÜŞÜRME ANI! Twitter çöktü! <strong>Şöhret +${fg}, Saygı +${rg}</strong>`,
            `🎯 HEAD SHOT! ${currentDissTarget} cevap bile veremedi! <strong>Şöhret +${fg}, Saygı +${rg}</strong>`,
        ];
        resultDiv.innerHTML = `<div class="diss-epic">${pick(reactions)}</div>`;
        addLog(resultDiv.querySelector('.diss-epic').textContent, 'legendary');
    } else if (score > 35) {
        const fg = rand(20, 60);
        G.fame += fg;
        resultDiv.innerHTML = `<div class="diss-ok">✅ İdare eder bir diss. Birkaç kişi paylaştı. <strong>Şöhret +${fg}</strong></div>`;
        addLog(resultDiv.querySelector('.diss-ok').textContent, 'success');
    } else {
        const fl = rand(50, 200);
        const rl = rand(5, 20);
        G.fame = Math.max(0, G.fame - fl);
        G.respect = Math.max(0, G.respect - rl);
        resultDiv.innerHTML = `<div class="diss-fail">💩 ZAYIF DİSS! Piyasa sana güldü! <strong>Şöhret -${fl}, Saygı -${rl}</strong></div>`;
        addLog(resultDiv.querySelector('.diss-fail').textContent, 'error');
    }

    const closeBtn = document.createElement('button');
    closeBtn.className = 'neon-btn';
    closeBtn.textContent = 'KAPAT';
    closeBtn.style.marginTop = '15px';
    closeBtn.onclick = () => $('diss-overlay').classList.remove('active');
    resultDiv.appendChild(closeBtn);

    G.dissCount++;
    updateUI();
    checkMilestones();
}

// ===== SAVE / LOAD SYSTEM =====
function openSaveModal() {
    const data = btoa(unescape(encodeURIComponent(JSON.stringify(G))));
    $('save-code-output').value = data;
    $('save-feedback').classList.add('hidden');
    $('save-modal').classList.add('active');
    try { localStorage.setItem('rapci_ol_save', data); } catch(e) {}
}

function closeSaveModal() { $('save-modal').classList.remove('active'); }

function copySaveCode() {
    const input = $('save-code-output');
    input.select();
    try {
        navigator.clipboard.writeText(input.value).then(() => showFeedback('save-feedback', '✅ Kod kopyalandı!', 'success'));
    } catch(e) {
        document.execCommand('copy');
        showFeedback('save-feedback', '✅ Kod kopyalandı!', 'success');
    }
}

function openLoadModal() {
    $('load-code-input').value = '';
    $('load-feedback').classList.add('hidden');
    $('load-modal').classList.add('active');
}

function closeLoadModal() { $('load-modal').classList.remove('active'); }

function loadFromCode() {
    const code = $('load-code-input').value.trim();
    if (!code) {
        showFeedback('load-feedback', '❌ Kod boş olamaz!', 'error');
        return;
    }
    try {
        const data = JSON.parse(decodeURIComponent(escape(atob(code))));
        if (!data.playerName || data.week === undefined) throw new Error('Geçersiz kayıt');
        G = data;
        shownMilestones = {};
        showScreen('game-screen');
        updateUI();
        addLog('📂 Kayıt başarıyla yüklendi! Hoş geldin geri, <strong>' + G.playerName + '</strong>!', 'legendary');
        closeLoadModal();
        showFeedback('load-feedback', '✅ Kayıt yüklendi!', 'success');
    } catch(e) {
        showFeedback('load-feedback', '❌ Geçersiz kayıt kodu! Kodu kontrol et.', 'error');
    }
}

function loadFromLocalStorage() {
    try {
        const data = localStorage.getItem('rapci_ol_save');
        if (!data) {
            showFeedback('load-feedback', '❌ Otomatik kayıt bulunamadı!', 'error');
            return;
        }
        $('load-code-input').value = data;
        loadFromCode();
    } catch(e) {
        showFeedback('load-feedback', '❌ localStorage hatası!', 'error');
    }
}

function autoSave() {
    try {
        const data = btoa(unescape(encodeURIComponent(JSON.stringify(G))));
        localStorage.setItem('rapci_ol_save', data);
    } catch(e) {}
}

function showFeedback(id, msg, type) {
    const el = $(id);
    el.textContent = msg;
    el.className = `feedback ${type}`;
    el.classList.remove('hidden');
}

// ===== INITIALIZATION =====
function init() {
    // Check localStorage for existing save
    try {
        const saved = localStorage.getItem('rapci_ol_save');
        if (saved) {
            const data = JSON.parse(decodeURIComponent(escape(atob(saved))));
            if (data.playerName && data.week > 1) {
                // Show splash but note existing save
                addLog('💾 Eski kayıt bulundu! Ana menüden "Kayıt Yükle" ile devam edebilirsin.', 'info');
            }
        }
    } catch(e) {}

    // Particle effects for splash
    createParticles();
}

function createParticles() {
    const container = $('particles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.style.cssText = `
            position:absolute;
            width:${rand(2,6)}px; height:${rand(2,6)}px;
            background:${pick(['#FFD700','#b84dff','#39ff14','#00e5ff'])}; border-radius:50%;
            left:${rand(0,100)}%; top:${rand(0,100)}%;
            opacity:${(rand(2,6)/10)};
            animation:particleFloat ${rand(4,10)}s ease-in-out infinite alternate;
            animation-delay:${rand(0,5)}s;
        `;
        container.appendChild(p);
    }
    // Add keyframes for particles
    if (!document.getElementById('particle-style')) {
        const style = document.createElement('style');
        style.id = 'particle-style';
        style.textContent = `
            @keyframes particleFloat {
                0% { transform: translateY(0) translateX(0); }
                100% { transform: translateY(${rand(-40,-20)}px) translateX(${rand(-20,20)}px); }
            }
            .splash-particles { position:absolute; top:0; left:0; width:100%; height:100%; pointer-events:none; overflow:hidden; }
        `;
        document.head.appendChild(style);
    }
}

// Start on DOM ready
document.addEventListener('DOMContentLoaded', init);

// Enter key support on inputs
document.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        if ($('diss-overlay').classList.contains('active') && !$('diss-submit-btn').disabled) {
            submitDiss();
        }
    }
});
