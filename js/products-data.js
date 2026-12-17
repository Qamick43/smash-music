// Товары. Цены в тенге (примерные). Фото лежат в img/<id>.png. w,h: размер в мм
const P=(id,type,name,price,ru,en,kk,w,h)=>({id,type,name,price,desc:{ru,en,kk},w,h,img:type==='amp'?`img/${id}.png`:''});
const PRODUCTS=[
P('fender-stratocaster','guitar','Fender Stratocaster',420000,'Универсальная электрогитара','Versatile electric guitar','Әмбебап электр гитара'),
P('yamaha-pacifica','guitar','Yamaha Pacifica 112V',165000,'Хороший выбор для начала','Great first guitar','Бастаушыларға қолайлы'),
P('marshall-mg30fx','amp','Marshall MG30FX',165000,'Комбоусилитель 30 Вт с эффектами','30 W combo with effects','Эффектілері бар 30 Вт комбо'),
P('yerasov','amp','Yerasov (комбо)',95000,'Комбоусилитель','Combo amp','Комбо күшейткіш'),
P('boss-cube','amp','Boss Cube Street II',190000,'Портативный комбоусилитель','Portable combo amp','Портативті комбо күшейткіш'),
P('orange-crush','amp','Orange Crush Bass 25',120000,'Басовый комбоусилитель 25 Вт','25 W bass combo','25 Вт бас комбо'),
P('cable','cable','Инструментальный кабель 3 м',6000,'Jack 6,3 мм','6.3 mm jack','6,3 мм ұяшық'),
P('case','case','Чехол для электрогитары',18000,'Мягкий, с ремнями','Padded gig bag','Жұмсақ, белдігі бар'),
P('boss-ds1','pedal','Boss DS-1',38000,'Педаль дисторшн','Distortion pedal','Дисторшн педалі',73,129),
P('tube-screamer','pedal','Ibanez TS9',72000,'Педаль овердрайв','Overdrive pedal','Овердрайв педалі',74,124),
P('boss-dd8','pedal','Boss DD-8',95000,'Педаль дилей','Delay pedal','Дилей педалі',73,129),
];
// новые товары с фото из папки img
PRODUCTS.unshift(...[
P("eb-pink","cable","Ernie Ball, розовый 5,49 м",14000,"Инструментальный кабель, Jack 6,3 мм","Instrument cable, 6.3 mm jack","Аспап кабелі, 6,3 мм"),
P("eb-neon","cable","Ernie Ball, неоновый 3,05 м",11000,"Инструментальный кабель, Jack 6,3 мм","Instrument cable, 6.3 mm jack","Аспап кабелі, 6,3 мм"),
P("irin","cable","IRIN в оплётке",5000,"Инструментальный кабель, Jack 6,3 мм","Instrument cable, 6.3 mm jack","Аспап кабелі, 6,3 мм"),
P("prs-blue","guitar","PRS SE Paul's Guitar",520000,"Электрогитара","Electric guitar","Электр гитара"),
P("prs-red","guitar","PRS SE CE 24 Satin",310000,"Электрогитара","Electric guitar","Электр гитара"),
P("gibson-zw","guitar","Gibson Les Paul Zakk Wylde",3200000,"Электрогитара","Electric guitar","Электр гитара"),
P("strandberg","guitar","Strandberg Boden",1100000,"Электрогитара","Electric guitar","Электр гитара"),
P("vox-wah","pedal","Vox Wah",95000,"Педаль вау","Wah pedal","Вау педалі",102,252),
P("flashback","pedal","TC Electronic Flashback 2",85000,"Дилей и лупер","Delay and looper","Дилей және лупер",72,122),
P("demonfx","pedal","Demonfx Centaur",35000,"Педаль овердрайв","Overdrive pedal","Овердрайв педалі",115,90),
P("maxon-fl9","pedal","Maxon FL-9",80000,"Педаль фленжер","Flanger pedal","Фленжер педалі",74,124),
P("boss-dm2w","pedal","Boss DM-2W",95000,"Аналоговый дилей","Analog delay","Аналогты дилей",73,129),
P("ampero","pedal","Hotone Ampero Mini",110000,"Процессор эффектов","Multi-effects unit","Эффект процессоры",151,92)
].map(p=>(p.img=`img/${p.id}.png`,p)));
PRODUCTS.push(...[
P('joyo-ps5','power','JOYO Power Supply 5',35000,'Блок питания, 8 выходов','Power supply, 8 outputs','Қуат блогы, 8 шығыс',168,84),
P('nux-zeus','power','NUX Zeus',75000,'Изолированный блок питания, 10 выходов','Isolated power supply, 10 outputs','Оқшауланған қуат блогы, 10 шығыс',190,100)
].map(p=>(p.img=`img/${p.id}.png`,p)));
const byId=id=>PRODUCTS.find(p=>p.id===id);

