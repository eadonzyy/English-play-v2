import { AiRemote } from './aiRemote.js';
const TEMPLATES = [
  '{name}正在學「{char}」這個字。',
  '今天我們用「{char}」組成「{word}」這個詞。',
  '小朋友可以在生活中找到「{word}」。',
  '老師請大家用「{char}」說一句完整的話。'
];

const RADICAL_AI_LIBRARY = {
  木: { name: '木部', title: '木部森林', emoji: '🌳', meaning: '多與樹木、木材、植物或木製品有關。', story: '「木」像一棵有樹幹、樹枝和樹根的樹。', origin: ['🌳', '𣎳', '木', '木'] },
  日: { name: '日部', title: '日部太陽島', emoji: '☀️', meaning: '多與太陽、時間、明暗、天氣有關。', story: '「日」原本像太陽，中間一點表示太陽的光。', origin: ['☀️', '⊙', '日', '日'] },
  口: { name: '口部', title: '口部聲音村', emoji: '👄', meaning: '多與嘴巴、說話、聲音、吃喝、語氣有關。', story: '「口」像人的嘴巴，也常用來表示說話或聲音。', origin: ['👄', '□', '口', '口'] },
  虫: { name: '虫部', title: '虫部昆蟲谷', emoji: '🐛', meaning: '多與蛇、昆蟲或小動物有關。', story: '「虫」古時像蛇或蟲的形狀，後來常用於昆蟲相關漢字。', origin: ['🐛', '𧈧', '虫', '虫'] },
  水: { name: '水部', title: '水部河流島', emoji: '💧', meaning: '多與水、河流、液體、清洗或天氣有關。', story: '「水」像水流分成幾道的樣子，三點水「氵」是常見變形。', origin: ['💧', '川', '水', '氵'] },
  火: { name: '火部', title: '火部光熱谷', emoji: '🔥', meaning: '多與火焰、光、熱、燃燒或煮食有關。', story: '「火」像火苗向上燃燒的樣子。', origin: ['🔥', '火', '火', '灬'] },
  土: { name: '土部', title: '土部大地村', emoji: '🟫', meaning: '多與土地、地方、建築或地面有關。', story: '「土」像地上冒出的土堆，也表示土地。', origin: ['⛰️', '土', '土', '土'] },
  艸: { name: '艸部', title: '草部花園', emoji: '🌿', meaning: '多與草木、花卉、植物或蔬菜有關。', story: '「艸」像兩棵小草，常寫作草字頭「艹」。', origin: ['🌿', '艸', '艹', '艹'] },
  女: { name: '女部', title: '女部家庭村', emoji: '👧', meaning: '多與女性、親屬或人的稱呼有關。', story: '「女」古字像跪坐的人形，後來用作女性相關部首。', origin: ['👧', '女', '女', '女'] },
  人: { name: '人部', title: '人部朋友街', emoji: '🧒', meaning: '多與人、動作、身份或性格有關。', story: '「人」像一個側身站立的人，單人旁「亻」是常見變形。', origin: ['🧒', '人', '人', '亻'] },
  心: { name: '心部', title: '心部感受屋', emoji: '❤️', meaning: '多與心情、想法、感受或意志有關。', story: '「心」古字像心臟形狀，豎心旁「忄」是常見變形。', origin: ['❤️', '心', '心', '忄'] },
  手: { name: '手部', title: '手部動作場', emoji: '✋', meaning: '多與手部動作、拿取、拍打或操作有關。', story: '「手」像手掌和手指，提手旁「扌」是常見變形。', origin: ['✋', '手', '手', '扌'] },
  言: { name: '言部', title: '言部說話城', emoji: '💬', meaning: '多與語言、說話、請求、閱讀或記錄有關。', story: '「言」表示說出的話，言字旁「訁」是常見簡化或變形。', origin: ['💬', '言', '言', '訁'] },
  足: { name: '足部', title: '足部運動場', emoji: '🦶', meaning: '多與腳、行走、跑跳或運動有關。', story: '「足」表示腳，也表示足夠。', origin: ['🦶', '足', '足', '𧾷'] },
  金: { name: '金部', title: '金部寶藏山', emoji: '🔔', meaning: '多與金屬、錢幣、工具或聲音有關。', story: '「金」本指金屬，金字旁「釒」常見於金屬相關字。', origin: ['🔔', '金', '金', '釒'] },
  目: { name: '目部', title: '目部觀察台', emoji: '👀', meaning: '多與眼睛、觀看、睡眠或視覺有關。', story: '「目」像一隻眼睛。', origin: ['👀', '目', '目', '目'] },
  月: { name: '月部', title: '月部身體島', emoji: '🌙', meaning: '可與月亮、時間有關，也常與身體部位有關。', story: '「月」像月亮；作肉月旁時常表示身體。', origin: ['🌙', '月', '月', '月'] },
  門: { name: '門部', title: '門部房屋城', emoji: '🚪', meaning: '多與門、房屋、開關或出入有關。', story: '「門」像兩扇門。', origin: ['🚪', '門', '門', '門'] },
  犬: { name: '犬部', title: '犬部動物園', emoji: '🐶', meaning: '多與狗、獸類或動物有關。', story: '「犬」像狗的形狀，反犬旁「犭」常見於動物相關字。', origin: ['🐶', '犬', '犬', '犭'] },
  魚: { name: '魚部', title: '魚部海洋館', emoji: '🐟', meaning: '多與魚類或水中動物有關。', story: '「魚」古字像魚的形狀。', origin: ['🐟', '魚', '魚', '魚'] },
  鳥: { name: '鳥部', title: '鳥部天空林', emoji: '🐦', meaning: '多與鳥類或飛行動物有關。', story: '「鳥」古字像有頭、身、翅和尾巴的鳥。', origin: ['🐦', '鳥', '鳥', '鳥'] },
  車: { name: '車部', title: '車部交通城', emoji: '🚗', meaning: '多與車輛、輪子或交通有關。', story: '「車」古字像有輪子的車。', origin: ['🚗', '車', '車', '車'] },
  雨: { name: '雨部', title: '雨部天氣站', emoji: '🌧️', meaning: '多與雨雪雷電、雲霧或天氣有關。', story: '「雨」像天空落下雨點。', origin: ['🌧️', '雨', '雨', '雨'] },
  食: { name: '食部', title: '食部美味屋', emoji: '🍚', meaning: '多與食物、飲食或飢飽有關。', story: '「食」表示吃飯與食物。', origin: ['🍚', '食', '食', '飠'] },
  貝: { name: '貝部', title: '貝部財寶灣', emoji: '🐚', meaning: '多與財物、買賣、價值或貝殼有關。', story: '古代曾用貝殼作貨幣，所以「貝」常與錢財有關。', origin: ['🐚', '貝', '貝', '貝'] },
  糸: { name: '糸部', title: '糸部織線坊', emoji: '🧵', meaning: '多與絲線、織物、連接或顏色有關。', story: '「糸」像一束絲線，絞絲旁「糹」常用於線織相關字。', origin: ['🧵', '糸', '糹', '糹'] }
};

