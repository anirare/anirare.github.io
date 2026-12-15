/* AniRare: home mode cards, Anime Wordle, Top Players (infinite) and the suggestion box */
(function(){
"use strict";
const LG=()=>{try{return lang==="tr"?"tr":"en"}catch(e){return"en"}};
const $=id=>document.getElementById(id);
const M={
 en:{kDaily:"DAILY · 7 PROMPTS",tDaily:"DAILY EXPEDITION",dDaily:"Seven prompts. The answer nobody else thinks of goes furthest.",
  kWord:"DAILY · 6 TRIES",tWord:"ANIME WORDLE",dWord:"Guess today's character or anime, letter by letter.",
  kInf:"SOLO · ENDLESS",tInf:"INFINITE MODE",dInf:"Keep walking until you lose three hearts. Harder prompts the further you go.",
  kParty:"ONLINE · 2–8 PLAYERS",tParty:"PARTY ONLINE",dParty:"Make a room, share the code, play with friends.",sParty:"PLAY ›",
  kLb:"INFINITE · TOP 25",tLb:"TOP PLAYERS",dLb:"The longest infinite runs.",
  tFb:"SUGGESTIONS & BUGS",dFb:"Found a problem or have an idea? Send it straight to the creator.",sFb:"WRITE ›",
  play:"PLAY ›",resume:"RESUME ›",doneIn:"DONE · NEW IN {t}",best:"BEST {m} M",wNew:"NEW PUZZLE ›",wSolved:"SOLVED {n}/6 · NEW IN {t}",wLost:"X/6 · NEW IN {t}",wGoing:"{n}/6 TRIES USED ›",
  lbYou:"YOU: #{r} · {m} M",lbSee:"SEE THE BOARD ›",
  wTopicL:"TODAY'S TOPIC",wSub:"Guess a character, place or term from this anime · {n} letters",kinds:{c:"A character",p:"A place",t:"A thing or term"},dWordT:"Today's topic: {t}. Guess a word from it, letter by letter.",wNext:"NEW WORDLE IN ",
  wHint:"Hint · {k}: {h}",wShort:"Not enough letters",wWin:["Genius!","Incredible!","Great!","Nice!","Phew!","Close one!"],wLose:"The answer was {w}",wShare:"COPY RESULT",wCopied:"Copied!",
  lbSub:"Your best infinite run is saved here under your name.",lbNickL:"YOUR NAME",lbSave:"SAVE",lbPlay:"PLAY INFINITE ›",lbEmpty:"No runs yet. Be the first!",lbLoad:"Loading…",lbSlow:"The board can't be reached right now.",
  lbNo:"The board is offline right now. Try again later.",lbRO:"You can see the board, but this link doesn't let you post scores.",lbSaved:"Saved! Your best run: {m} M",lbNeed:"Pick a name to appear on the board.",lbBad:"Use 2–16 letters or numbers.",lbErr:"Couldn't save. Try again.",
  fbSub:"Only the creator of AniRare can read these messages.",fbSend:"SEND",fbSent:"Sent, thank you! 💌",fbEmpty:"Write something first.",fbNo:"Messages are offline right now. Try again later.",fbRO:"This link doesn't let you send messages.",fbErr:"Couldn't send. Try again.",fbInbox:"INBOX (only you see this)",fbRef:"REFRESH",fbNone:"No messages yet.",fbDel:"DELETE",fbPh:"Tell us what broke, what you'd like to see, or a prompt idea…"},
 tr:{kDaily:"GÜNLÜK · 7 SORU",tDaily:"GÜNLÜK SEFER",dDaily:"Yedi soru. Kimsenin aklına gelmeyen cevap en uzağa gider.",
  kWord:"GÜNLÜK · 6 HAK",tWord:"ANIME WORDLE",dWord:"Bugünün karakterini ya da animesini harf harf bul.",
  kInf:"TEK KİŞİLİK · SONSUZ",tInf:"SONSUZ MOD",dInf:"Üç canını kaybedene kadar yürü. İlerledikçe sorular zorlaşır.",
  kParty:"ONLINE · 2–8 OYUNCU",tParty:"ONLINE PARTİ",dParty:"Oda aç, kodu paylaş, arkadaşlarınla oyna.",sParty:"OYNA ›",
  kLb:"SONSUZ · İLK 25",tLb:"EN İYİLER",dLb:"Sonsuz modun en uzun koşuları.",
  tFb:"ÖNERİ VE HATALAR",dFb:"Bir sorun mu buldun, bir fikrin mi var? Doğrudan yapımcıya gönder.",sFb:"YAZ ›",
  play:"OYNA ›",resume:"DEVAM ET ›",doneIn:"BİTTİ · YENİSİ {t}",best:"EN İYİ {m} M",wNew:"YENİ BULMACA ›",wSolved:"{n}/6'DA BULDUN · YENİSİ {t}",wLost:"X/6 · YENİSİ {t}",wGoing:"{n}/6 HAK KULLANILDI ›",
  lbYou:"SEN: #{r} · {m} M",lbSee:"TABLOYU GÖR ›",
  wTopicL:"BUGÜNÜN KONUSU",wSub:"Bu animeden bir karakter, yer ya da terim bul · {n} harf",kinds:{c:"Bir karakter",p:"Bir yer",t:"Bir eşya ya da terim"},dWordT:"Bugünün konusu: {t}. Ondan bir kelimeyi harf harf bul.",wNext:"YENİ WORDLE: ",
  wHint:"İpucu · {k}: {h}",wShort:"Harf sayısı eksik",wWin:["Dahisin!","İnanılmaz!","Harika!","Güzel!","Son anda!","Kıl payı!"],wLose:"Cevap: {w}",wShare:"SONUCU KOPYALA",wCopied:"Kopyalandı!",
  lbSub:"Sonsuz moddaki en iyi koşun burada adınla saklanır.",lbNickL:"ADIN",lbSave:"KAYDET",lbPlay:"SONSUZ MODU OYNA ›",lbEmpty:"Henüz koşu yok. İlk sen ol!",lbLoad:"Yükleniyor…",lbSlow:"Tabloya şu an ulaşılamıyor.",
  lbNo:"Tablo şu an çevrimdışı. Sonra tekrar dene.",lbRO:"Tabloyu görebilirsin ama bu bağlantıyla skor gönderilemiyor.",lbSaved:"Kaydedildi! En iyi koşun: {m} M",lbNeed:"Tabloda görünmek için bir ad seç.",lbBad:"2–16 harf ya da rakam kullan.",lbErr:"Kaydedilemedi. Tekrar dene.",
  fbSub:"Bu mesajları yalnızca AniRare'in yapımcısı okuyabilir.",fbSend:"GÖNDER",fbSent:"Gönderildi, teşekkürler! 💌",fbEmpty:"Önce bir şey yaz.",fbNo:"Mesaj kutusu şu an çevrimdışı. Sonra tekrar dene.",fbRO:"Bu bağlantıyla mesaj gönderilemiyor.",fbErr:"Gönderilemedi. Tekrar dene.",fbInbox:"GELEN KUTUSU (yalnızca sen görürsün)",fbRef:"YENİLE",fbNone:"Henüz mesaj yok.",fbDel:"SİL",fbPh:"Neyin bozulduğunu, ne görmek istediğini ya da bir soru fikrini yaz…"}
};
const T=()=>M[LG()];
const fmt=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]!=null?o[k]:"");
const clock=()=>{try{return untilNext()}catch(e){return""}};
const today=()=>{try{return dayNo()}catch(e){return 0}};