// ===== Расширенный ассортимент: тип|название|цена ₸|статья английской Википедии =====
const KIND={guitar:['Электрогитара','Electric guitar','Электр гитара'],acoustic:['Акустический инструмент','Acoustic instrument','Акустикалық аспап'],
bass:['Бас-гитара','Bass guitar','Бас гитара'],keys:['Клавишные','Keyboard instrument','Пернелі аспап'],drums:['Ударные','Percussion','Соқпалы аспап'],
strings:['Струнные','String instrument','Ішекті аспап'],wind:['Духовые','Wind instrument','Үрмелі аспап'],pedal:['Педаль эффектов','Effects pedal','Эффект педалі']};
`guitar|Gibson Les Paul|980000|Gibson Les Paul
guitar|Fender Telecaster|390000|Fender Telecaster
guitar|Gibson SG|750000|Gibson SG
guitar|Fender Jazzmaster|480000|Fender Jazzmaster
guitar|Fender Jaguar|470000|Fender Jaguar
guitar|Gibson Flying V|890000|Gibson Flying V
guitar|Gibson Explorer|870000|Gibson Explorer
guitar|Gibson ES-335|1200000|Gibson ES-335
acoustic|Классическая гитара|60000|Classical guitar
acoustic|Акустическая гитара|75000|Acoustic guitar
acoustic|Укулеле|25000|Ukulele
acoustic|Банджо|110000|Banjo
acoustic|Мандолина|95000|Mandolin
bass|Fender Precision Bass|450000|Fender Precision Bass
bass|Fender Jazz Bass|470000|Fender Jazz Bass
keys|Синтезатор|180000|Synthesizer
keys|Цифровое пианино|250000|Digital piano
keys|Пианино|900000|Upright piano
keys|Аккордеон|220000|Accordion
drums|Ударная установка|320000|Drum kit
drums|Кахон|35000|Cajón
drums|Джембе|40000|Djembe
drums|Бонго|28000|Bongo drum
drums|Ксилофон|45000|Xylophone
strings|Скрипка|90000|Violin
strings|Альт|120000|Viola
strings|Виолончель|280000|Cello
strings|Контрабас|600000|Double bass
strings|Арфа|1500000|Harp
strings|Домбра|45000|Dombra
strings|Кобыз|120000|Kobyz
wind|Флейта|80000|Western concert flute
wind|Кларнет|160000|Clarinet
wind|Саксофон|390000|Saxophone
wind|Труба|150000|Trumpet
wind|Тромбон|210000|Trombone
wind|Губная гармошка|9000|Harmonica
pedal|Big Muff|55000|Big Muff
pedal|Pro Co RAT|60000|Pro Co RAT`.split('\n').forEach((s,i)=>{const [t,name,price,wiki]=s.split('|'),[ru,en,kk]=KIND[t];
  const p=P('x'+i,t,name,+price,ru,en,kk,...(t==='pedal'?[110,140]:[]));p.wiki=wiki;PRODUCTS.push(p)});

// ===== Фото из Википедии (только свободные) =====
const WIKI={'fender-stratocaster':'Fender Stratocaster','yamaha-pacifica':'Yamaha Pacifica',
cable:'Phone connector (audio)',case:'Gig bag','boss-ds1':'Boss DS-1','tube-screamer':'Ibanez Tube Screamer'};
PRODUCTS.forEach(p=>p.wiki=p.wiki||WIKI[p.id]);
function usePhotos(map){
  PRODUCTS.forEach(p=>{if(map[p.wiki])p.img=map[p.wiki]});
  const hero=document.querySelector('.hero-img img'),h=map['Fender Stratocaster']; if(hero&&h)hero.src=h;
}
async function loadPhotos(){
  const titles=[...new Set(PRODUCTS.map(p=>p.wiki).filter(Boolean))],map={};
  try{usePhotos(JSON.parse(localStorage.getItem('sm_photos'))||{})}catch(e){}
  for(let i=0;i<titles.length;i+=40){
    const part=titles.slice(i,i+40);
    try{
      const q=(await (await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilimit=50&titles='+encodeURIComponent(part.join('|')))).json()).query;
      part.forEach(t=>{let n=t;[q.normalized,q.redirects].forEach(l=>{const r=(l||[]).find(x=>x.from===n);if(r)n=r.to});
        const page=Object.values(q.pages).find(x=>x.title===n);if(page&&page.thumbnail)map[t]=page.thumbnail.source});
    }catch(e){console.warn('Фото не загрузились',e)}
  }
  if(Object.keys(map).length){try{localStorage.setItem('sm_photos',JSON.stringify(map))}catch(e){}usePhotos(map);document.dispatchEvent(new Event('sm:render'))}
}
document.addEventListener('DOMContentLoaded',loadPhotos);