const CHAR_AI_LIBRARY = {
  木: { radicalKey: '木', structure: '獨體', pinyin: 'mù', jyutping: 'muk6', meaning: '樹木、木材', words: ['木頭', '木馬', '樹木'], component: '', imageHint: '樹木' },
  林: { radicalKey: '木', structure: '左右', pinyin: 'lín', jyutping: 'lam4', meaning: '很多樹木', words: ['森林', '樹林'], component: '木', imageHint: '樹林' },
  森: { radicalKey: '木', structure: '品字形', pinyin: 'sēn', jyutping: 'sam1', meaning: '樹很多', words: ['森林', '森嚴'], component: '林', imageHint: '森林' },
  村: { radicalKey: '木', structure: '左右', pinyin: 'cūn', jyutping: 'cyun1', meaning: '村莊', words: ['村子', '鄉村'], component: '寸', imageHint: '村莊' },
  校: { radicalKey: '木', structure: '左右', pinyin: 'xiào', jyutping: 'haau6', meaning: '學校', words: ['學校', '校園'], component: '交', imageHint: '學校' },
  樹: { radicalKey: '木', structure: '左右', pinyin: 'shù', jyutping: 'syu6', meaning: '樹木', words: ['大樹', '樹枝'], component: '尌', imageHint: '大樹' },
  日: { radicalKey: '日', structure: '獨體', pinyin: 'rì', jyutping: 'jat6', meaning: '太陽、日子', words: ['日子', '生日'], component: '', imageHint: '太陽' },
  早: { radicalKey: '日', structure: '上下', pinyin: 'zǎo', jyutping: 'zou2', meaning: '早上', words: ['早安', '早上'], component: '十', imageHint: '早晨' },
  明: { radicalKey: '日', structure: '左右', pinyin: 'míng', jyutping: 'ming4', meaning: '明亮', words: ['明天', '明亮'], component: '月', imageHint: '日月明' },
  晴: { radicalKey: '日', structure: '左右', pinyin: 'qíng', jyutping: 'cing4', meaning: '天氣晴朗', words: ['晴天', '晴朗'], component: '青', imageHint: '晴天' },
  口: { radicalKey: '口', structure: '獨體', pinyin: 'kǒu', jyutping: 'hau2', meaning: '嘴巴', words: ['人口', '口水'], component: '', imageHint: '嘴巴' },
  吃: { radicalKey: '口', structure: '左右', pinyin: 'chī', jyutping: 'hek3', meaning: '把食物放入口中', words: ['吃飯', '吃東西'], component: '乞', imageHint: '吃飯' },
  叫: { radicalKey: '口', structure: '左右', pinyin: 'jiào', jyutping: 'giu3', meaning: '喊叫', words: ['叫聲', '大叫'], component: '丩', imageHint: '叫喊' },
  唱: { radicalKey: '口', structure: '左右', pinyin: 'chàng', jyutping: 'coeng3', meaning: '唱歌', words: ['唱歌', '合唱'], component: '昌', imageHint: '唱歌' },
  問: { radicalKey: '口', structure: '包圍', pinyin: 'wèn', jyutping: 'man6', meaning: '發問', words: ['問題', '請問'], component: '門', imageHint: '提問' },
  虫: { radicalKey: '虫', structure: '獨體', pinyin: 'chóng', jyutping: 'cung4', meaning: '蟲', words: ['小虫', '昆虫'], component: '', imageHint: '小蟲' },
  蝴: { radicalKey: '虫', structure: '左右', pinyin: 'hú', jyutping: 'wu4', meaning: '蝴蝶的蝴', words: ['蝴蝶'], component: '胡', imageHint: '蝴蝶' },
  蝶: { radicalKey: '虫', structure: '左右', pinyin: 'dié', jyutping: 'dip6', meaning: '蝴蝶', words: ['蝴蝶', '彩蝶'], component: '枼', imageHint: '蝴蝶' },
  蜂: { radicalKey: '虫', structure: '左右', pinyin: 'fēng', jyutping: 'fung1', meaning: '蜜蜂', words: ['蜜蜂', '蜂蜜'], component: '夆', imageHint: '蜜蜂' },
  水: { radicalKey: '水', structure: '獨體', pinyin: 'shuǐ', jyutping: 'seoi2', meaning: '水、液體', words: ['水杯', '喝水', '雨水'], component: '', imageHint: '水滴' },
  河: { radicalKey: '水', structure: '左右', pinyin: 'hé', jyutping: 'ho4', meaning: '河流', words: ['河水', '小河'], component: '可', imageHint: '河流' },
  海: { radicalKey: '水', structure: '左右', pinyin: 'hǎi', jyutping: 'hoi2', meaning: '大海', words: ['大海', '海邊'], component: '每', imageHint: '海洋' },
  湖: { radicalKey: '水', structure: '左右', pinyin: 'hú', jyutping: 'wu4', meaning: '湖泊', words: ['湖水', '西湖'], component: '胡', imageHint: '湖泊' },
  清: { radicalKey: '水', structure: '左右', pinyin: 'qīng', jyutping: 'cing1', meaning: '清潔、清楚', words: ['清水', '清楚'], component: '青', imageHint: '清水' },
  火: { radicalKey: '火', structure: '獨體', pinyin: 'huǒ', jyutping: 'fo2', meaning: '火焰', words: ['火山', '大火'], component: '', imageHint: '火焰' },
  灶: { radicalKey: '火', structure: '左右', pinyin: 'zào', jyutping: 'zou3', meaning: '用來生火煮飯的爐具或地方。', words: ['爐灶', '灶台', '灶火'], component: '土', imageHint: '爐灶' },
  炒: { radicalKey: '火', structure: '左右', pinyin: 'chǎo', jyutping: 'caau2', meaning: '把食物放在鍋裡加熱翻動。', words: ['炒菜', '炒飯'], component: '少', imageHint: '炒菜' },
  炊: { radicalKey: '火', structure: '左右', pinyin: 'chuī', jyutping: 'ceoi1', meaning: '煮飯或燒火做飯。', words: ['炊煙', '炊具'], component: '欠', imageHint: '炊煙' },
  炸: { radicalKey: '火', structure: '左右', pinyin: 'zhà', jyutping: 'zaa3', meaning: '用熱油或火力使食物變熟，也可表示爆開。', words: ['油炸', '炸魚'], component: '乍', imageHint: '炸魚' },
  炎: { radicalKey: '火', structure: '上下', pinyin: 'yán', jyutping: 'jim4', meaning: '很熱，兩個火表示火勢旺。', words: ['炎熱', '發炎'], component: '火', imageHint: '火很旺' },
  煙: { radicalKey: '火', structure: '左右', pinyin: 'yān', jyutping: 'jin1', meaning: '物品燃燒時冒出的氣體。', words: ['煙火', '煙霧', '炊煙'], component: '垔', imageHint: '煙霧' },
  煤: { radicalKey: '火', structure: '左右', pinyin: 'méi', jyutping: 'mui4', meaning: '可以燃燒取熱的黑色礦物。', words: ['煤炭', '煤氣'], component: '某', imageHint: '煤炭' },
  烤: { radicalKey: '火', structure: '左右', pinyin: 'kǎo', jyutping: 'haau1', meaning: '用火或高溫把食物弄熟。', words: ['烤肉', '燒烤'], component: '考', imageHint: '燒烤' },
  燒: { radicalKey: '火', structure: '左右', pinyin: 'shāo', jyutping: 'siu1', meaning: '使東西著火或用火加熱。', words: ['燒火', '燒烤', '發燒'], component: '堯', imageHint: '火燒' },
  熱: { radicalKey: '火', structure: '上下', pinyin: 'rè', jyutping: 'jit6', meaning: '溫度高。', words: ['熱水', '炎熱', '熱天'], component: '埶', imageHint: '熱天' },
  燈: { radicalKey: '火', structure: '左右', pinyin: 'dēng', jyutping: 'dang1', meaning: '照明工具。', words: ['電燈', '燈光'], component: '登', imageHint: '燈光' },
  煮: { radicalKey: '火', structure: '上下', pinyin: 'zhǔ', jyutping: 'zyu2', meaning: '把食物放在水或湯裡加熱弄熟。', words: ['煮飯', '煮菜'], component: '者', imageHint: '煮飯' },
  照: { radicalKey: '火', structure: '上下', pinyin: 'zhào', jyutping: 'ziu3', meaning: '光線照射，也可表示拍照或照顧。', words: ['照明', '照相', '照顧'], component: '昭', imageHint: '照明' },
  熟: { radicalKey: '火', structure: '上下', pinyin: 'shú', jyutping: 'suk6', meaning: '食物煮好，也表示熟悉。', words: ['熟飯', '成熟', '熟悉'], component: '孰', imageHint: '熟食' },
  草: { radicalKey: '艸', structure: '上下', pinyin: 'cǎo', jyutping: 'cou2', meaning: '小草', words: ['小草', '青草'], component: '早', imageHint: '草地' },
  花: { radicalKey: '艸', structure: '上下', pinyin: 'huā', jyutping: 'faa1', meaning: '花朵', words: ['花朵', '花園'], component: '化', imageHint: '花' },
  茶: { radicalKey: '艸', structure: '上下', pinyin: 'chá', jyutping: 'caa4', meaning: '茶葉或茶水', words: ['喝茶', '茶葉'], component: '余', imageHint: '茶杯' },
  好: { radicalKey: '女', structure: '左右', pinyin: 'hǎo', jyutping: 'hou2', meaning: '美好、可以', words: ['好人', '好朋友'], component: '子', imageHint: '好朋友' },
  媽: { radicalKey: '女', structure: '左右', pinyin: 'mā', jyutping: 'maa1', meaning: '媽媽', words: ['媽媽', '媽咪'], component: '馬', imageHint: '媽媽' },
  妹: { radicalKey: '女', structure: '左右', pinyin: 'mèi', jyutping: 'mui6', meaning: '妹妹', words: ['妹妹'], component: '未', imageHint: '妹妹' },
  你: { radicalKey: '人', structure: '左右', pinyin: 'nǐ', jyutping: 'nei5', meaning: '第二人稱', words: ['你好', '你們'], component: '爾', imageHint: '朋友打招呼' },
  他: { radicalKey: '人', structure: '左右', pinyin: 'tā', jyutping: 'taa1', meaning: '第三人稱', words: ['他們', '他人'], component: '也', imageHint: '一個人' },
  們: { radicalKey: '人', structure: '左右', pinyin: 'men', jyutping: 'mun4', meaning: '表示多人', words: ['我們', '你們'], component: '門', imageHint: '很多人' },
  想: { radicalKey: '心', structure: '上下', pinyin: 'xiǎng', jyutping: 'soeng2', meaning: '思考、希望', words: ['想法', '想念'], component: '相', imageHint: '想一想' },
  忙: { radicalKey: '心', structure: '左右', pinyin: 'máng', jyutping: 'mong4', meaning: '事情多', words: ['很忙', '忙碌'], component: '亡', imageHint: '忙碌' },
  打: { radicalKey: '手', structure: '左右', pinyin: 'dǎ', jyutping: 'daa2', meaning: '用手拍擊或做動作', words: ['打球', '打開'], component: '丁', imageHint: '打球' },
  抱: { radicalKey: '手', structure: '左右', pinyin: 'bào', jyutping: 'pou5', meaning: '用手臂抱住', words: ['擁抱', '抱住'], component: '包', imageHint: '擁抱' },
  掃: { radicalKey: '手', structure: '左右', pinyin: 'sǎo', jyutping: 'sou3', meaning: '清掃', words: ['掃地', '打掃'], component: '帚', imageHint: '掃地' },
  話: { radicalKey: '言', structure: '左右', pinyin: 'huà', jyutping: 'waa6', meaning: '說出的語句', words: ['說話', '電話'], component: '舌', imageHint: '說話' },
  說: { radicalKey: '言', structure: '左右', pinyin: 'shuō', jyutping: 'syut3', meaning: '講話', words: ['說話', '小說'], component: '兌', imageHint: '說話' },
  請: { radicalKey: '言', structure: '左右', pinyin: 'qǐng', jyutping: 'cing2', meaning: '有禮貌地要求', words: ['請問', '請坐'], component: '青', imageHint: '請坐' },
  跑: { radicalKey: '足', structure: '左右', pinyin: 'pǎo', jyutping: 'paau2', meaning: '快走', words: ['跑步', '跑道'], component: '包', imageHint: '跑步' },
  跳: { radicalKey: '足', structure: '左右', pinyin: 'tiào', jyutping: 'tiu3', meaning: '跳起來', words: ['跳高', '跳舞'], component: '兆', imageHint: '跳躍' },
  路: { radicalKey: '足', structure: '左右', pinyin: 'lù', jyutping: 'lou6', meaning: '道路', words: ['馬路', '道路'], component: '各', imageHint: '道路' },
  錢: { radicalKey: '金', structure: '左右', pinyin: 'qián', jyutping: 'cin4', meaning: '貨幣', words: ['金錢', '零錢'], component: '戔', imageHint: '錢幣' },
  銀: { radicalKey: '金', structure: '左右', pinyin: 'yín', jyutping: 'ngan4', meaning: '銀色金屬', words: ['銀行', '銀色'], component: '艮', imageHint: '銀色' },
  地: { radicalKey: '土', structure: '左右', pinyin: 'dì', jyutping: 'dei6', meaning: '土地、地方', words: ['土地', '地方'], component: '也', imageHint: '地面' },
  城: { radicalKey: '土', structure: '左右', pinyin: 'chéng', jyutping: 'sing4', meaning: '城市、城牆', words: ['城市', '城堡'], component: '成', imageHint: '城市' },
  睛: { radicalKey: '目', structure: '左右', pinyin: 'jīng', jyutping: 'zing1', meaning: '眼珠', words: ['眼睛'], component: '青', imageHint: '眼睛' },
  看: { radicalKey: '目', structure: '上下', pinyin: 'kàn', jyutping: 'hon3', meaning: '觀看', words: ['看見', '看看'], component: '手', imageHint: '看東西' },
  朋: { radicalKey: '月', structure: '左右', pinyin: 'péng', jyutping: 'pang4', meaning: '朋友', words: ['朋友'], component: '月', imageHint: '朋友' },
  腳: { radicalKey: '月', structure: '左右', pinyin: 'jiǎo', jyutping: 'goek3', meaning: '腳', words: ['雙腳', '腳步'], component: '卻', imageHint: '腳' },
  門: { radicalKey: '門', structure: '獨體', pinyin: 'mén', jyutping: 'mun4', meaning: '房屋出入口', words: ['大門', '門口'], component: '', imageHint: '門' },
  間: { radicalKey: '門', structure: '包圍', pinyin: 'jiān', jyutping: 'gaan1', meaning: '中間、房間', words: ['中間', '房間'], component: '日', imageHint: '房間' },
  狗: { radicalKey: '犬', structure: '左右', pinyin: 'gǒu', jyutping: 'gau2', meaning: '狗', words: ['小狗', '狗兒'], component: '句', imageHint: '小狗' },
  貓: { radicalKey: '犬', structure: '左右', pinyin: 'māo', jyutping: 'maau1', meaning: '貓', words: ['小貓', '貓咪'], component: '苗', imageHint: '小貓' },
  魚: { radicalKey: '魚', structure: '獨體', pinyin: 'yú', jyutping: 'jyu4', meaning: '魚類', words: ['小魚', '魚兒'], component: '', imageHint: '魚' },
  鳥: { radicalKey: '鳥', structure: '獨體', pinyin: 'niǎo', jyutping: 'niu5', meaning: '鳥類', words: ['小鳥', '鳥兒'], component: '', imageHint: '小鳥' },
  車: { radicalKey: '車', structure: '獨體', pinyin: 'chē', jyutping: 'ce1', meaning: '車輛', words: ['汽車', '火車'], component: '', imageHint: '車' },
  雷: { radicalKey: '雨', structure: '上下', pinyin: 'léi', jyutping: 'leoi4', meaning: '打雷', words: ['雷聲', '雷雨'], component: '田', imageHint: '雷雨' },
  雪: { radicalKey: '雨', structure: '上下', pinyin: 'xuě', jyutping: 'syut3', meaning: '雪花', words: ['下雪', '白雪'], component: '彐', imageHint: '雪花' },
  飯: { radicalKey: '食', structure: '左右', pinyin: 'fàn', jyutping: 'faan6', meaning: '米飯、吃飯', words: ['吃飯', '米飯'], component: '反', imageHint: '飯碗' },
  餓: { radicalKey: '食', structure: '左右', pinyin: 'è', jyutping: 'ngo6', meaning: '肚子想吃東西', words: ['肚餓', '很餓'], component: '我', imageHint: '肚子餓' },
  買: { radicalKey: '貝', structure: '上下', pinyin: 'mǎi', jyutping: 'maai5', meaning: '購買', words: ['買東西', '買書'], component: '罒', imageHint: '買東西' },
  紅: { radicalKey: '糸', structure: '左右', pinyin: 'hóng', jyutping: 'hung4', meaning: '紅色', words: ['紅色', '紅花'], component: '工', imageHint: '紅色' },
  線: { radicalKey: '糸', structure: '左右', pinyin: 'xiàn', jyutping: 'sin3', meaning: '線條', words: ['毛線', '直線'], component: '泉', imageHint: '線' }
};


const RADICAL_ALIASES = {
  '氵': '水', '冫': '水', '灬': '火', '艹': '艸', '草': '艸', '亻': '人', '𠆢': '人',
  '忄': '心', '扌': '手', '訁': '言', '讠': '言', '𧾷': '足', '釒': '金', '钅': '金',
  '犭': '犬', '飠': '食', '饣': '食', '糹': '糸', '纟': '糸', '辶': '辵', '辵': '辵',
  '宀': '宀', '广': '广', '攵': '攴', '攴': '攴', '刂': '刀', '刀': '刀', '力': '力',
  '立': '立', '米': '米', '禾': '禾', '竹': '竹', '⺮': '竹', '石': '石', '王': '玉',
  '玉': '玉', '山': '山', '舟': '舟', '衤': '衣', '衣': '衣', '礻': '示', '示': '示',
  '酉': '酉', '馬': '馬', '马': '馬', '頁': '頁', '页': '頁', '田': '田', '尸': '尸',
  '弓': '弓', '子': '子', '大': '大', '小': '小', '寸': '寸', '方': '方', '耳': '耳',
  '白': '白', '疒': '疒', '冖': '冖', '阝': '阜', '邑': '邑', '阜': '阜', '厂': '厂',
  '穴': '穴', '皿': '皿', '衣': '衣', '又': '又', '欠': '欠', '頁': '頁'
};