/* ================= Anime Wordle ================= */
/* 20 popular anime; each day takes one topic and one word from it. [word, c=character p=place t=thing, hint EN, hint TR] */
const WT=[
{n:"One Piece",w:[["LUFFY","c","Rubber captain who wants to be King of the Pirates","Korsanlar Kralı olmak isteyen lastik kaptan"],["ZORO","c","Three-sword swordsman who always gets lost","Hep kaybolan üç kılıçlı kılıç ustası"],["NAMI","c","Navigator who loves money","Parayı çok seven rotacı"],["SANJI","c","Cook who fights only with kicks","Sadece tekmeyle dövüşen aşçı"],["CHOPPER","c","Reindeer doctor","Ren geyiği doktor"],["SHANKS","c","Red-haired emperor who gave Luffy his hat","Luffy'ye şapkasını veren kızıl saçlı imparator"],["MERRY","t","The crew's first ship","Tayfanın ilk gemisi"],["WANO","p","Land of the samurai","Samuraylar ülkesi"],["ALABASTA","p","Desert kingdom of Princess Vivi","Prenses Vivi'nin çöl krallığı"]]},
{n:"Naruto",w:[["NARUTO","c","Loud ninja with a fox sealed inside","İçinde tilki mühürlü gürültücü ninja"],["SASUKE","c","Last Uchiha, out for revenge","İntikam peşindeki son Uchiha"],["KAKASHI","c","Masked teacher of Team 7","Takım 7'nin maskeli öğretmeni"],["ITACHI","c","Brother who wiped out his clan","Klanını yok eden ağabey"],["RASENGAN","t","A spinning ball of chakra","Dönen bir çakra küresi"],["KONOHA","p","The Village Hidden in the Leaves","Yaprak Köyü"],["AKATSUKI","t","Cloaks with red clouds","Kırmızı bulutlu pelerinler"],["HOKAGE","t","Leader of the village","Köyün lideri"],["RAMEN","t","Naruto's favourite food","Naruto'nun en sevdiği yemek"]]},
{n:"Attack on Titan",w:[["EREN","c","Boy who swore to wipe out the titans","Devleri yok etmeye yemin eden çocuk"],["MIKASA","c","Elite soldier with a red scarf","Kırmızı atkılı seçkin asker"],["LEVI","c","Humanity's strongest soldier","İnsanlığın en güçlü askeri"],["ARMIN","c","Blond strategist","Sarışın stratejist"],["HANGE","c","Commander obsessed with titans","Devlere takıntılı komutan"],["TITAN","t","Giant man-eaters","İnsan yiyen devler"],["MARLEY","p","The nation across the sea","Denizin ötesindeki ülke"],["PARADIS","p","The island behind the walls","Surların ardındaki ada"],["SCOUTS","t","The regiment that goes beyond the walls","Surların dışına çıkan birlik"]]},
{n:"Death Note",w:[["LIGHT","c","Student who finds the notebook","Defteri bulan öğrenci"],["RYUK","c","Shinigami who loves apples","Elma seven ölüm meleği"],["MISA","c","Idol with a second notebook","İkinci defteri olan idol"],["NEAR","c","L's white-haired successor","L'nin beyaz saçlı halefi"],["MELLO","c","Chocolate-eating rival successor","Çikolata yiyen rakip halef"],["KIRA","t","What the world calls the killer","Dünyanın katile verdiği ad"],["APPLE","t","Ryuk's favourite snack","Ryuk'un en sevdiği atıştırmalık"],["NOTEBOOK","t","Write a name and they die","Adını yazdığın ölür"]]},
{n:"Demon Slayer",w:[["TANJIRO","c","Boy with a scar and hanafuda earrings","Yaralı alınlı, hanafuda küpeli çocuk"],["NEZUKO","c","Demon sister with a bamboo muzzle","Ağzında bambu olan iblis kız kardeş"],["ZENITSU","c","Cowardly thunder swordsman","Korkak gök gürültüsü kılıççısı"],["INOSUKE","c","Fighter in a boar mask","Yaban domuzu maskeli savaşçı"],["RENGOKU","c","The Flame Hashira","Alev Hashira'sı"],["MUZAN","c","The very first demon","İlk iblis"],["AKAZA","c","Upper Moon Three","Üst Ay Üç"],["HASHIRA","t","The strongest demon slayers","En güçlü iblis avcıları"],["WISTERIA","t","A flower demons hate","İblislerin nefret ettiği çiçek"]]},
{n:"Jujutsu Kaisen",w:[["GOJO","c","Blindfolded, the strongest sorcerer","Gözü bağlı en güçlü büyücü"],["ITADORI","c","Boy who swallowed Sukuna's finger","Sukuna'nın parmağını yutan çocuk"],["SUKUNA","c","The King of Curses","Lanetlerin Kralı"],["MEGUMI","c","Summons shikigami from shadows","Gölgelerden shikigami çağırır"],["NOBARA","c","Fights with a hammer and nails","Çekiç ve çivilerle dövüşür"],["NANAMI","c","Sorcerer who hates overtime","Fazla mesaiden nefret eden büyücü"],["DOMAIN","t","Expansion that traps the enemy","Düşmanı hapseden genişleme"],["CURSE","t","What sorcerers exorcise","Büyücülerin kovduğu şey"],["SHIBUYA","p","Where the Halloween incident happens","Cadılar Bayramı olayının yeri"]]},
{n:"Dragon Ball",w:[["GOKU","c","Saiyan raised on Earth","Dünya'da büyüyen Saiyan"],["VEGETA","c","Prince of all Saiyans","Bütün Saiyanların prensi"],["GOHAN","c","Goku's scholarly son","Goku'nun çalışkan oğlu"],["PICCOLO","c","Green Namekian mentor","Yeşil Namekli usta"],["FRIEZA","c","Galactic tyrant","Galaktik zorba"],["BULMA","c","Genius inventor of the dragon radar","Ejderha radarını icat eden dahi"],["SAIYAN","t","Goku's warrior race","Goku'nun savaşçı ırkı"],["NAMEK","p","Green planet with its own dragon balls","Kendi ejderha topları olan yeşil gezegen"],["SHENRON","c","The dragon who grants a wish","Dilek yerine getiren ejderha"]]},
{n:"My Hero Academia",w:[["DEKU","c","Quirkless boy who inherits One For All","One For All'u devralan güçsüz çocuk"],["BAKUGO","c","Explosive, furious rival","Patlayıcı ve öfkeli rakip"],["TODOROKI","c","Half hot, half cold","Yarı sıcak, yarı soğuk"],["URARAKA","c","Makes things float","Her şeyi süzülterek uçurur"],["ALLMIGHT","c","The Symbol of Peace","Barışın Sembolü"],["TOGA","c","Blood-loving villain","Kana tutkun kötü"],["DABI","c","Villain with blue flames","Mavi alevli kötü"],["QUIRK","t","What their superpowers are called","Süper güçlerin adı"]]},
{n:"Hunter x Hunter",w:[["KILLUA","c","Assassin heir and Gon's best friend","Suikastçı varis, Gon'un en iyi arkadaşı"],["KURAPIKA","c","Last of the Kurta clan","Kurta klanının son üyesi"],["LEORIO","c","Wants to become a doctor","Doktor olmak istiyor"],["HISOKA","c","Clown who loves strong opponents","Güçlü rakipleri seven palyaço"],["MERUEM","c","King of the Chimera Ants","Kimera Karıncaların kralı"],["CHROLLO","c","Leader of the Phantom Troupe","Örümcekler'in lideri"],["HUNTER","t","What the exam licenses you as","Sınavı geçince olduğun şey"],["YORKNEW","p","City of the big auction","Büyük müzayedenin şehri"]]},
{n:"Spy x Family",w:[["ANYA","c","Telepathic daughter who loves peanuts","Fıstık seven telepat kız"],["LOID","c","The father, secretly a spy","Gizlice casus olan baba"],["BOND","c","Big dog who sees the future","Geleceği gören büyük köpek"],["DAMIAN","c","Anya's proud classmate","Anya'nın kibirli sınıf arkadaşı"],["TWILIGHT","t","Loid's spy codename","Loid'in casus kod adı"],["PEANUTS","t","Anya's favourite food","Anya'nın en sevdiği yiyecek"],["EDEN","p","The elite school","Seçkin okul"],["FRANKY","c","Loid's informant friend","Loid'in muhbir arkadaşı"]]},
{n:"Chainsaw Man",w:[["DENJI","c","Boy with a chainsaw heart","Kalbi motorlu testere olan çocuk"],["POWER","c","Loud Blood Fiend","Gürültücü Kan iblisi"],["MAKIMA","c","Calm boss with ringed eyes","Halkalı gözlü sakin patron"],["POCHITA","c","Little chainsaw dog","Küçük testere köpek"],["HIMENO","c","Eyepatch devil hunter","Göz bantlı şeytan avcısı"],["KOBENI","c","Very nervous devil hunter","Çok gergin şeytan avcısı"],["DEVIL","t","What they hunt","Avladıkları şey"],["CONTRACT","t","A deal with a devil","Bir şeytanla anlaşma"]]},
{n:"Fullmetal Alchemist",w:[["EDWARD","c","Short alchemist with a metal arm","Metal kollu kısa simyacı"],["ALPHONSE","c","Soul inside a suit of armour","Zırhın içindeki ruh"],["MUSTANG","c","The Flame Alchemist","Alev Simyacısı"],["WINRY","c","Automail mechanic","Automail ustası"],["HUGHES","c","Proud dad with too many photos","Çok fazla fotoğrafı olan gururlu baba"],["ENVY","c","Shape-shifting homunculus","Şekil değiştiren homunculus"],["ALCHEMY","t","Equivalent exchange","Eşdeğer takas"],["AUTOMAIL","t","Ed's metal limbs","Ed'in metal uzuvları"]]},
{n:"Sword Art Online",w:[["KIRITO","c","Black Swordsman","Kara Kılıççı"],["ASUNA","c","The Flash","Şimşek"],["SINON","c","Sniper from Gun Gale","Gun Gale'in keskin nişancısı"],["KLEIN","c","Kirito's first friend in the game","Kirito'nun oyundaki ilk arkadaşı"],["ALICE","c","Knight of Underworld","Underworld şövalyesi"],["AINCRAD","p","Floating castle with 100 floors","100 katlı uçan kale"],["NERVGEAR","t","The helmet that traps players","Oyuncuları hapseden kask"]]},
{n:"Bleach",w:[["ICHIGO","c","Orange-haired substitute Soul Reaper","Turuncu saçlı vekil Ruh Biçen"],["RUKIA","c","Soul Reaper who gave Ichigo her powers","Güçlerini Ichigo'ya veren Ruh Biçen"],["AIZEN","c","Captain who betrayed everyone","Herkese ihanet eden kaptan"],["BYAKUYA","c","Noble captain, Rukia's brother","Asil kaptan, Rukia'nın ağabeyi"],["KENPACHI","c","Captain who lives for fighting","Dövüşmek için yaşayan kaptan"],["URAHARA","c","Shopkeeper in a striped hat","Çizgili şapkalı dükkân sahibi"],["BANKAI","t","A sword's final release","Bir kılıcın son serbest bırakılışı"],["HOLLOW","t","Masked monsters","Maskeli canavarlar"]]},
{n:"One Punch Man",w:[["SAITAMA","c","Hero who wins with one punch","Tek yumrukla kazanan kahraman"],["GENOS","c","Cyborg disciple","Siborg çırak"],["GAROU","c","The Hero Hunter","Kahraman Avcısı"],["KING","c","Looks strongest, is not","En güçlü görünen ama olmayan"],["BOROS","c","Alien conqueror","Uzaylı fatih"],["SONIC","c","Speed-o'-Sound ninja","Ses hızındaki ninja"],["BALD","t","Saitama's hair situation","Saitama'nın saç durumu"],["HERO","t","What the Association ranks","Derneğin sıraladığı şey"]]},
{n:"Haikyu!!",w:[["HINATA","c","Short spiker who can jump","Çok zıplayan kısa smaçör"],["KAGEYAMA","c","King of the Court","Sahanın Kralı"],["OIKAWA","c","Rival setter of Aoba Johsai","Aoba Johsai'nin rakip pasörü"],["KENMA","c","Gamer setter of Nekoma","Oyuncu Nekoma pasörü"],["KARASUNO","p","Hinata's school, the crows","Hinata'nın okulu, kargalar"],["SETTER","t","Kageyama's position","Kageyama'nın pozisyonu"],["LIBERO","t","The defensive specialist","Savunma uzmanı"],["SPIKE","t","The big attacking hit","Büyük hücum vuruşu"]]},
{n:"Pokémon",w:[["PIKACHU","c","Electric mouse","Elektrikli fare"],["MISTY","c","Water-type gym leader","Su tipi salon lideri"],["BROCK","c","Rock-type gym leader","Kaya tipi salon lideri"],["MEOWTH","c","Talking cat of Team Rocket","Roket Takımı'nın konuşan kedisi"],["EEVEE","c","Evolves in many ways","Birçok şekilde evrimleşir"],["SNORLAX","c","Sleeps on the road","Yolda uyur"],["POKEBALL","t","What you catch them with","Onları yakaladığın şey"],["KANTO","p","Ash's home region","Ash'in memleket bölgesi"],["ROCKET","t","Team ___ blasting off again","Yine uçup giden ___ Takımı"]]},
{n:"Tokyo Ghoul",w:[["KANEKI","c","Student turned half-ghoul","Yarı ghoul olan öğrenci"],["TOUKA","c","Waitress at the café","Kafedeki garson"],["RIZE","c","The ghoul who changed Kaneki","Kaneki'yi değiştiren ghoul"],["JASON","c","Torturer with the pliers","Kerpetenli işkenceci"],["ANTEIKU","p","The coffee shop","Kahve dükkânı"],["KAGUNE","t","A ghoul's predator organ","Ghoul'un avcı organı"],["COFFEE","t","The only drink ghouls enjoy","Ghoul'ların içebildiği tek içecek"],["MASK","t","Ghouls hide their faces with one","Ghoul'ların yüzünü gizlediği şey"]]},
{n:"Frieren",w:[["FRIEREN","c","Elf mage who outlived her party","Ekibinden uzun yaşayan elf büyücü"],["FERN","c","Frieren's serious apprentice","Frieren'in ciddi çırağı"],["STARK","c","Warrior who's scared of everything","Her şeyden korkan savaşçı"],["HIMMEL","c","The hero, with lots of statues","Bolca heykeli olan kahraman"],["HEITER","c","Priest who liked his drink","İçkiyi seven rahip"],["EISEN","c","Dwarf warrior","Cüce savaşçı"],["AURA","c","Demon of Obedience","İtaat İblisi"],["MIMIC","t","Chest monster Frieren always opens","Frieren'in hep açtığı sandık canavarı"],["GRIMOIRE","t","What Frieren collects","Frieren'in topladığı şey"]]},
{n:"Evangelion",w:[["SHINJI","c","Reluctant pilot of Unit-01","Ünite-01'in isteksiz pilotu"],["ASUKA","c","Fiery pilot of Unit-02","Ünite-02'nin ateşli pilotu"],["MISATO","c","Shinji's guardian and commander","Shinji'nin vasisi ve komutanı"],["KAWORU","c","The Fifth Child","Beşinci Çocuk"],["GENDO","c","Shinji's cold father","Shinji'nin soğuk babası"],["PENPEN","c","Misato's penguin","Misato'nun pengueni"],["NERV","t","The organisation behind the Evas","Eva'ların arkasındaki örgüt"],["ANGEL","t","The giant enemies","Dev düşmanlar"]]}
];
const perm=(n,seed)=>{const a=[...Array(n).keys()];let x=seed;for(let i=n-1;i>0;i--){x=(x*1103515245+12345)%2147483648;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const TORD=perm(WT.length,90210);
/* topic rotates daily through the 20 shows; each show walks its own shuffled word list, so nothing repeats for months */
function wAns(n){n=Math.max(0,n);const tp=WT[TORD[n%WT.length]],ws=tp.w,o=perm(ws.length,7919+TORD[n%WT.length]*131),k=Math.floor(n/WT.length);const w=ws[o[k%ws.length]];return[w[0],w[1],w[2],w[3],tp.n]}
const WKEY=n=>"anirare-wordle2-"+n,WST="anirare-wordle-stats";
function wLoad(n){try{const v=JSON.parse(localStorage.getItem(WKEY(n))||"null");if(v&&Array.isArray(v.g))return v}catch(e){}return{g:[],done:false,win:false}}
function wSave(n,st){try{localStorage.setItem(WKEY(n),JSON.stringify(st))}catch(e){}}
function wStats(){try{return JSON.parse(localStorage.getItem(WST)||"null")||{p:0,w:0,s:0,b:0,last:-9}}catch(e){return{p:0,w:0,s:0,b:0,last:-9}}}
function score(guess,ans){const r=Array(ans.length).fill(0),left={};for(let i=0;i<ans.length;i++){if(guess[i]===ans[i])r[i]=2;else left[ans[i]]=(left[ans[i]]||0)+1}
 for(let i=0;i<ans.length;i++)if(r[i]!==2&&left[guess[i]]){r[i]=1;left[guess[i]]--}return r}
let W={n:-1,ans:null,st:null,cur:"",busy:false};
function wInit(){const n=today();if(W.n===n&&W.ans)return;W={n,ans:wAns(n),st:wLoad(n),cur:"",busy:false};wBuild();wRender(true)}
function wBuild(){const L0=W.ans[0].length,g=$("wGrid");g.style.setProperty("--n",L0);g.innerHTML="";
 for(let r=0;r<6;r++){const row=document.createElement("div");row.className="wrow";for(let c=0;c<L0;c++){const t=document.createElement("div");t.className="wt";row.appendChild(t)}g.appendChild(row)}
 const kb=$("wKb");kb.innerHTML="";["QWERTYUIOP","ASDFGHJKL","⏎ZXCVBNM⌫"].forEach(line=>{const row=document.createElement("div");row.className="wkr";
  [...line].forEach(ch=>{const b=document.createElement("button");b.type="button";b.dataset.k=ch==="⏎"?"Enter":ch==="⌫"?"Backspace":ch;b.textContent=ch==="⏎"?"ENTER":ch;if(ch==="⏎"||ch==="⌫")b.className="wide";row.appendChild(b)});kb.appendChild(row)})}
function wRender(instant){if(!W.ans)return;const t=T(),A=W.ans[0],rows=$("wGrid").children,kst={};
 $("wTopic").textContent=W.ans[4];$("wSub").textContent=fmt(t.wSub,{n:A.length});
 W.st.g.forEach((g,ri)=>{const sc=score(g,A);[...rows[ri].children].forEach((el,ci)=>{el.textContent=g[ci];el.className="wt s"+sc[ci]+(instant?"":" flip");if(!instant)el.style.animationDelay=(ci*.12)+"s";else el.style.animationDelay="";
  kst[g[ci]]=Math.max(kst[g[ci]]==null?-1:kst[g[ci]],sc[ci])})});
 const ri=W.st.g.length;if(ri<6&&!W.st.done){[...rows[ri].children].forEach((el,ci)=>{el.textContent=W.cur[ci]||"";el.className="wt"+(W.cur[ci]?" on":"");el.style.animationDelay=""})}
 for(let r=ri+(W.st.done?0:1);r<6;r++)[...rows[r].children].forEach(el=>{el.textContent="";el.className="wt"});
 $("wKb").querySelectorAll("button").forEach(b=>{const k=b.dataset.k,v=kst[k];b.className=(b.classList.contains("wide")?"wide ":"")+(v==null?"":"k"+v)});
 let msg="";if(W.st.done)msg=W.st.win?t.wWin[Math.min(5,W.st.g.length-1)]:fmt(t.wLose,{w:A});
 else if(W.st.g.length>=3){msg=fmt(t.wHint,{k:t.kinds[W.ans[1]],h:LG()==="tr"?W.ans[3]:W.ans[2]})}
 if(!W.flash)$("wMsg").textContent=msg;$("wAct").hidden=!W.st.done;$("wClock").textContent=clock()}
function wFlash(s){W.flash=1;$("wMsg").textContent=s;const row=$("wGrid").children[W.st.g.length];if(row){row.classList.remove("shake");void row.offsetWidth;row.classList.add("shake")}clearTimeout(W.ft);W.ft=setTimeout(()=>{W.flash=0;wRender(true)},1300)}
function wKey(k){if(!W.ans||W.st.done||W.busy)return;const A=W.ans[0];
 if(k==="Enter"){if(W.cur.length<A.length){wFlash(T().wShort);return}W.st.g.push(W.cur);W.cur="";
  const win=W.st.g[W.st.g.length-1]===A;if(win||W.st.g.length>=6){W.st.done=true;W.st.win=win;const s=wStats();s.p++;if(win){s.w++;s.s=s.last===W.n-1?s.s+1:1;s.b=Math.max(s.b,s.s)}else s.s=0;s.last=W.n;try{localStorage.setItem(WST,JSON.stringify(s))}catch(e){}}
  wSave(W.n,W.st);W.busy=true;wRender(false);setTimeout(()=>{W.busy=false;if(W.st.done){const r=$("wGrid").children[W.st.g.length-1];if(W.st.win&&r){r.classList.add("hop")}}wRender(true)},A.length*120+450);return}
 if(k==="Backspace"){W.cur=W.cur.slice(0,-1);wRender(true);return}
 if(/^[A-Z]$/.test(k)&&W.cur.length<A.length){W.cur+=k;wRender(true);const el=$("wGrid").children[W.st.g.length].children[W.cur.length-1];if(el){el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")}}}
$("wKb").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(b)wKey(b.dataset.k)});
document.addEventListener("keydown",e=>{if($("wordle").hidden||e.ctrlKey||e.metaKey||e.altKey)return;const tg=e.target.tagName;if(tg==="INPUT"||tg==="TEXTAREA")return;
 if(e.key==="Enter"||e.key==="Backspace"){e.preventDefault();wKey(e.key)}else if(/^[a-zA-Z]$/.test(e.key))wKey(e.key.toUpperCase())});
$("wShare").addEventListener("click",()=>{const A=W.ans[0],em=["⬛","🟨","🟩"];const txt=`AniRare Wordle #${W.n} ${W.st.win?W.st.g.length:"X"}/6\n`+W.st.g.map(g=>score(g,A).map(x=>em[x]).join("")).join("\n");
 const done=()=>{$("wShare").textContent=T().wCopied;setTimeout(()=>$("wShare").textContent=T().wShare,1600)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,()=>{prompt("",txt)});else prompt("",txt)});

/* ================= shared store (Top Players, suggestions) ================= */
let DBX=null,USR=null,UID=null,CANW=null,OWNER=false,capP=null;
/* own website: scores and suggestions live in Supabase (tables "leaderboard" and "feedback", see supabase.sql) */
function sbShim(sb){
 const doc=path=>{const[col,id]=path.split("/");return{
  get:async()=>{if(col!=="lb")return{exists:false,data:()=>null};const{data,error}=await sb.from("leaderboard").select("nick,best,at").eq("id",id).maybeSingle();if(error)throw error;return{exists:!!data,data:()=>data}},
  set:async v=>{if(col==="lb"){const{error}=await sb.from("leaderboard").upsert({id,nick:v.nick,best:Math.round(v.best),at:v.at});if(error)throw error;if(window.__lbRefresh)window.__lbRefresh()}
   else if(col==="fb"){const m=v.msgs[v.msgs.length-1];const{error}=await sb.from("feedback").insert({uid:id,text:m.t,lang:String(m.lang||"").slice(0,5)});if(error)throw error}},
  delete:async()=>{}}};
 const collection=()=>{const q={n:25};const api={orderBy:()=>api,limit:n=>{q.n=n;return api},get:async()=>({docs:[]}),
  onSnapshot:(cb,err)=>{let stop=false;const run=async()=>{const{data,error}=await sb.from("leaderboard").select("id,nick,best,at").order("best",{ascending:false}).limit(q.n);if(stop)return;if(error){if(err)err(error);return}cb({metadata:{fromCache:false},docs:data.map(r=>({id:r.id,data:()=>r}))})};
   run();const t=setInterval(run,20000);window.__lbRefresh=run;return()=>{stop=true;clearInterval(t)}}};return api};
 return{doc,collection}}
function caps(){if(capP)return capP;capP=(async()=>{try{const cfg=window.ANIRARE_CONFIG||{};if(cfg.supabaseUrl&&cfg.supabaseAnonKey&&window.supabase){const sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey,{auth:{persistSession:true,storageKey:"anirare-auth"}});let{data:{session}}=await sb.auth.getSession();if(!session){const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;session=r.data.session}UID=session.user.id;CANW=true;OWNER=false;DBX=sbShim(sb);return}const c=window.claude;if(!c||!c.use)return;USR=await c.use("user");DBX=await c.use("db");if(USR){UID=await USR.id();try{CANW=await USR.can("data.write")}catch(e){CANW=null}try{OWNER=!!(await USR.isOwner())}catch(e){OWNER=false}}}catch(e){}})();return capP}
const cleanNick=s=>String(s||"").replace(/[\u0000-\u001f\u007f<>]/g,"").replace(/\s+/g," ").trim().slice(0,16);
const getNick=()=>{try{return localStorage.getItem("anirare-nick")||""}catch(e){return""}};
let LBROWS=null,lbUnsub=null,lbTimer=0;
function lbSubscribe(){if(lbUnsub||!DBX)return;$("lbMsg").textContent=T().lbLoad;lbTimer=setTimeout(()=>{if(!LBROWS)$("lbMsg").textContent=T().lbSlow},10000);
 try{lbUnsub=DBX.collection("lb").orderBy("best","desc").limit(25).onSnapshot(sn=>{if(!sn.metadata.fromCache)clearTimeout(lbTimer);LBROWS=sn.docs.map(d=>({id:d.id,...d.data()}));if($("lbMsg").textContent===T().lbLoad||$("lbMsg").textContent===T().lbSlow)$("lbMsg").textContent="";lbRender();modesTick()},err=>{clearTimeout(lbTimer);$("lbMsg").textContent=T().lbSlow})}catch(e){$("lbMsg").textContent=T().lbSlow}}
function lbRender(){const ol=$("lbList");ol.innerHTML="";const t=T();if(!LBROWS)return;if(!LBROWS.length){const li=document.createElement("li");li.className="empty";li.textContent=t.lbEmpty;ol.appendChild(li);return}
 LBROWS.forEach((r,i)=>{const li=document.createElement("li");if(r.id===UID)li.className="me";const a=document.createElement("span");a.className="rk";a.textContent="#"+(i+1);
  const b=document.createElement("span");b.className="nm";b.textContent=cleanNick(r.nick)||"???";const c=document.createElement("span");c.className="sc";c.textContent=(Number(r.best)||0).toLocaleString()+" M";li.append(a,b,c);ol.appendChild(li)})}
async function lbWrite(best,nick){if(!DBX||!UID)return false;const ref=DBX.doc("lb/"+UID);let cur=null;try{const g=await ref.get();cur=g.exists?g.data():null}catch(e){}
 const b=Math.max(Number(cur&&cur.best)||0,best||0),nk=nick||cleanNick(cur&&cur.nick);if(!nk)return false;if(cur&&cur.best===b&&cur.nick===nk)return true;
 await ref.set({nick:nk,best:b,at:Date.now()});return true}
window.lbAfterRun=async function(t){await caps();const nk=getNick();if(!nk||!DBX||!UID||CANW===false)return;try{await lbWrite(t,nk)}catch(e){}};
$("lbForm").addEventListener("submit",async e=>{e.preventDefault();const t=T();const nk=cleanNick($("lbNick").value);if(nk.length<2){$("lbMsg").textContent=t.lbBad;return}
 try{localStorage.setItem("anirare-nick",nk)}catch(e){}await caps();if(!DBX||!UID){$("lbMsg").textContent=t.lbNo;return}if(CANW===false){$("lbMsg").textContent=t.lbRO;return}
 const btn=e.submitter||$("lbForm").querySelector("button");btn.disabled=true;try{const best=infBest();await lbWrite(best,nk);$("lbMsg").textContent=fmt(t.lbSaved,{m:best.toLocaleString()})}catch(err){$("lbMsg").textContent=err&&err.code==="invalid_argument"?t.lbRO:t.lbErr}btn.disabled=false});
async function openLb(){$("lbNick").value=getNick();$("lbMsg").textContent="";lbRender();await caps();if(!DBX){$("lbMsg").textContent=T().lbNo;return}lbSubscribe();if(CANW===false)$("lbMsg").textContent=T().lbRO;else if(!getNick())$("lbMsg").textContent=T().lbNeed}
/* suggestion box: one document per sender, only the owner can read them all */
$("fbText").addEventListener("input",()=>{$("fbCount").textContent=$("fbText").value.length+" / 800"});
$("fbForm").addEventListener("submit",async e=>{e.preventDefault();const t=T(),txt=$("fbText").value.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g,"").trim().slice(0,800);if(!txt){$("fbMsg").textContent=t.fbEmpty;return}
 await caps();if(!DBX||!UID){$("fbMsg").textContent=t.fbNo;return}if(CANW===false){$("fbMsg").textContent=t.fbRO;return}
 $("fbSend").disabled=true;try{const ref=DBX.doc("fb/"+UID);let msgs=[];try{const g=await ref.get();if(g.exists&&Array.isArray(g.data().msgs))msgs=g.data().msgs.slice(-29)}catch(e){}
  msgs.push({t:txt,at:Date.now(),lang:LG()||"en"});await ref.set({msgs,last:Date.now()});$("fbText").value="";$("fbCount").textContent="0 / 800";$("fbMsg").textContent=t.fbSent;if(OWNER)fbInbox()}
 catch(err){$("fbMsg").textContent=err&&err.code==="invalid_argument"?t.fbRO:t.fbErr}$("fbSend").disabled=false});
async function fbInbox(){const ul=$("fbList"),t=T();ul.innerHTML="";try{const sn=await DBX.collection("fb").get();const all=[];sn.docs.forEach(d=>{const m=(d.data()||{}).msgs;if(Array.isArray(m))m.forEach((x,i)=>all.push({doc:d.id,i,...x}))});all.sort((a,b)=>(b.at||0)-(a.at||0));
 if(!all.length){const li=document.createElement("li");li.className="empty";li.textContent=t.fbNone;ul.appendChild(li);return}
 all.forEach(m=>{const li=document.createElement("li");const h=document.createElement("div");h.className="fbh";h.textContent=new Date(m.at||0).toLocaleString()+" · "+String(m.lang||"").toUpperCase()+" · "+m.doc.slice(0,6);
  const p=document.createElement("p");p.textContent=String(m.t||"");const del=document.createElement("button");del.className="ob";del.style.setProperty("--c","#ff8a8a");del.textContent=t.fbDel;
  del.addEventListener("click",async()=>{del.disabled=true;try{const ref=DBX.doc("fb/"+m.doc);const g=await ref.get();if(g.exists){const ms=(g.data().msgs||[]).filter(x=>!(x.at===m.at&&x.t===m.t));if(ms.length)await ref.set({msgs:ms,last:g.data().last||Date.now()});else await ref.delete()}fbInbox()}catch(e){del.disabled=false}});
  h.appendChild(del);li.append(h,p);ul.appendChild(li)})}catch(e){const li=document.createElement("li");li.className="empty";li.textContent=t.lbSlow;ul.appendChild(li)}}
$("fbRef").addEventListener("click",fbInbox);

async function openFb(){$("fbMsg").textContent="";$("fbText").placeholder=T().fbPh;await caps();if(!DBX){$("fbMsg").textContent=T().fbNo;return}if(OWNER){$("fbInbox").hidden=false;fbInbox()}}

/* ================= navigation, cards, language ================= */
function goPanel(id){try{stopSolo()}catch(e){}show(id);window.scrollTo(0,0);if(id==="wordle"){wInit();wRender(true)}if(id==="lb")openLb();if(id==="fb")openFb()}
$("goW").addEventListener("click",()=>goPanel("wordle"));$("goLb").addEventListener("click",()=>goPanel("lb"));$("goFb").addEventListener("click",()=>goPanel("fb"));
$("goParty").addEventListener("click",()=>setMode("party"));$("lbPlay").addEventListener("click",()=>begin("inf"));
document.querySelectorAll("[data-home]").forEach(b=>b.addEventListener("click",()=>setMode("daily")));
$("hTR").addEventListener("click",()=>setLang("tr"));$("hEN").addEventListener("click",()=>setLang("en"));
window.modesTick=function(){const t=T(),c=clock();
 if(!$("start").hidden){let sv=null;try{sv=loadDaily()}catch(e){}$("goSt").textContent=sv&&sv.done?fmt(t.doneIn,{t:c}):sv?t.resume:t.play;
  const b=(()=>{try{return infBest()}catch(e){return 0}})();$("goInfSt").textContent=b?fmt(t.best,{m:b.toLocaleString()}):t.play;
  const n=today(),ws=wLoad(n);$("goWD").textContent=fmt(t.dWordT,{t:wAns(n)[4]});$("goWSt").textContent=ws.done?fmt(ws.win?t.wSolved:t.wLost,{n:ws.g.length,t:c}):ws.g.length?fmt(t.wGoing,{n:ws.g.length}):t.wNew;
  let r=-1;if(LBROWS&&UID)r=LBROWS.findIndex(x=>x.id===UID);$("goLbSt").textContent=r>=0?fmt(t.lbYou,{r:r+1,m:(Number(LBROWS[r].best)||0).toLocaleString()}):t.lbSee}
 if(!$("wordle").hidden){if(W.n!==today()){W.n=-1;wInit()}$("wClock").textContent=c}};
window.modesLang=function(){const t=T();document.querySelectorAll("[data-m]").forEach(e=>{const v=t[e.dataset.m];if(typeof v==="string")e.textContent=v});
 $("hTR").setAttribute("aria-pressed",LG()==="tr");$("hEN").setAttribute("aria-pressed",LG()!=="tr");$("fbText").placeholder=t.fbPh;
 if(!$("wordle").hidden)wRender(true);if(!$("lb").hidden)lbRender();modesTick()};
modesLang();
})();