const RADICAL_AI_EXTRA = {
  辵: { name: '辵部（走之旁）', title: '走之交通路', emoji: '🚶', meaning: '多與行走、道路、移動、到達或距離有關。', story: '「辵」表示行走，常寫作走之旁「辶」。', origin: ['🚶', '辵', '辶', '辶'] },
  宀: { name: '宀部（寶蓋頭）', title: '宀部房屋村', emoji: '🏠', meaning: '多與房屋、家庭、室內或安定有關。', story: '「宀」像房屋的屋頂，所以常與住處和家有關。', origin: ['🏠', '宀', '宀', '宀'] },
  广: { name: '广部', title: '广部建築街', emoji: '🏛️', meaning: '多與房屋、場所、建築或遮蔽空間有關。', story: '「广」像房屋的一角，表示有屋頂的地方。', origin: ['🏛️', '广', '广', '广'] },
  攴: { name: '攴部（反文旁）', title: '攵部動作課', emoji: '📘', meaning: '多與敲打、改變、教導、動作或行為有關。', story: '「攴」像手拿小棍敲擊，常寫作反文旁「攵」。', origin: ['✏️', '攴', '攵', '攵'] },
  刀: { name: '刀部', title: '刀部工具坊', emoji: '🔪', meaning: '多與刀具、切割、分開或製作有關。', story: '「刀」像刀的形狀，右側常寫作立刀旁「刂」。', origin: ['🔪', '刀', '刂', '刂'] },
  力: { name: '力部', title: '力部運動館', emoji: '💪', meaning: '多與力量、用力、動作或努力有關。', story: '「力」像彎曲的手臂，表示力量。', origin: ['💪', '力', '力', '力'] },
  立: { name: '立部', title: '立部站立台', emoji: '🧍', meaning: '多與站立、建立、章法或位置有關。', story: '「立」像一個人站在地上。', origin: ['🧍', '立', '立', '立'] },
  米: { name: '米部', title: '米部糧食屋', emoji: '🍚', meaning: '多與米、糧食、粉末或食物加工有關。', story: '「米」像米粒四散的樣子。', origin: ['🍚', '米', '米', '米'] },
  禾: { name: '禾部', title: '禾部田野園', emoji: '🌾', meaning: '多與禾苗、農作物、季節或收成有關。', story: '「禾」像垂著穗子的農作物。', origin: ['🌾', '禾', '禾', '禾'] },
  竹: { name: '竹部', title: '竹部書寫林', emoji: '🎋', meaning: '多與竹子、竹製品、書寫工具或條狀物有關。', story: '「竹」像兩枝竹葉，竹字頭常見於竹製器物。', origin: ['🎋', '竹', '⺮', '⺮'] },
  石: { name: '石部', title: '石部岩石山', emoji: '🪨', meaning: '多與石頭、礦物、堅硬物或聲音有關。', story: '「石」像山崖下的石塊。', origin: ['🪨', '石', '石', '石'] },
  玉: { name: '玉部（王字旁）', title: '玉部珍寶館', emoji: '💎', meaning: '多與玉石、珍寶、美麗或品質有關。', story: '「玉」表示美玉，作偏旁時常寫作王字旁。', origin: ['💎', '玉', '王', '王'] },
  山: { name: '山部', title: '山部高峰路', emoji: '⛰️', meaning: '多與山、岩石、高低或地形有關。', story: '「山」像三座山峰。', origin: ['⛰️', '山', '山', '山'] },
  舟: { name: '舟部', title: '舟部航行港', emoji: '⛵', meaning: '多與船、航行或水上交通有關。', story: '「舟」像一條小船。', origin: ['⛵', '舟', '舟', '舟'] },
  衣: { name: '衣部', title: '衣部服裝店', emoji: '👕', meaning: '多與衣服、布料、穿著或包裹有關。', story: '「衣」表示衣服，作偏旁時常寫作衣字旁「衤」。', origin: ['👕', '衣', '衤', '衤'] },
  示: { name: '示部', title: '示部祝福台', emoji: '🙏', meaning: '多與禮儀、祝福、祭祀或社會活動有關。', story: '「示」本與祭祀台有關，作偏旁常寫作「礻」。', origin: ['🙏', '示', '礻', '礻'] },
  酉: { name: '酉部', title: '酉部發酵坊', emoji: '🏺', meaning: '多與酒、發酵、酸味或酉時有關。', story: '「酉」像盛酒的器皿。', origin: ['🏺', '酉', '酉', '酉'] },
  馬: { name: '馬部', title: '馬部動物場', emoji: '🐴', meaning: '多與馬、騎乘、奔跑或交通有關。', story: '「馬」古字像馬的身形。', origin: ['🐴', '馬', '馬', '馬'] },
  頁: { name: '頁部', title: '頁部頭面館', emoji: '🙂', meaning: '多與頭、面部、頁面或方向有關。', story: '「頁」古字與人的頭部有關。', origin: ['🙂', '頁', '頁', '頁'] },
  田: { name: '田部', title: '田部農田村', emoji: '🌱', meaning: '多與田地、農作、範圍或界線有關。', story: '「田」像分成格子的田地。', origin: ['🌱', '田', '田', '田'] },
  尸: { name: '尸部', title: '尸部居住屋', emoji: '🏚️', meaning: '常與身體、居住、層次或覆蓋有關。', story: '「尸」古字像側身的人形。', origin: ['🏚️', '尸', '尸', '尸'] },
  弓: { name: '弓部', title: '弓部拉伸場', emoji: '🏹', meaning: '多與弓箭、拉伸、彎曲或力量有關。', story: '「弓」像弓的形狀。', origin: ['🏹', '弓', '弓', '弓'] },
  子: { name: '子部', title: '子部孩子園', emoji: '👶', meaning: '多與孩子、學習、孳生或人的稱謂有關。', story: '「子」古字像小孩。', origin: ['👶', '子', '子', '子'] },
  大: { name: '大部', title: '大部人物場', emoji: '🙆', meaning: '多與大小、人形、誇張或張開有關。', story: '「大」像人張開雙臂站立。', origin: ['🙆', '大', '大', '大'] },
  小: { name: '小部', title: '小部細小館', emoji: '🔹', meaning: '多與小、少、細微或光亮有關。', story: '「小」像細小的點。', origin: ['🔹', '小', '小', '小'] },
  寸: { name: '寸部', title: '寸部手作坊', emoji: '📏', meaning: '多與手部動作、尺度或法度有關。', story: '「寸」本與手腕寸口有關，也表示短小尺度。', origin: ['📏', '寸', '寸', '寸'] },
  方: { name: '方部', title: '方部方向站', emoji: '🧭', meaning: '多與方向、旗幟、方位或方法有關。', story: '「方」可表示方向和方形。', origin: ['🧭', '方', '方', '方'] },
  耳: { name: '耳部', title: '耳部聽聲屋', emoji: '👂', meaning: '多與耳朵、聽覺、聲音或聯繫有關。', story: '「耳」像人的耳朵。', origin: ['👂', '耳', '耳', '耳'] },
  白: { name: '白部', title: '白部光亮館', emoji: '⚪', meaning: '多與白色、明亮或顯著有關。', story: '「白」原與明亮、白色有關。', origin: ['⚪', '白', '白', '白'] },
  疒: { name: '疒部', title: '疒部健康站', emoji: '🏥', meaning: '多與疾病、疼痛、身體不適或醫療有關。', story: '「疒」像人生病躺在床上。', origin: ['🏥', '疒', '疒', '疒'] },
  穴: { name: '穴部', title: '穴部洞穴屋', emoji: '🕳️', meaning: '多與洞穴、空間、穿入或隱藏有關。', story: '「穴」像洞口。', origin: ['🕳️', '穴', '穴', '穴'] },
  皿: { name: '皿部', title: '皿部器皿架', emoji: '🥣', meaning: '多與器皿、盛載或飲食器具有關。', story: '「皿」像盛東西的器皿。', origin: ['🥣', '皿', '皿', '皿'] },
  貝: RADICAL_AI_LIBRARY.貝,
  糸: RADICAL_AI_LIBRARY.糸
};

const CHAR_AI_EXTRA = {
  江: { radicalKey: '水', structure: '左右', pinyin: 'jiāng', jyutping: 'gong1', meaning: '大的河流。', words: ['江水', '長江'], component: '工', imageHint: '江河' },
  洋: { radicalKey: '水', structure: '左右', pinyin: 'yáng', jyutping: 'joeng4', meaning: '海洋，也可表示外國的。', words: ['海洋', '太平洋'], component: '羊', imageHint: '海洋' },
  洗: { radicalKey: '水', structure: '左右', pinyin: 'xǐ', jyutping: 'sai2', meaning: '用水清潔。', words: ['洗手', '洗澡'], component: '先', imageHint: '洗手' },
  法: { radicalKey: '水', structure: '左右', pinyin: 'fǎ', jyutping: 'faat3', meaning: '方法、規則或法律。', words: ['方法', '法律'], component: '去', imageHint: '方法' },
  沙: { radicalKey: '水', structure: '左右', pinyin: 'shā', jyutping: 'saa1', meaning: '細小的砂粒。', words: ['沙灘', '沙子'], component: '少', imageHint: '沙灘' },
  流: { radicalKey: '水', structure: '左右', pinyin: 'liú', jyutping: 'lau4', meaning: '水或其他東西移動。', words: ['流水', '流動'], component: '㐬', imageHint: '流水' },
  油: { radicalKey: '水', structure: '左右', pinyin: 'yóu', jyutping: 'jau4', meaning: '油類液體。', words: ['汽油', '食油'], component: '由', imageHint: '油' },
  港: { radicalKey: '水', structure: '左右', pinyin: 'gǎng', jyutping: 'gong2', meaning: '船隻停泊的地方。', words: ['香港', '港口'], component: '巷', imageHint: '港口' },
  灣: { radicalKey: '水', structure: '左右', pinyin: 'wān', jyutping: 'waan1', meaning: '水邊彎曲的地方。', words: ['海灣', '灣區'], component: '彎', imageHint: '海灣' },
  滿: { radicalKey: '水', structure: '左右', pinyin: 'mǎn', jyutping: 'mun5', meaning: '裝得很足，沒有空位。', words: ['滿意', '滿分'], component: '㒼', imageHint: '杯子滿了' },
  滴: { radicalKey: '水', structure: '左右', pinyin: 'dī', jyutping: 'dik1', meaning: '小水點。', words: ['水滴', '滴水'], component: '啇', imageHint: '水滴' },
  湯: { radicalKey: '水', structure: '左右', pinyin: 'tāng', jyutping: 'tong1', meaning: '熱的液體食物。', words: ['喝湯', '熱湯'], component: '昜', imageHint: '湯' },
  溫: { radicalKey: '水', structure: '左右', pinyin: 'wēn', jyutping: 'wan1', meaning: '不冷不熱，也表示溫習。', words: ['溫暖', '溫習'], component: '𥁕', imageHint: '溫暖' },
  滅: { radicalKey: '水', structure: '左右', pinyin: 'miè', jyutping: 'mit6', meaning: '使火熄掉或使不存在。', words: ['滅火', '消滅'], component: '烕', imageHint: '滅火' },

  灰: { radicalKey: '火', structure: '半包圍', pinyin: 'huī', jyutping: 'fui1', meaning: '燃燒後留下的粉末，也表示灰色。', words: ['灰色', '灰塵'], component: '厂', imageHint: '灰色' },
  炭: { radicalKey: '火', structure: '上下', pinyin: 'tàn', jyutping: 'taan3', meaning: '可燃燒的黑色材料。', words: ['木炭', '炭火'], component: '岸', imageHint: '木炭' },
  焰: { radicalKey: '火', structure: '左右', pinyin: 'yàn', jyutping: 'jim6', meaning: '火苗。', words: ['火焰', '烈焰'], component: '臽', imageHint: '火焰' },
  爐: { radicalKey: '火', structure: '左右', pinyin: 'lú', jyutping: 'lou4', meaning: '用來生火或加熱的器具。', words: ['火爐', '爐火'], component: '盧', imageHint: '火爐' },
  烈: { radicalKey: '火', structure: '上下', pinyin: 'liè', jyutping: 'lit6', meaning: '猛烈、強烈。', words: ['烈火', '強烈'], component: '列', imageHint: '烈火' },
  然: { radicalKey: '火', structure: '上下', pinyin: 'rán', jyutping: 'jin4', meaning: '如此、這樣，也與燃燒有關。', words: ['然後', '自然'], component: '肰', imageHint: '自然' },

  杏: { radicalKey: '木', structure: '上下', pinyin: 'xìng', jyutping: 'hang6', meaning: '杏樹或杏子。', words: ['杏子', '杏花'], component: '口', imageHint: '杏子' },
  梨: { radicalKey: '木', structure: '上下', pinyin: 'lí', jyutping: 'lei4', meaning: '梨樹或梨子。', words: ['雪梨', '梨子'], component: '利', imageHint: '梨子' },
  棉: { radicalKey: '木', structure: '左右', pinyin: 'mián', jyutping: 'min4', meaning: '棉花，可做布料。', words: ['棉花', '棉衣'], component: '帛', imageHint: '棉花' },
  橋: { radicalKey: '木', structure: '左右', pinyin: 'qiáo', jyutping: 'kiu4', meaning: '架在水上或路上的通道。', words: ['小橋', '橋樑'], component: '喬', imageHint: '橋' },
  板: { radicalKey: '木', structure: '左右', pinyin: 'bǎn', jyutping: 'baan2', meaning: '扁平的木片或材料。', words: ['木板', '黑板'], component: '反', imageHint: '木板' },
  枝: { radicalKey: '木', structure: '左右', pinyin: 'zhī', jyutping: 'zi1', meaning: '植物分出的枝條。', words: ['樹枝', '枝葉'], component: '支', imageHint: '樹枝' },
  根: { radicalKey: '木', structure: '左右', pinyin: 'gēn', jyutping: 'gan1', meaning: '植物在土裡吸水的部分，也表示根本。', words: ['樹根', '根本'], component: '艮', imageHint: '樹根' },
  桃: { radicalKey: '木', structure: '左右', pinyin: 'táo', jyutping: 'tou4', meaning: '桃樹或桃子。', words: ['桃花', '桃子'], component: '兆', imageHint: '桃子' },
  桌: { radicalKey: '木', structure: '上下', pinyin: 'zhuō', jyutping: 'coek3', meaning: '桌子。', words: ['桌子', '書桌'], component: '卓', imageHint: '桌子' },

  晚: { radicalKey: '日', structure: '左右', pinyin: 'wǎn', jyutping: 'maan5', meaning: '一天中較遲的時候。', words: ['晚上', '晚安'], component: '免', imageHint: '晚上' },
  時: { radicalKey: '日', structure: '左右', pinyin: 'shí', jyutping: 'si4', meaning: '時間。', words: ['時間', '時鐘'], component: '寺', imageHint: '時鐘' },
  春: { radicalKey: '日', structure: '上下', pinyin: 'chūn', jyutping: 'ceon1', meaning: '春天。', words: ['春天', '春風'], component: '𡗗', imageHint: '春天' },
  暑: { radicalKey: '日', structure: '上下', pinyin: 'shǔ', jyutping: 'syu2', meaning: '炎熱，也指暑假。', words: ['暑假', '暑天'], component: '者', imageHint: '炎熱' },
  晨: { radicalKey: '日', structure: '上下', pinyin: 'chén', jyutping: 'san4', meaning: '早晨。', words: ['早晨', '晨光'], component: '辰', imageHint: '早晨' },
  星: { radicalKey: '日', structure: '上下', pinyin: 'xīng', jyutping: 'sing1', meaning: '星星。', words: ['星星', '星空'], component: '生', imageHint: '星星' },

  哭: { radicalKey: '口', structure: '上下', pinyin: 'kū', jyutping: 'huk1', meaning: '流淚出聲。', words: ['哭聲', '哭泣'], component: '犬', imageHint: '哭泣' },
  告: { radicalKey: '口', structure: '上下', pinyin: 'gào', jyutping: 'gou3', meaning: '告訴、報告。', words: ['告訴', '報告'], component: '牛', imageHint: '告訴' },
  哈: { radicalKey: '口', structure: '左右', pinyin: 'hā', jyutping: 'haa1', meaning: '笑聲或語氣詞。', words: ['哈哈笑', '哈氣'], component: '合', imageHint: '笑聲' },
  喝: { radicalKey: '口', structure: '左右', pinyin: 'hē', jyutping: 'hot3', meaning: '把液體飲入口中。', words: ['喝水', '喝茶'], component: '曷', imageHint: '喝水' },
  哪: { radicalKey: '口', structure: '左右', pinyin: 'nǎ', jyutping: 'naa5', meaning: '疑問詞，表示哪一個。', words: ['哪裡', '哪個'], component: '那', imageHint: '提問' },
  嗎: { radicalKey: '口', structure: '左右', pinyin: 'ma', jyutping: 'maa3', meaning: '疑問語氣詞。', words: ['好嗎', '是嗎'], component: '馬', imageHint: '問句' },

  蚊: { radicalKey: '虫', structure: '左右', pinyin: 'wén', jyutping: 'man1', meaning: '蚊子。', words: ['蚊子', '蚊叮'], component: '文', imageHint: '蚊子' },
  蟻: { radicalKey: '虫', structure: '左右', pinyin: 'yǐ', jyutping: 'ngai5', meaning: '螞蟻。', words: ['螞蟻', '白蟻'], component: '義', imageHint: '螞蟻' },
  蛇: { radicalKey: '虫', structure: '左右', pinyin: 'shé', jyutping: 'se4', meaning: '蛇。', words: ['小蛇', '蛇皮'], component: '它', imageHint: '蛇' },
  蛙: { radicalKey: '虫', structure: '左右', pinyin: 'wā', jyutping: 'waa1', meaning: '青蛙。', words: ['青蛙', '蛙叫'], component: '圭', imageHint: '青蛙' },
  蛛: { radicalKey: '虫', structure: '左右', pinyin: 'zhū', jyutping: 'zyu1', meaning: '蜘蛛。', words: ['蜘蛛'], component: '朱', imageHint: '蜘蛛' },
  蟬: { radicalKey: '虫', structure: '左右', pinyin: 'chán', jyutping: 'sim4', meaning: '蟬。', words: ['蟬叫', '夏蟬'], component: '單', imageHint: '蟬' },

  家: { radicalKey: '宀', structure: '上下', pinyin: 'jiā', jyutping: 'gaa1', meaning: '家庭或居住的地方。', words: ['家庭', '回家'], component: '豕', imageHint: '家' },
  字: { radicalKey: '宀', structure: '上下', pinyin: 'zì', jyutping: 'zi6', meaning: '文字。', words: ['漢字', '寫字'], component: '子', imageHint: '文字' },
  安: { radicalKey: '宀', structure: '上下', pinyin: 'ān', jyutping: 'on1', meaning: '平安、安定。', words: ['平安', '安全'], component: '女', imageHint: '平安' },
  室: { radicalKey: '宀', structure: '上下', pinyin: 'shì', jyutping: 'sat1', meaning: '房間。', words: ['教室', '房室'], component: '至', imageHint: '教室' },
  客: { radicalKey: '宀', structure: '上下', pinyin: 'kè', jyutping: 'haak3', meaning: '客人。', words: ['客人', '請客'], component: '各', imageHint: '客人' },
  完: { radicalKey: '宀', structure: '上下', pinyin: 'wán', jyutping: 'jyun4', meaning: '完成。', words: ['完成', '完了'], component: '元', imageHint: '完成' },
  定: { radicalKey: '宀', structure: '上下', pinyin: 'dìng', jyutping: 'ding6', meaning: '穩定、決定。', words: ['決定', '一定'], component: '正', imageHint: '決定' },
  寫: { radicalKey: '宀', structure: '上下', pinyin: 'xiě', jyutping: 'se2', meaning: '書寫。', words: ['寫字', '書寫'], component: '舄', imageHint: '寫字' },

  這: { radicalKey: '辵', structure: '半包圍', pinyin: 'zhè', jyutping: 'ze5', meaning: '指較近的人或事物。', words: ['這裡', '這個'], component: '言', imageHint: '這裡' },
  道: { radicalKey: '辵', structure: '半包圍', pinyin: 'dào', jyutping: 'dou6', meaning: '道路、方法。', words: ['道路', '知道'], component: '首', imageHint: '道路' },
  過: { radicalKey: '辵', structure: '半包圍', pinyin: 'guò', jyutping: 'gwo3', meaning: '經過、過去。', words: ['過去', '經過'], component: '咼', imageHint: '經過' },
  近: { radicalKey: '辵', structure: '半包圍', pinyin: 'jìn', jyutping: 'gan6', meaning: '距離短。', words: ['近處', '附近'], component: '斤', imageHint: '很近' },
  遠: { radicalKey: '辵', structure: '半包圍', pinyin: 'yuǎn', jyutping: 'jyun5', meaning: '距離長。', words: ['遠方', '遠近'], component: '袁', imageHint: '遠方' },
  送: { radicalKey: '辵', structure: '半包圍', pinyin: 'sòng', jyutping: 'sung3', meaning: '把東西或人送到某處。', words: ['送禮', '送別'], component: '关', imageHint: '送禮' },
  進: { radicalKey: '辵', structure: '半包圍', pinyin: 'jìn', jyutping: 'zeon3', meaning: '向前或進入。', words: ['進步', '進入'], component: '隹', imageHint: '進入' },
  連: { radicalKey: '辵', structure: '半包圍', pinyin: 'lián', jyutping: 'lin4', meaning: '連接。', words: ['連接', '連忙'], component: '車', imageHint: '連接' },
  遊: { radicalKey: '辵', structure: '半包圍', pinyin: 'yóu', jyutping: 'jau4', meaning: '遊玩或走動。', words: ['遊戲', '旅遊'], component: '斿', imageHint: '遊戲' },

  好: { radicalKey: '女', structure: '左右', pinyin: 'hǎo', jyutping: 'hou2', meaning: '美好、可以。', words: ['好人', '很好'], component: '子', imageHint: '好' },
  媽: { radicalKey: '女', structure: '左右', pinyin: 'mā', jyutping: 'maa1', meaning: '媽媽。', words: ['媽媽', '媽咪'], component: '馬', imageHint: '媽媽' },
  妹: { radicalKey: '女', structure: '左右', pinyin: 'mèi', jyutping: 'mui6', meaning: '妹妹。', words: ['妹妹', '姐妹'], component: '未', imageHint: '妹妹' },
  姐: { radicalKey: '女', structure: '左右', pinyin: 'jiě', jyutping: 'ze2', meaning: '姐姐。', words: ['姐姐', '姐妹'], component: '且', imageHint: '姐姐' },
  奶: { radicalKey: '女', structure: '左右', pinyin: 'nǎi', jyutping: 'naai5', meaning: '奶或奶奶。', words: ['牛奶', '奶奶'], component: '乃', imageHint: '牛奶' },
  她: { radicalKey: '女', structure: '左右', pinyin: 'tā', jyutping: 'taa1', meaning: '女性第三人稱。', words: ['她們', '她的'], component: '也', imageHint: '女孩' },
  姓: { radicalKey: '女', structure: '左右', pinyin: 'xìng', jyutping: 'sing3', meaning: '姓氏。', words: ['姓名', '姓氏'], component: '生', imageHint: '姓名' },

  你: { radicalKey: '人', structure: '左右', pinyin: 'nǐ', jyutping: 'nei5', meaning: '第二人稱。', words: ['你好', '你們'], component: '尔', imageHint: '你' },
  他: { radicalKey: '人', structure: '左右', pinyin: 'tā', jyutping: 'taa1', meaning: '男性或一般第三人稱。', words: ['他們', '他的'], component: '也', imageHint: '他' },
  們: { radicalKey: '人', structure: '左右', pinyin: 'men', jyutping: 'mun4', meaning: '表示複數的人。', words: ['我們', '你們'], component: '門', imageHint: '很多人' },
  作: { radicalKey: '人', structure: '左右', pinyin: 'zuò', jyutping: 'zok3', meaning: '做、寫作。', words: ['作業', '作文'], component: '乍', imageHint: '作業' },
  住: { radicalKey: '人', structure: '左右', pinyin: 'zhù', jyutping: 'zyu6', meaning: '居住。', words: ['住家', '居住'], component: '主', imageHint: '住家' },
  休: { radicalKey: '人', structure: '左右', pinyin: 'xiū', jyutping: 'jau1', meaning: '休息。', words: ['休息', '午休'], component: '木', imageHint: '休息' },
  信: { radicalKey: '人', structure: '左右', pinyin: 'xìn', jyutping: 'seon3', meaning: '相信或書信。', words: ['相信', '書信'], component: '言', imageHint: '信件' },
  位: { radicalKey: '人', structure: '左右', pinyin: 'wèi', jyutping: 'wai6', meaning: '位置，也用作量詞。', words: ['位置', '一位'], component: '立', imageHint: '位置' },

  想: { radicalKey: '心', structure: '上下', pinyin: 'xiǎng', jyutping: 'soeng2', meaning: '思考、希望。', words: ['想法', '想念'], component: '相', imageHint: '想一想' },
  念: { radicalKey: '心', structure: '上下', pinyin: 'niàn', jyutping: 'nim6', meaning: '想念或讀出。', words: ['想念', '念書'], component: '今', imageHint: '想念' },
  忙: { radicalKey: '心', structure: '左右', pinyin: 'máng', jyutping: 'mong4', meaning: '事情多，沒有空。', words: ['很忙', '幫忙'], component: '亡', imageHint: '忙碌' },
  怕: { radicalKey: '心', structure: '左右', pinyin: 'pà', jyutping: 'paa3', meaning: '害怕。', words: ['害怕', '不怕'], component: '白', imageHint: '害怕' },
  快: { radicalKey: '心', structure: '左右', pinyin: 'kuài', jyutping: 'faai3', meaning: '速度高，也表示高興。', words: ['快樂', '很快'], component: '夬', imageHint: '快樂' },
  情: { radicalKey: '心', structure: '左右', pinyin: 'qíng', jyutping: 'cing4', meaning: '感情、情況。', words: ['心情', '事情'], component: '青', imageHint: '心情' },
  愛: { radicalKey: '心', structure: '上下', pinyin: 'ài', jyutping: 'oi3', meaning: '喜愛、關心。', words: ['愛心', '可愛'], component: '夂', imageHint: '愛心' },

  打: { radicalKey: '手', structure: '左右', pinyin: 'dǎ', jyutping: 'daa2', meaning: '用手擊打，也表示進行某動作。', words: ['打球', '打開'], component: '丁', imageHint: '打球' },
  抱: { radicalKey: '手', structure: '左右', pinyin: 'bào', jyutping: 'pou5', meaning: '用手臂圍住。', words: ['抱抱', '擁抱'], component: '包', imageHint: '抱抱' },
  掃: { radicalKey: '手', structure: '左右', pinyin: 'sǎo', jyutping: 'sou3', meaning: '清除垃圾或灰塵。', words: ['掃地', '打掃'], component: '帚', imageHint: '掃地' },
  找: { radicalKey: '手', structure: '左右', pinyin: 'zhǎo', jyutping: 'zaau2', meaning: '尋找。', words: ['找到', '尋找'], component: '戈', imageHint: '尋找' },
  拉: { radicalKey: '手', structure: '左右', pinyin: 'lā', jyutping: 'laai1', meaning: '用手牽引。', words: ['拉手', '拉開'], component: '立', imageHint: '拉開' },
  推: { radicalKey: '手', structure: '左右', pinyin: 'tuī', jyutping: 'teoi1', meaning: '用手向前用力。', words: ['推門', '推車'], component: '隹', imageHint: '推車' },
  拍: { radicalKey: '手', structure: '左右', pinyin: 'pāi', jyutping: 'paak3', meaning: '用手輕打，也可表示拍照。', words: ['拍手', '拍照'], component: '白', imageHint: '拍手' },
  提: { radicalKey: '手', structure: '左右', pinyin: 'tí', jyutping: 'tai4', meaning: '拿起或提出。', words: ['提問', '提高'], component: '是', imageHint: '提問' },

  話: { radicalKey: '言', structure: '左右', pinyin: 'huà', jyutping: 'waa6', meaning: '說出的語言。', words: ['說話', '電話'], component: '舌', imageHint: '說話' },
  說: { radicalKey: '言', structure: '左右', pinyin: 'shuō', jyutping: 'syut3', meaning: '用口表達。', words: ['說話', '說明'], component: '兌', imageHint: '說話' },
  語: { radicalKey: '言', structure: '左右', pinyin: 'yǔ', jyutping: 'jyu5', meaning: '語言。', words: ['語文', '語言'], component: '吾', imageHint: '語言' },
  請: { radicalKey: '言', structure: '左右', pinyin: 'qǐng', jyutping: 'cing2', meaning: '表示請求或禮貌。', words: ['請問', '請坐'], component: '青', imageHint: '請問' },
  讀: { radicalKey: '言', structure: '左右', pinyin: 'dú', jyutping: 'duk6', meaning: '閱讀或朗讀。', words: ['讀書', '閱讀'], component: '賣', imageHint: '讀書' },
  課: { radicalKey: '言', structure: '左右', pinyin: 'kè', jyutping: 'fo3', meaning: '課程。', words: ['上課', '課本'], component: '果', imageHint: '上課' },
  謝: { radicalKey: '言', structure: '左右', pinyin: 'xiè', jyutping: 'ze6', meaning: '感謝。', words: ['謝謝', '感謝'], component: '射', imageHint: '感謝' },
  記: { radicalKey: '言', structure: '左右', pinyin: 'jì', jyutping: 'gei3', meaning: '記住或記錄。', words: ['日記', '記得'], component: '己', imageHint: '記錄' },

  跑: { radicalKey: '足', structure: '左右', pinyin: 'pǎo', jyutping: 'paau2', meaning: '快速行走。', words: ['跑步', '跑走'], component: '包', imageHint: '跑步' },
  跳: { radicalKey: '足', structure: '左右', pinyin: 'tiào', jyutping: 'tiu3', meaning: '雙腳離地向上。', words: ['跳高', '跳舞'], component: '兆', imageHint: '跳躍' },
  路: { radicalKey: '足', structure: '左右', pinyin: 'lù', jyutping: 'lou6', meaning: '道路。', words: ['馬路', '道路'], component: '各', imageHint: '道路' },
  踢: { radicalKey: '足', structure: '左右', pinyin: 'tī', jyutping: 'tek3', meaning: '用腳碰或打。', words: ['踢球', '踢腿'], component: '易', imageHint: '踢球' },
  跟: { radicalKey: '足', structure: '左右', pinyin: 'gēn', jyutping: 'gan1', meaning: '腳後部，也表示跟隨。', words: ['跟著', '腳跟'], component: '艮', imageHint: '跟隨' },

  錢: { radicalKey: '金', structure: '左右', pinyin: 'qián', jyutping: 'cin4', meaning: '貨幣。', words: ['金錢', '零錢'], component: '戔', imageHint: '錢幣' },
  銀: { radicalKey: '金', structure: '左右', pinyin: 'yín', jyutping: 'ngan4', meaning: '銀色金屬，也指銀行。', words: ['銀行', '銀色'], component: '艮', imageHint: '銀色' },
  針: { radicalKey: '金', structure: '左右', pinyin: 'zhēn', jyutping: 'zam1', meaning: '細長尖銳的工具。', words: ['針線', '時針'], component: '十', imageHint: '針' },
  鐘: { radicalKey: '金', structure: '左右', pinyin: 'zhōng', jyutping: 'zung1', meaning: '計時或發聲的器具。', words: ['時鐘', '鐘聲'], component: '童', imageHint: '時鐘' },

  地: { radicalKey: '土', structure: '左右', pinyin: 'dì', jyutping: 'dei6', meaning: '土地、地方。', words: ['土地', '地方'], component: '也', imageHint: '地面' },
  城: { radicalKey: '土', structure: '左右', pinyin: 'chéng', jyutping: 'sing4', meaning: '城市或城牆。', words: ['城市', '城堡'], component: '成', imageHint: '城市' },
  場: { radicalKey: '土', structure: '左右', pinyin: 'chǎng', jyutping: 'coeng4', meaning: '地方、場所。', words: ['操場', '市場'], component: '昜', imageHint: '操場' },
  坐: { radicalKey: '土', structure: '上下', pinyin: 'zuò', jyutping: 'co5', meaning: '坐下。', words: ['坐下', '坐車'], component: '人', imageHint: '坐下' },
  堆: { radicalKey: '土', structure: '左右', pinyin: 'duī', jyutping: 'deoi1', meaning: '聚在一起的東西。', words: ['一堆', '土堆'], component: '隹', imageHint: '土堆' },

  草: { radicalKey: '艸', structure: '上下', pinyin: 'cǎo', jyutping: 'cou2', meaning: '小草。', words: ['小草', '青草'], component: '早', imageHint: '草地' },
  花: { radicalKey: '艸', structure: '上下', pinyin: 'huā', jyutping: 'faa1', meaning: '花朵。', words: ['花朵', '花園'], component: '化', imageHint: '花' },
  茶: { radicalKey: '艸', structure: '上下', pinyin: 'chá', jyutping: 'caa4', meaning: '茶葉或茶水。', words: ['喝茶', '茶葉'], component: '余', imageHint: '茶' },
  菜: { radicalKey: '艸', structure: '上下', pinyin: 'cài', jyutping: 'coi3', meaning: '蔬菜或菜餚。', words: ['青菜', '飯菜'], component: '采', imageHint: '蔬菜' },
  藍: { radicalKey: '艸', structure: '上下', pinyin: 'lán', jyutping: 'laam4', meaning: '藍色。', words: ['藍天', '藍色'], component: '監', imageHint: '藍色' },
  葉: { radicalKey: '艸', structure: '上下', pinyin: 'yè', jyutping: 'jip6', meaning: '植物的葉子。', words: ['樹葉', '葉子'], component: '枼', imageHint: '樹葉' },

  眼: { radicalKey: '目', structure: '左右', pinyin: 'yǎn', jyutping: 'ngaan5', meaning: '眼睛。', words: ['眼睛', '眼光'], component: '艮', imageHint: '眼睛' },
  睛: { radicalKey: '目', structure: '左右', pinyin: 'jīng', jyutping: 'zing1', meaning: '眼珠。', words: ['眼睛'], component: '青', imageHint: '眼睛' },
  睡: { radicalKey: '目', structure: '左右', pinyin: 'shuì', jyutping: 'seoi6', meaning: '睡覺。', words: ['睡覺', '午睡'], component: '垂', imageHint: '睡覺' },
  看: { radicalKey: '目', structure: '上下', pinyin: 'kàn', jyutping: 'hon3', meaning: '觀看。', words: ['看見', '看看'], component: '手', imageHint: '看東西' },

  朋: { radicalKey: '月', structure: '左右', pinyin: 'péng', jyutping: 'pang4', meaning: '朋友。', words: ['朋友'], component: '月', imageHint: '朋友' },
  腳: { radicalKey: '月', structure: '左右', pinyin: 'jiǎo', jyutping: 'goek3', meaning: '腳。', words: ['雙腳', '腳步'], component: '卻', imageHint: '腳' },
  臉: { radicalKey: '月', structure: '左右', pinyin: 'liǎn', jyutping: 'lim5', meaning: '面部。', words: ['臉孔', '洗臉'], component: '僉', imageHint: '臉' },
  肚: { radicalKey: '月', structure: '左右', pinyin: 'dù', jyutping: 'tou5', meaning: '肚子。', words: ['肚子', '肚餓'], component: '土', imageHint: '肚子' },

  間: { radicalKey: '門', structure: '包圍', pinyin: 'jiān', jyutping: 'gaan1', meaning: '中間、房間。', words: ['中間', '房間'], component: '日', imageHint: '房間' },
  閃: { radicalKey: '門', structure: '包圍', pinyin: 'shǎn', jyutping: 'sim2', meaning: '很快地閃動或避開。', words: ['閃電', '閃開'], component: '人', imageHint: '閃電' },
  開: { radicalKey: '門', structure: '包圍', pinyin: 'kāi', jyutping: 'hoi1', meaning: '打開。', words: ['開門', '開心'], component: '幵', imageHint: '開門' },
  閉: { radicalKey: '門', structure: '包圍', pinyin: 'bì', jyutping: 'bai3', meaning: '關閉。', words: ['關閉', '閉上'], component: '才', imageHint: '關門' },

  狗: { radicalKey: '犬', structure: '左右', pinyin: 'gǒu', jyutping: 'gau2', meaning: '狗。', words: ['小狗', '狗兒'], component: '句', imageHint: '小狗' },
  貓: { radicalKey: '犬', structure: '左右', pinyin: 'māo', jyutping: 'maau1', meaning: '貓。', words: ['小貓', '貓咪'], component: '苗', imageHint: '小貓' },
  猴: { radicalKey: '犬', structure: '左右', pinyin: 'hóu', jyutping: 'hau4', meaning: '猴子。', words: ['猴子', '小猴'], component: '侯', imageHint: '猴子' },
  獅: { radicalKey: '犬', structure: '左右', pinyin: 'shī', jyutping: 'si1', meaning: '獅子。', words: ['獅子', '舞獅'], component: '師', imageHint: '獅子' },

  魚: { radicalKey: '魚', structure: '獨體', pinyin: 'yú', jyutping: 'jyu4', meaning: '魚類。', words: ['小魚', '魚兒'], component: '', imageHint: '魚' },
  鮮: { radicalKey: '魚', structure: '左右', pinyin: 'xiān', jyutping: 'sin1', meaning: '新鮮或味道好。', words: ['新鮮', '鮮花'], component: '羊', imageHint: '新鮮' },
  鳥: { radicalKey: '鳥', structure: '獨體', pinyin: 'niǎo', jyutping: 'niu5', meaning: '鳥類。', words: ['小鳥', '鳥兒'], component: '', imageHint: '小鳥' },
  雞: { radicalKey: '鳥', structure: '左右', pinyin: 'jī', jyutping: 'gai1', meaning: '雞。', words: ['小雞', '雞蛋'], component: '奚', imageHint: '小雞' },
  鴨: { radicalKey: '鳥', structure: '左右', pinyin: 'yā', jyutping: 'aap3', meaning: '鴨子。', words: ['鴨子', '烤鴨'], component: '甲', imageHint: '鴨子' },

  輪: { radicalKey: '車', structure: '左右', pinyin: 'lún', jyutping: 'leon4', meaning: '車輪。', words: ['車輪', '輪子'], component: '侖', imageHint: '車輪' },
  輕: { radicalKey: '車', structure: '左右', pinyin: 'qīng', jyutping: 'hing1', meaning: '重量小，程度不重。', words: ['輕重', '輕快'], component: '巠', imageHint: '輕' },
  轉: { radicalKey: '車', structure: '左右', pinyin: 'zhuǎn', jyutping: 'zyun2', meaning: '轉動或改變方向。', words: ['轉彎', '轉動'], component: '專', imageHint: '轉動' },
  載: { radicalKey: '車', structure: '半包圍', pinyin: 'zài', jyutping: 'zoi3', meaning: '裝載或記載。', words: ['載客', '記載'], component: '𢦏', imageHint: '載客' },

  雲: { radicalKey: '雨', structure: '上下', pinyin: 'yún', jyutping: 'wan4', meaning: '天空中的雲。', words: ['白雲', '雲朵'], component: '云', imageHint: '白雲' },
  雷: { radicalKey: '雨', structure: '上下', pinyin: 'léi', jyutping: 'leoi4', meaning: '打雷。', words: ['雷聲', '雷雨'], component: '田', imageHint: '雷雨' },
  雪: { radicalKey: '雨', structure: '上下', pinyin: 'xuě', jyutping: 'syut3', meaning: '雪花。', words: ['下雪', '白雪'], component: '彐', imageHint: '雪花' },
  霧: { radicalKey: '雨', structure: '上下', pinyin: 'wù', jyutping: 'mou6', meaning: '貼近地面的細小水氣。', words: ['大霧', '霧氣'], component: '務', imageHint: '霧' },

  飯: { radicalKey: '食', structure: '左右', pinyin: 'fàn', jyutping: 'faan6', meaning: '米飯或吃飯。', words: ['吃飯', '米飯'], component: '反', imageHint: '飯碗' },
  餓: { radicalKey: '食', structure: '左右', pinyin: 'è', jyutping: 'ngo6', meaning: '肚子想吃東西。', words: ['肚餓', '很餓'], component: '我', imageHint: '肚子餓' },
  飲: { radicalKey: '食', structure: '左右', pinyin: 'yǐn', jyutping: 'jam2', meaning: '喝。', words: ['飲水', '飲料'], component: '欠', imageHint: '飲水' },
  餅: { radicalKey: '食', structure: '左右', pinyin: 'bǐng', jyutping: 'beng2', meaning: '餅類食物。', words: ['月餅', '餅乾'], component: '并', imageHint: '餅乾' },

  買: { radicalKey: '貝', structure: '上下', pinyin: 'mǎi', jyutping: 'maai5', meaning: '購買。', words: ['買東西', '買書'], component: '罒', imageHint: '買東西' },
  賣: { radicalKey: '貝', structure: '上下', pinyin: 'mài', jyutping: 'maai6', meaning: '出售。', words: ['賣東西', '買賣'], component: '士', imageHint: '賣東西' },
  財: { radicalKey: '貝', structure: '左右', pinyin: 'cái', jyutping: 'coi4', meaning: '錢財。', words: ['財物', '財寶'], component: '才', imageHint: '財寶' },
  貴: { radicalKey: '貝', structure: '上下', pinyin: 'guì', jyutping: 'gwai3', meaning: '價錢高或珍貴。', words: ['貴重', '昂貴'], component: '臾', imageHint: '珍貴' },

  紅: { radicalKey: '糸', structure: '左右', pinyin: 'hóng', jyutping: 'hung4', meaning: '紅色。', words: ['紅色', '紅花'], component: '工', imageHint: '紅色' },
  綠: { radicalKey: '糸', structure: '左右', pinyin: 'lǜ', jyutping: 'luk6', meaning: '綠色。', words: ['綠色', '綠葉'], component: '彔', imageHint: '綠色' },
  線: { radicalKey: '糸', structure: '左右', pinyin: 'xiàn', jyutping: 'sin3', meaning: '線條。', words: ['毛線', '直線'], component: '泉', imageHint: '線' },
  紙: { radicalKey: '糸', structure: '左右', pinyin: 'zhǐ', jyutping: 'zi2', meaning: '紙張。', words: ['白紙', '紙張'], component: '氏', imageHint: '紙' },

  米: { radicalKey: '米', structure: '獨體', pinyin: 'mǐ', jyutping: 'mai5', meaning: '米粒。', words: ['白米', '米飯'], component: '', imageHint: '米' },
  粉: { radicalKey: '米', structure: '左右', pinyin: 'fěn', jyutping: 'fan2', meaning: '細末狀物。', words: ['米粉', '麵粉'], component: '分', imageHint: '粉' },
  糖: { radicalKey: '米', structure: '左右', pinyin: 'táng', jyutping: 'tong4', meaning: '甜的食物。', words: ['糖果', '白糖'], component: '唐', imageHint: '糖果' },
  粒: { radicalKey: '米', structure: '左右', pinyin: 'lì', jyutping: 'lap1', meaning: '小顆粒，也用作量詞。', words: ['米粒', '一粒'], component: '立', imageHint: '米粒' },

  秋: { radicalKey: '禾', structure: '左右', pinyin: 'qiū', jyutping: 'cau1', meaning: '秋天。', words: ['秋天', '中秋'], component: '火', imageHint: '秋天' },
  科: { radicalKey: '禾', structure: '左右', pinyin: 'kē', jyutping: 'fo1', meaning: '學科、類別。', words: ['科學', '學科'], component: '斗', imageHint: '科學' },
  種: { radicalKey: '禾', structure: '左右', pinyin: 'zhǒng', jyutping: 'zung2', meaning: '種類，也表示種植。', words: ['種子', '種類'], component: '重', imageHint: '種子' },
  程: { radicalKey: '禾', structure: '左右', pinyin: 'chéng', jyutping: 'cing4', meaning: '路程、程度。', words: ['課程', '路程'], component: '呈', imageHint: '課程' },

  竹: { radicalKey: '竹', structure: '獨體', pinyin: 'zhú', jyutping: 'zuk1', meaning: '竹子。', words: ['竹子', '竹林'], component: '', imageHint: '竹子' },
  筆: { radicalKey: '竹', structure: '上下', pinyin: 'bǐ', jyutping: 'bat1', meaning: '寫字工具。', words: ['鉛筆', '毛筆'], component: '聿', imageHint: '筆' },
  笑: { radicalKey: '竹', structure: '上下', pinyin: 'xiào', jyutping: 'siu3', meaning: '笑。', words: ['笑聲', '微笑'], component: '夭', imageHint: '笑臉' },
  答: { radicalKey: '竹', structure: '上下', pinyin: 'dá', jyutping: 'daap3', meaning: '回答。', words: ['回答', '答案'], component: '合', imageHint: '回答' },
  第: { radicalKey: '竹', structure: '上下', pinyin: 'dì', jyutping: 'dai6', meaning: '表示次序。', words: ['第一', '第幾'], component: '弟', imageHint: '次序' },
  算: { radicalKey: '竹', structure: '上下', pinyin: 'suàn', jyutping: 'syun3', meaning: '計算。', words: ['計算', '算術'], component: '具', imageHint: '計算' },

  石: { radicalKey: '石', structure: '獨體', pinyin: 'shí', jyutping: 'sek6', meaning: '石頭。', words: ['石頭', '石子'], component: '', imageHint: '石頭' },
  破: { radicalKey: '石', structure: '左右', pinyin: 'pò', jyutping: 'po3', meaning: '壞掉或裂開。', words: ['破洞', '打破'], component: '皮', imageHint: '破裂' },
  碗: { radicalKey: '石', structure: '左右', pinyin: 'wǎn', jyutping: 'wun2', meaning: '盛食物的器皿。', words: ['飯碗', '碗筷'], component: '宛', imageHint: '碗' },
  硬: { radicalKey: '石', structure: '左右', pinyin: 'yìng', jyutping: 'ngaang6', meaning: '不容易變形。', words: ['堅硬', '硬幣'], component: '更', imageHint: '硬' },

  王: { radicalKey: '玉', structure: '獨體', pinyin: 'wáng', jyutping: 'wong4', meaning: '君王，也是一個姓氏。', words: ['王子', '國王'], component: '', imageHint: '國王' },
  玉: { radicalKey: '玉', structure: '獨體', pinyin: 'yù', jyutping: 'juk6', meaning: '美玉。', words: ['玉石', '玉器'], component: '', imageHint: '玉石' },
  球: { radicalKey: '玉', structure: '左右', pinyin: 'qiú', jyutping: 'kau4', meaning: '球形物，也指運動用球。', words: ['皮球', '地球'], component: '求', imageHint: '球' },
  班: { radicalKey: '玉', structure: '左中右', pinyin: 'bān', jyutping: 'baan1', meaning: '班級。', words: ['班級', '上班'], component: '刂', imageHint: '班級' },
  玩: { radicalKey: '玉', structure: '左右', pinyin: 'wán', jyutping: 'waan2', meaning: '玩耍。', words: ['玩具', '遊玩'], component: '元', imageHint: '玩具' },

  山: { radicalKey: '山', structure: '獨體', pinyin: 'shān', jyutping: 'saan1', meaning: '山。', words: ['大山', '山上'], component: '', imageHint: '山' },
  島: { radicalKey: '山', structure: '上下', pinyin: 'dǎo', jyutping: 'dou2', meaning: '島嶼。', words: ['小島', '海島'], component: '鳥', imageHint: '小島' },
  岸: { radicalKey: '山', structure: '上下', pinyin: 'àn', jyutping: 'ngon6', meaning: '水邊的陸地。', words: ['河岸', '海岸'], component: '厂', imageHint: '海岸' },
  岩: { radicalKey: '山', structure: '上下', pinyin: 'yán', jyutping: 'ngaam4', meaning: '岩石。', words: ['岩石', '山岩'], component: '石', imageHint: '岩石' },

  船: { radicalKey: '舟', structure: '左右', pinyin: 'chuán', jyutping: 'syun4', meaning: '水上交通工具。', words: ['小船', '船隻'], component: '㕣', imageHint: '船' },
  航: { radicalKey: '舟', structure: '左右', pinyin: 'háng', jyutping: 'hong4', meaning: '航行。', words: ['航空', '航行'], component: '亢', imageHint: '航行' },

  衣: { radicalKey: '衣', structure: '獨體', pinyin: 'yī', jyutping: 'ji1', meaning: '衣服。', words: ['衣服', '雨衣'], component: '', imageHint: '衣服' },
  裙: { radicalKey: '衣', structure: '左右', pinyin: 'qún', jyutping: 'kwan4', meaning: '裙子。', words: ['裙子', '長裙'], component: '君', imageHint: '裙子' },
  褲: { radicalKey: '衣', structure: '左右', pinyin: 'kù', jyutping: 'fu3', meaning: '褲子。', words: ['褲子', '長褲'], component: '庫', imageHint: '褲子' },
  被: { radicalKey: '衣', structure: '左右', pinyin: 'bèi', jyutping: 'bei6', meaning: '被子，也可表示被動。', words: ['被子', '棉被'], component: '皮', imageHint: '被子' },

  祝: { radicalKey: '示', structure: '左右', pinyin: 'zhù', jyutping: 'zuk1', meaning: '祝福。', words: ['祝福', '祝賀'], component: '兄', imageHint: '祝福' },
  神: { radicalKey: '示', structure: '左右', pinyin: 'shén', jyutping: 'san4', meaning: '神明或精神。', words: ['神明', '精神'], component: '申', imageHint: '神明' },
  禮: { radicalKey: '示', structure: '左右', pinyin: 'lǐ', jyutping: 'lai5', meaning: '禮貌、禮物。', words: ['禮物', '禮貌'], component: '豊', imageHint: '禮物' },
  社: { radicalKey: '示', structure: '左右', pinyin: 'shè', jyutping: 'se5', meaning: '社會、團體。', words: ['社會', '社團'], component: '土', imageHint: '社團' },

  酒: { radicalKey: '酉', structure: '左右', pinyin: 'jiǔ', jyutping: 'zau2', meaning: '酒。', words: ['酒水', '米酒'], component: '水', imageHint: '酒' },
  酸: { radicalKey: '酉', structure: '左右', pinyin: 'suān', jyutping: 'syun1', meaning: '酸味。', words: ['酸甜', '很酸'], component: '夋', imageHint: '酸味' },
  醒: { radicalKey: '酉', structure: '左右', pinyin: 'xǐng', jyutping: 'sing2', meaning: '睡後清醒。', words: ['醒來', '清醒'], component: '星', imageHint: '醒來' },

  馬: { radicalKey: '馬', structure: '獨體', pinyin: 'mǎ', jyutping: 'maa5', meaning: '馬。', words: ['小馬', '馬路'], component: '', imageHint: '馬' },
  騎: { radicalKey: '馬', structure: '左右', pinyin: 'qí', jyutping: 'ke4', meaning: '騎乘。', words: ['騎馬', '騎車'], component: '奇', imageHint: '騎馬' },
  驚: { radicalKey: '馬', structure: '上下', pinyin: 'jīng', jyutping: 'ging1', meaning: '害怕或驚訝。', words: ['驚訝', '吃驚'], component: '敬', imageHint: '驚訝' },

  頁: { radicalKey: '頁', structure: '獨體', pinyin: 'yè', jyutping: 'jip6', meaning: '書頁，也作部首。', words: ['頁面', '書頁'], component: '', imageHint: '書頁' },
  頭: { radicalKey: '頁', structure: '左右', pinyin: 'tóu', jyutping: 'tau4', meaning: '頭部。', words: ['頭髮', '頭上'], component: '豆', imageHint: '頭' },
  題: { radicalKey: '頁', structure: '左右', pinyin: 'tí', jyutping: 'tai4', meaning: '題目。', words: ['題目', '問題'], component: '是', imageHint: '題目' },
  顏: { radicalKey: '頁', structure: '左右', pinyin: 'yán', jyutping: 'ngaan4', meaning: '臉色、顏色。', words: ['顏色', '容顏'], component: '彥', imageHint: '顏色' },

  男: { radicalKey: '田', structure: '上下', pinyin: 'nán', jyutping: 'naam4', meaning: '男性。', words: ['男孩', '男人'], component: '力', imageHint: '男孩' },
  界: { radicalKey: '田', structure: '上下', pinyin: 'jiè', jyutping: 'gaai3', meaning: '範圍、界線。', words: ['世界', '界線'], component: '介', imageHint: '界線' },
  畫: { radicalKey: '田', structure: '上下', pinyin: 'huà', jyutping: 'waa6', meaning: '畫圖，也指圖畫。', words: ['畫畫', '圖畫'], component: '聿', imageHint: '圖畫' },

  屋: { radicalKey: '尸', structure: '半包圍', pinyin: 'wū', jyutping: 'uk1', meaning: '房屋。', words: ['屋子', '房屋'], component: '至', imageHint: '屋子' },
  居: { radicalKey: '尸', structure: '半包圍', pinyin: 'jū', jyutping: 'geoi1', meaning: '居住。', words: ['居住', '居民'], component: '古', imageHint: '居住' },
  尺: { radicalKey: '尸', structure: '獨體', pinyin: 'chǐ', jyutping: 'cek3', meaning: '尺子或長度單位。', words: ['尺子', '尺寸'], component: '', imageHint: '尺子' },

  強: { radicalKey: '弓', structure: '左右', pinyin: 'qiáng', jyutping: 'koeng4', meaning: '力量大。', words: ['強壯', '強大'], component: '虫', imageHint: '強壯' },
  張: { radicalKey: '弓', structure: '左右', pinyin: 'zhāng', jyutping: 'zoeng1', meaning: '張開，也作量詞和姓氏。', words: ['張開', '一張'], component: '長', imageHint: '張開' },
  弟: { radicalKey: '弓', structure: '獨體', pinyin: 'dì', jyutping: 'dai6', meaning: '弟弟。', words: ['弟弟', '兄弟'], component: '', imageHint: '弟弟' },

  子: { radicalKey: '子', structure: '獨體', pinyin: 'zǐ', jyutping: 'zi2', meaning: '孩子，也可表示小的東西。', words: ['孩子', '子女'], component: '', imageHint: '孩子' },
  孩: { radicalKey: '子', structure: '左右', pinyin: 'hái', jyutping: 'haai4', meaning: '孩子。', words: ['孩子', '小孩'], component: '亥', imageHint: '孩子' },
  學: { radicalKey: '子', structure: '上下', pinyin: 'xué', jyutping: 'hok6', meaning: '學習。', words: ['學生', '學校'], component: '冖', imageHint: '學習' },
  季: { radicalKey: '子', structure: '上下', pinyin: 'jì', jyutping: 'gwai3', meaning: '季節。', words: ['季節', '四季'], component: '禾', imageHint: '四季' },

  大: { radicalKey: '大', structure: '獨體', pinyin: 'dà', jyutping: 'daai6', meaning: '大小的大。', words: ['大人', '大山'], component: '', imageHint: '大' },
  天: { radicalKey: '大', structure: '上下', pinyin: 'tiān', jyutping: 'tin1', meaning: '天空或一天。', words: ['天空', '今天'], component: '一', imageHint: '天空' },
  太: { radicalKey: '大', structure: '獨體', pinyin: 'tài', jyutping: 'taai3', meaning: '很、非常。', words: ['太陽', '太大'], component: '丶', imageHint: '太陽' },
  奇: { radicalKey: '大', structure: '上下', pinyin: 'qí', jyutping: 'kei4', meaning: '奇特。', words: ['奇怪', '好奇'], component: '可', imageHint: '好奇' },

  小: { radicalKey: '小', structure: '獨體', pinyin: 'xiǎo', jyutping: 'siu2', meaning: '大小的小。', words: ['小朋友', '大小'], component: '', imageHint: '小' },
  少: { radicalKey: '小', structure: '獨體', pinyin: 'shǎo', jyutping: 'siu2', meaning: '數量不多。', words: ['多少', '少量'], component: '丿', imageHint: '少' },
  尖: { radicalKey: '小', structure: '上下', pinyin: 'jiān', jyutping: 'zim1', meaning: '末端細小銳利。', words: ['尖角', '筆尖'], component: '大', imageHint: '尖角' },

  方: { radicalKey: '方', structure: '獨體', pinyin: 'fāng', jyutping: 'fong1', meaning: '方向、方法或方形。', words: ['方向', '方法'], component: '', imageHint: '方向' },
  旅: { radicalKey: '方', structure: '左右', pinyin: 'lǚ', jyutping: 'leoi5', meaning: '旅行。', words: ['旅行', '旅遊'], component: '𠂉', imageHint: '旅行' },
  旗: { radicalKey: '方', structure: '左右', pinyin: 'qí', jyutping: 'kei4', meaning: '旗子。', words: ['國旗', '旗子'], component: '其', imageHint: '旗子' },

  耳: { radicalKey: '耳', structure: '獨體', pinyin: 'ěr', jyutping: 'ji5', meaning: '耳朵。', words: ['耳朵', '耳機'], component: '', imageHint: '耳朵' },
  聞: { radicalKey: '耳', structure: '包圍', pinyin: 'wén', jyutping: 'man4', meaning: '聽見，也指消息。', words: ['新聞', '聽聞'], component: '門', imageHint: '新聞' },
  聲: { radicalKey: '耳', structure: '上下', pinyin: 'shēng', jyutping: 'sing1', meaning: '聲音。', words: ['聲音', '笑聲'], component: '殸', imageHint: '聲音' },
  聽: { radicalKey: '耳', structure: '左右', pinyin: 'tīng', jyutping: 'teng1', meaning: '用耳朵接收聲音。', words: ['聽見', '聽話'], component: '𦗟', imageHint: '聽聲音' },

  白: { radicalKey: '白', structure: '獨體', pinyin: 'bái', jyutping: 'baak6', meaning: '白色。', words: ['白色', '白雲'], component: '', imageHint: '白色' },
  的: { radicalKey: '白', structure: '左右', pinyin: 'de', jyutping: 'dik1', meaning: '常用助詞，也可表示目標。', words: ['我的', '好的'], component: '勺', imageHint: '常用字' },
  百: { radicalKey: '白', structure: '上下', pinyin: 'bǎi', jyutping: 'baak3', meaning: '一百。', words: ['一百', '百貨'], component: '一', imageHint: '一百' },

  病: { radicalKey: '疒', structure: '半包圍', pinyin: 'bìng', jyutping: 'beng6', meaning: '疾病。', words: ['生病', '病人'], component: '丙', imageHint: '生病' },
  痛: { radicalKey: '疒', structure: '半包圍', pinyin: 'tòng', jyutping: 'tung3', meaning: '疼痛。', words: ['痛苦', '頭痛'], component: '甬', imageHint: '疼痛' },
  瘦: { radicalKey: '疒', structure: '半包圍', pinyin: 'shòu', jyutping: 'sau3', meaning: '身體細小、不胖。', words: ['瘦小', '很瘦'], component: '叟', imageHint: '瘦' },

  空: { radicalKey: '穴', structure: '上下', pinyin: 'kōng', jyutping: 'hung1', meaning: '沒有東西，也指天空。', words: ['天空', '空氣'], component: '工', imageHint: '天空' },
  穿: { radicalKey: '穴', structure: '上下', pinyin: 'chuān', jyutping: 'cyun1', meaning: '穿衣或穿過。', words: ['穿衣', '穿過'], component: '牙', imageHint: '穿衣' },
  窗: { radicalKey: '穴', structure: '上下', pinyin: 'chuāng', jyutping: 'coeng1', meaning: '窗戶。', words: ['窗戶', '窗外'], component: '囪', imageHint: '窗戶' },

  盆: { radicalKey: '皿', structure: '上下', pinyin: 'pén', jyutping: 'pun4', meaning: '盛東西的器皿。', words: ['花盆', '臉盆'], component: '分', imageHint: '花盆' },
  盒: { radicalKey: '皿', structure: '上下', pinyin: 'hé', jyutping: 'hap6', meaning: '盒子。', words: ['盒子', '飯盒'], component: '合', imageHint: '盒子' },
  盤: { radicalKey: '皿', structure: '上下', pinyin: 'pán', jyutping: 'pun4', meaning: '盤子。', words: ['盤子', '棋盤'], component: '般', imageHint: '盤子' }
};

const RADICAL_CHAR_GROUPS = {
  水: '水氵河海湖清洗法洋沙江流油港灣满滿滴湯汤温溫浪淚泪泥池泳泊汗沉淡深淺浅活消滅灭潔洁漢汉準准滑源溪波汽注治淋漁渔游遊',
  火: '火灬灶炒炊炸炎熱热燈灯煙烟煮照然熟烤燒烧煤爐炉爛烂燙烫灰炭焰烈燃煎焦熊煩烦烘',
  艸: '艸艹草花茶苗英菜蘋苹荷落葉叶藍蓝苦若藥药萬万蓮莲菊菓著莊庄芳芽',
  木: '木林森村校樹树杏梨棉橋桥桌板枝根桃杯果架機机植椅樓楼棵柳榮荣松柏概樣样桐李梅格',
  日: '日早明晴晚春時时暑晶晨星映暗暖昨是易昌景暫暂曉晓晝昼題题',
  口: '口吃叫唱問问哭告品回哈喝哪嗎吗吧呢呀味和名同可台向右另句只兄員员喜器',
  虫: '虫蝴蝶蜂蚊蟻蚁蛇蛛蛙蟬蝉螞蚂虹蛋蠅蝇螢萤融雖虽',
  女: '女好媽妈妹姐娃奶她姓姑娘始婚姐妺婦妇',
  人: '人亻你他們们作住休信但位今令會会個个什仁件低體体假借停傳传使候',
  心: '心忄想念忙怕快情意愛爱怒忘急怎您息感恩悲悶闷憶忆懂',
  手: '手扌打抱掃扫找拉推拍提指持拿接把抄招拾掉排握揮挥授搖摇撿捡',
  言: '言訁讠話话說说語语請请讀读課课謝谢詩诗記记誰谁讓让討讨評评該该認认講讲',
  足: '足𧾷跑跳路踢跟跌蹦蹈踏距越趕赶起趣',
  金: '金釒钅錢钱銀银針针銅铜鐵铁鈴铃錯错鐘钟鋼钢鏡镜鉛铅銷销',
  土: '土地城場场坡坐壞坏塔堆塊块堂基埋堅坚坦型垃圾',
  目: '目看睛眼睡相盯眉瞧直盼眨眠盾省眾众',
  月: '月朋腳脚臉脸腦脑肚腰肩背肥胖腿肝胃胸腹',
  門: '門门問问間间閃闪開开閉闭閒闲闊阔閱阅關关',
  犬: '犬犭狗貓猫狼猴獅狮獸兽狐犯狂獨独獎奖',
  魚: '魚鱼鯨鲸鯉鲤鮮鲜鯊鲨鰻鳴',
  鳥: '鳥鸟雞鸡鴨鸭鵝鹅鷹鹰鳴鸣鴉鸦鴿鸽',
  車: '車车輪轮輕轻轉转载载軟软軍军較较輸输',
  雨: '雨雷雪雲云霧雾霜露電电霞震零霖',
  食: '食飠饣飯饭餓饿飲饮餅饼餐飽饱館馆餃饺',
  貝: '貝贝買买賣卖財财貨货貴贵費费贏赢員员責责',
  糸: '糸糹纟紅红線线紙纸綠绿經经給给絨绒級级紀纪約约細细',
  辵: '辵辶這这道過过遠远近送還还進进連连迷追逃運运遊游遲迟選选邊边達达通週周造速',
  宀: '宀家字安室客宮宫害完定寫写實实容守它寶宝寒寧宁官',
  广: '广店床座庫库庭廣广應应度底府康廳厅廠厂',
  攴: '攴攵教放改故救數数敢整敵敌收政散敬',
  刀: '刀刂分切初到前剪別别剛刚刻刷則则創创劃划',
  力: '力加功動动勤勞劳勇勝胜助勢势努男勸劝',
  立: '立站童章端競竞親亲音意',
  米: '米粉粒糖粗精糕糊粥類类迷',
  禾: '禾秋科种種程秒稻積积私租稱称利香季',
  竹: '竹⺮笑筆笔答第節节箱算管簡简等篇籃篮',
  石: '石破碗碎碼码硬磨砂確确碰磚砖砍',
  玉: '玉王班球玩現现理珍環环珠琴瑞',
  山: '山島岛岸岩峰嶺岭崖歲岁出岳',
  舟: '舟船航艦舰艇般盤盘',
  衣: '衣衤裙褲裤被袋裝装襪袜裡里衫補补初',
  示: '示礻祝神禮礼社祖福祈視视票',
  酉: '酉酒醫医醋酸醒配酷',
  馬: '馬马騎骑驚惊駱骆驗验駛驶嗎妈碼码',
  頁: '頁页頭头題题顏颜頂顶順顺願愿顧顾類类',
  田: '田男界畫画留當当番畢毕略畝亩',
  尸: '尸屋居展層层尺尼尾局屬属',
  弓: '弓強强張张弟弱引彎弯',
  子: '子孩學学季孫孙孔字孕',
  大: '大太天夫夾夹奇奔套奪夺奮奋',
  小: '小少尖尚當当光黨党常',
  寸: '寸村對对寺封射尊導导將将',
  方: '方旅旗族旁施旋放於于',
  耳: '耳聞闻聲声聽听聰聪聯联職职',
  白: '白百的皇皆皂',
  疒: '疒病痛瘦療疗疼疾症痕',
  穴: '穴空穿窗窮穷突窄',
  皿: '皿盆盒盤盘盜盗盛監监'
};

const STRUCTURE_OVERRIDES = {
  灰: '半包圍', 這: '半包圍', 道: '半包圍', 過: '半包圍', 近: '半包圍', 遠: '半包圍', 送: '半包圍', 進: '半包圍', 連: '半包圍', 遊: '半包圍',
  屋: '半包圍', 居: '半包圍', 病: '半包圍', 痛: '半包圍', 瘦: '半包圍', 載: '半包圍',
  班: '左中右'
};

Object.entries(CHAR_AI_EXTRA).forEach(([char, item]) => { item.char = char; });
const COMMON_COMPONENT_HINTS = Object.fromEntries(Object.entries(CHAR_AI_EXTRA).map(([char, item]) => [char, item.component]).filter(([, v]) => v));

function normalizeRadicalKey(key = '') {
  const clean = firstHan(key);
  return RADICAL_ALIASES[clean] || clean;
}

function findRadicalInList(radicals = [], key = '') {
  const canonical = normalizeRadicalKey(key);
  return radicals.find(item => normalizeRadicalKey(item.key) === canonical || item.key === key || item.name?.includes(canonical));
}

const RADICAL_DETECTORS = [
  { key: '水', tests: ['氵', '水', '河', '海', '湖', '清', '洗', '法', '洋', '沙', '江', '流', '油', '港', '灣'] },
  { key: '火', tests: ['火', '灬', '灶', '炒', '炊', '炸', '炎', '熱', '燈', '煙', '煮', '照', '然', '熟', '烤', '燒', '煤', '爐', '爛', '燙'] },
  { key: '艸', tests: ['艹', '草', '花', '茶', '苗', '英', '菜', '蘋', '荷', '落', '葉', '藍'] },
  { key: '木', tests: ['木', '林', '森', '村', '校', '樹', '杏', '梨', '棉', '橋', '桌', '板', '枝', '根', '桃'] },
  { key: '日', tests: ['日', '早', '明', '晴', '晚', '春', '時', '暑', '晶', '晨', '星', '映'] },
  { key: '口', tests: ['口', '吃', '叫', '唱', '問', '哭', '告', '品', '回', '哈', '喝', '哪', '嗎'] },
  { key: '虫', tests: ['虫', '蝴', '蝶', '蜂', '蚊', '蟻', '蛇', '蛛', '蛙', '蟬', '螞'] },
  { key: '女', tests: ['女', '好', '媽', '妹', '姐', '娃', '奶', '她', '姓', '姑'] },
  { key: '人', tests: ['亻', '人', '你', '他', '們', '作', '住', '休', '信', '但', '位'] },
  { key: '心', tests: ['心', '忄', '想', '念', '忙', '怕', '快', '情', '意', '愛', '怒'] },
  { key: '手', tests: ['扌', '手', '打', '抱', '掃', '找', '拉', '推', '拍', '提', '指'] },
  { key: '言', tests: ['言', '訁', '話', '說', '語', '請', '讀', '課', '謝', '詩', '記'] },
  { key: '足', tests: ['足', '𧾷', '跑', '跳', '路', '踢', '跟', '跌', '蹦'] },
  { key: '金', tests: ['金', '釒', '錢', '銀', '針', '銅', '鐵', '鈴', '錯', '鐘'] },
  { key: '土', tests: ['土', '地', '城', '場', '坡', '坐', '壞', '塔', '堆'] },
  { key: '目', tests: ['目', '看', '睛', '眼', '睡', '相', '盯', '眉', '瞧'] },
  { key: '月', tests: ['月', '朋', '腳', '臉', '腦', '肚', '腰', '肩', '背'] },
  { key: '門', tests: ['門', '問', '間', '閃', '開', '閉', '閒', '闊'] },
  { key: '犬', tests: ['犭', '犬', '狗', '貓', '狼', '猴', '獅', '獸', '狐'] },
  { key: '魚', tests: ['魚', '鯨', '鯉', '鮮', '鯊', '鰻'] },
  { key: '鳥', tests: ['鳥', '雞', '鴨', '鵝', '鷹', '鳴'] },
  { key: '車', tests: ['車', '輪', '輕', '轉', '載', '軟', '軍'] },
  { key: '雨', tests: ['雨', '雷', '雪', '雲', '霧', '霜', '露'] },
  { key: '食', tests: ['食', '飠', '飯', '餓', '飲', '餅', '餐', '飽'] },
  { key: '貝', tests: ['貝', '買', '賣', '財', '貨', '貴', '費', '贏'] },
  { key: '糸', tests: ['糸', '糹', '紅', '線', '紙', '綠', '經', '給', '絨'] }
];

const COMPONENT_HINTS = {
  灶: '土',
  炒: '少',
  炊: '欠',
  炸: '乍',
  炎: '火',
  煙: '垔',
  煤: '某',
  烤: '考',
  燒: '堯',
  熱: '埶',
  燈: '登',
  煮: '者',
  照: '昭',
  熟: '孰',
  爐: '盧',
  燙: '湯'
};

function firstHan(value = '') {
  return [...String(value).trim()].find(ch => /[\u3400-\u9fff]/.test(ch)) || String(value).trim().slice(0, 1);
}

function detectRadicalKey(char = '') {
  const c = firstHan(char);
  if (!c) return '';
  const exact = CHAR_AI_EXTRA[c]?.radicalKey || CHAR_AI_LIBRARY[c]?.radicalKey;
  if (exact) return normalizeRadicalKey(exact);
  const alias = normalizeRadicalKey(c);
  if (RADICAL_AI_LIBRARY[alias] || RADICAL_AI_EXTRA[alias]) return alias;
  const groupHit = Object.entries(RADICAL_CHAR_GROUPS).find(([, chars]) => [...chars].includes(c));
  if (groupHit) return groupHit[0];
  const detectorHit = RADICAL_DETECTORS.find(rule => rule.tests.some(token => token === c));
  return normalizeRadicalKey(detectorHit?.key || c);
}

function guessStructure(char = '', radicalKey = '') {
  const c = firstHan(char);
  if (!c || c === radicalKey) return '獨體';
  if (STRUCTURE_OVERRIDES[c]) return STRUCTURE_OVERRIDES[c];
  if (['問', '間', '回', '國', '園', '圖', '閃', '開', '閉', '聞'].includes(c)) return '包圍';
  if (['草', '花', '茶', '菜', '藍', '葉', '早', '春', '暑', '晨', '星', '看', '想', '念', '雪', '雷', '雲', '霧', '買', '賣', '熱', '炎', '煮', '照', '熟', '家', '字', '安', '室', '客', '完', '定', '寫', '炭', '烈', '然', '秋', '筆', '笑', '答', '第', '算', '島', '岸', '岩', '驚', '男', '界', '畫', '學', '季', '天', '奇', '尖', '聲', '百', '空', '穿', '窗', '盆', '盒', '盤'].includes(c)) return '上下';
  if (['森', '晶', '品'].includes(c)) return '品字形';
  if (['班'].includes(c)) return '左中右';
  return '左右';
}

function fallbackComponent(char = '', radicalKey = '') {
  const c = firstHan(char);
  const canonical = normalizeRadicalKey(radicalKey);
  if (!c || c === canonical) return '';
  if (COMPONENT_HINTS[c]) return COMPONENT_HINTS[c];
  if (COMMON_COMPONENT_HINTS[c]) return COMMON_COMPONENT_HINTS[c];
  return '';
}

function radicalSuggestion(key = '') {
  const clean = firstHan(key);
  const canonical = normalizeRadicalKey(clean);
  const match = RADICAL_AI_LIBRARY[canonical] || RADICAL_AI_EXTRA[canonical] || RADICAL_AI_LIBRARY[detectRadicalKey(clean)] || RADICAL_AI_EXTRA[detectRadicalKey(clean)];
  if (match) return { key: canonical, ...match, origin: [...match.origin] };
  return {
    key: canonical,
    name: canonical ? `${canonical}部` : '新部首',
    title: canonical ? `${canonical}部識字島` : '新部首識字島',
    emoji: '🔤',
    meaning: canonical ? `多與「${canonical}」相關的字義、事物或動作有關。` : '請補充此部首常見意思。',
    story: canonical ? `「${canonical}」是常見漢字部件，可用來幫助學生理解字形和字義。` : '請補充字源故事。',
    origin: canonical ? [canonical, canonical, canonical] : []
  };
}

function mergeRemoteCharacter(remote = {}, local = {}, radicals = []) {
  const candidate = remote.suggestion || remote.data || remote;
  const radicalKey = normalizeRadicalKey(candidate.radicalKey || local.radicalKey || '');
  const radical = findRadicalInList(radicals, radicalKey) || radicals.find(r => r.id === local.radicalId);
  const words = Array.isArray(candidate.words) && candidate.words.length ? candidate.words : local.words;
  return {
    ...local,
    char: firstHan(candidate.char || local.char),
    radicalId: radical?.id || local.radicalId || '',
    radicalKey,
    structure: candidate.structure || local.structure,
    pinyin: candidate.pinyin || local.pinyin,
    zhuyin: candidate.zhuyin || local.zhuyin || '',
    jyutping: candidate.jyutping || local.jyutping,
    component: candidate.component ?? local.component,
    meaning: candidate.meaning || local.meaning,
    words,
    imageHint: candidate.imageHint || local.imageHint || words?.[0] || local.char,
    confidence: candidate.confidence || 'cloud-ai',
    note: candidate.note || '',
    source: 'edge-ai',
    missingRadical: Boolean(radicalKey && !radical)
  };
}

function mergeRemoteRadical(remote = {}, local = {}) {
  const candidate = remote.suggestion || remote.data || remote;
  const key = normalizeRadicalKey(candidate.key || local.key || '');
  return {
    ...local,
    key,
    name: candidate.name || local.name || `${key}部`,
    title: candidate.title || local.title || `${key}部識字島`,
    emoji: candidate.emoji || local.emoji || '🔤',
    meaning: candidate.meaning || local.meaning || '',
    story: candidate.story || local.story || '',
    origin: Array.isArray(candidate.origin) && candidate.origin.length ? candidate.origin : local.origin,
    confidence: candidate.confidence || 'cloud-ai',
    note: candidate.note || '',
    source: 'edge-ai'
  };
}

export const AITutor = {
  generateSentence(character, studentName = '小朋友') {
    const word = character?.words?.[0] || character?.meaning || character?.char || '漢字';
    const index = Math.abs((character?.char || '字').charCodeAt(0) || 0) % TEMPLATES.length;
    return TEMPLATES[index]
      .replaceAll('{name}', studentName)
      .replaceAll('{char}', character?.char || '字')
      .replaceAll('{word}', word);
  },
  generateMoreSentences(character, count = 3) {
    const word = character?.words?.[0] || character?.char || '漢字';
    return [
      `我會認讀「${character?.char || '字'}」，也會說「${word}」。`,
      `請你用「${word}」造一個短句。`,
      `看到「${character?.char || '字'}」時，我會先找它的部首。`
    ].slice(0, count);
  },
  matchRadical(key = '') {
    return radicalSuggestion(key);
  },
  async matchRadicalSmart(key = '', options = {}) {
    const local = radicalSuggestion(key);
    if (!options.remote || !AiRemote.isConfigured()) return { ...local, source: 'local-ai' };
    try {
      const remote = await AiRemote.matchRadical(key, { local, locale: options.locale || 'zh-Hant' });
      return mergeRemoteRadical(remote, local);
    } catch (error) {
      console.warn('遠端部首 AI 配對失敗，已改用本地字庫。', error);
      return { ...local, source: 'local-ai', remoteError: error.message };
    }
  },
  matchCharacter(char = '', radicals = [], characters = [], options = {}) {
    const clean = firstHan(char);
    const force = Boolean(options.force);
    const existing = characters.find(item => item.char === clean);
    const known = CHAR_AI_EXTRA[clean] || CHAR_AI_LIBRARY[clean] || {};
    const detectedKey = normalizeRadicalKey(known.radicalKey || detectRadicalKey(clean));
    const detectedRadical = findRadicalInList(radicals, detectedKey);
    const existingRadical = radicals.find(item => item.id === existing?.radicalId);
    const radical = detectedRadical || existingRadical;
    const radicalKey = normalizeRadicalKey(known.radicalKey || detectedRadical?.key || existingRadical?.key || detectedKey);
    const guessedStructure = guessStructure(clean, radicalKey);
    const words = known.words || (!force && existing?.words?.length ? existing.words : (clean ? [`${clean}字`] : []));
    return {
      char: clean,
      radicalId: radical?.id || existing?.radicalId || '',
      radicalKey,
      structure: known.structure || (!force && existing?.structure ? existing.structure : guessedStructure),
      pinyin: known.pinyin || (!force ? existing?.pinyin : '') || '',
      jyutping: known.jyutping || (!force ? existing?.jyutping : '') || '',
      meaning: known.meaning || (!force ? existing?.meaning : '') || (clean ? `與「${radical?.name || radicalKey + '部'}」相關的漢字。` : ''),
      words,
      component: known.component ?? COMPONENT_HINTS[clean] ?? COMMON_COMPONENT_HINTS[clean] ?? (!force ? existing?.component : undefined) ?? fallbackComponent(clean, radicalKey),
      imageHint: known.imageHint || (!force ? existing?.imageHint : '') || words[0] || clean,
      confidence: known.meaning ? 'high' : (detectedRadical || existingRadical ? 'medium' : 'low'),
      missingRadical: Boolean(radicalKey && !radical),
      source: 'local-ai'
    };
  },
  async matchCharacterSmart(char = '', radicals = [], characters = [], options = {}) {
    const local = this.matchCharacter(char, radicals, characters, options);
    if (!options.remote || !AiRemote.isConfigured()) return local;
    try {
      const remote = await AiRemote.matchCharacter(char, {
        local,
        knownRadicals: radicals.map(r => ({ id: r.id, key: r.key, name: r.name })),
        locale: options.locale || 'zh-Hant'
      });
      return mergeRemoteCharacter(remote, local, radicals);
    } catch (error) {
      console.warn('遠端漢字 AI 配對失敗，已改用本地字庫。', error);
      return { ...local, source: 'local-ai', remoteError: error.message };
    }
  },
  recommendFromMistakes(wrongs, radicals = []) {
    if (!wrongs.length) return ['今天可以挑戰新部首，保持每天 5 分鐘練習。'];
    const top = [...wrongs].sort((a, b) => (b.count || 1) - (a.count || 1)).slice(0, 5);
    const byRadical = top.reduce((map, item) => {
      map[item.radicalId] = (map[item.radicalId] || 0) + (item.count || 1);
      return map;
    }, {});
    const hardest = Object.entries(byRadical).sort((a, b) => b[1] - a[1])[0]?.[0];
    const radical = radicals.find(r => r.id === hardest);
    return [
      `先重練 ${top.map(x => `「${x.char}」`).join('、')}。`,
      radical ? `建議回到「${radical.name}」關卡，先玩找部首，再玩組字。` : '建議先做找部首題，確認字形位置。',
      '每個錯字答對 3 次後，再進入下一個新字。'
    ];
  },
  scoreWriting(text, prompt = '') {
    const clean = String(text || '').trim();
    const lengthScore = Math.min(40, clean.length * 2);
    const punctuationScore = /[。！？!?]/.test(clean) ? 20 : 8;
    const topicScore = prompt && clean.includes(prompt.match(/[「『](.*?)[」』]/)?.[1] || '') ? 20 : 12;
    const varietyScore = new Set(clean).size > 8 ? 20 : 10;
    const score = Math.min(100, lengthScore + punctuationScore + topicScore + varietyScore);
    const advice = [];
    if (clean.length < 20) advice.push('句子可以再寫長一點，補充時間、地點或人物。');
    if (!/[。！？!?]/.test(clean)) advice.push('記得在句子最後加上標點符號。');
    if (score >= 80) advice.push('內容完整，可以嘗試加入形容詞。');
    return { score, advice };
  },
  buildParentReport({ student, progress, wrongs, recommendations }) {
    const completed = progress.filter(p => p.completed).length;
    const avg = progress.length ? Math.round(progress.reduce((sum, p) => sum + (p.score || 0), 0) / progress.length) : 0;
    return `家長您好：\n\n${student.name} 本週完成 ${completed} 份練習，平均分為 ${avg} 分，累積星星 ${student.stars || 0} 顆。\n\n需要留意的字：${wrongs.length ? wrongs.slice(0, 5).map(w => `「${w.char}」`).join('、') : '暫時沒有明顯錯題'}。\n\n建議：${recommendations.join(' ')}\n\n建議每天安排 5 至 10 分鐘短練習，先看字源，再做部首遊戲，最後做錯題重練。`;
  }
};
