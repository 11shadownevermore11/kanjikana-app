// Полные таблицы хираганы и катаканы.
// row: смысловая строка таблицы (по согласному звуку), used для отрисовки сетки 5xN
// group: base | dakuten | handakuten | yoon — для переключения вкладок в UI

export const HIRAGANA = [
  // --- Основная азбука (годзюон) ---
  { row: 'a',  group: 'base', kana: 'あ', romaji: 'a' },
  { row: 'a',  group: 'base', kana: 'い', romaji: 'i' },
  { row: 'a',  group: 'base', kana: 'う', romaji: 'u' },
  { row: 'a',  group: 'base', kana: 'え', romaji: 'e' },
  { row: 'a',  group: 'base', kana: 'お', romaji: 'o' },

  { row: 'k',  group: 'base', kana: 'か', romaji: 'ka' },
  { row: 'k',  group: 'base', kana: 'き', romaji: 'ki' },
  { row: 'k',  group: 'base', kana: 'く', romaji: 'ku' },
  { row: 'k',  group: 'base', kana: 'け', romaji: 'ke' },
  { row: 'k',  group: 'base', kana: 'こ', romaji: 'ko' },

  { row: 's',  group: 'base', kana: 'さ', romaji: 'sa' },
  { row: 's',  group: 'base', kana: 'し', romaji: 'shi' },
  { row: 's',  group: 'base', kana: 'す', romaji: 'su' },
  { row: 's',  group: 'base', kana: 'せ', romaji: 'se' },
  { row: 's',  group: 'base', kana: 'そ', romaji: 'so' },

  { row: 't',  group: 'base', kana: 'た', romaji: 'ta' },
  { row: 't',  group: 'base', kana: 'ち', romaji: 'chi' },
  { row: 't',  group: 'base', kana: 'つ', romaji: 'tsu' },
  { row: 't',  group: 'base', kana: 'て', romaji: 'te' },
  { row: 't',  group: 'base', kana: 'と', romaji: 'to' },

  { row: 'n',  group: 'base', kana: 'な', romaji: 'na' },
  { row: 'n',  group: 'base', kana: 'に', romaji: 'ni' },
  { row: 'n',  group: 'base', kana: 'ぬ', romaji: 'nu' },
  { row: 'n',  group: 'base', kana: 'ね', romaji: 'ne' },
  { row: 'n',  group: 'base', kana: 'の', romaji: 'no' },

  { row: 'h',  group: 'base', kana: 'は', romaji: 'ha' },
  { row: 'h',  group: 'base', kana: 'ひ', romaji: 'hi' },
  { row: 'h',  group: 'base', kana: 'ふ', romaji: 'fu' },
  { row: 'h',  group: 'base', kana: 'へ', romaji: 'he' },
  { row: 'h',  group: 'base', kana: 'ほ', romaji: 'ho' },

  { row: 'm',  group: 'base', kana: 'ま', romaji: 'ma' },
  { row: 'm',  group: 'base', kana: 'み', romaji: 'mi' },
  { row: 'm',  group: 'base', kana: 'む', romaji: 'mu' },
  { row: 'm',  group: 'base', kana: 'め', romaji: 'me' },
  { row: 'm',  group: 'base', kana: 'も', romaji: 'mo' },

  { row: 'y',  group: 'base', kana: 'や', romaji: 'ya' },
  { row: 'y',  group: 'base', kana: 'ゆ', romaji: 'yu' },
  { row: 'y',  group: 'base', kana: 'よ', romaji: 'yo' },

  { row: 'r',  group: 'base', kana: 'ら', romaji: 'ra' },
  { row: 'r',  group: 'base', kana: 'り', romaji: 'ri' },
  { row: 'r',  group: 'base', kana: 'る', romaji: 'ru' },
  { row: 'r',  group: 'base', kana: 'れ', romaji: 're' },
  { row: 'r',  group: 'base', kana: 'ろ', romaji: 'ro' },

  { row: 'w',  group: 'base', kana: 'わ', romaji: 'wa' },
  { row: 'w',  group: 'base', kana: 'を', romaji: 'wo' },

  { row: 'n2', group: 'base', kana: 'ん', romaji: 'n' },

  // --- Дакутэн / хандакутэн ---
  { row: 'g', group: 'dakuten', kana: 'が', romaji: 'ga' },
  { row: 'g', group: 'dakuten', kana: 'ぎ', romaji: 'gi' },
  { row: 'g', group: 'dakuten', kana: 'ぐ', romaji: 'gu' },
  { row: 'g', group: 'dakuten', kana: 'げ', romaji: 'ge' },
  { row: 'g', group: 'dakuten', kana: 'ご', romaji: 'go' },

  { row: 'z', group: 'dakuten', kana: 'ざ', romaji: 'za' },
  { row: 'z', group: 'dakuten', kana: 'じ', romaji: 'ji' },
  { row: 'z', group: 'dakuten', kana: 'ず', romaji: 'zu' },
  { row: 'z', group: 'dakuten', kana: 'ぜ', romaji: 'ze' },
  { row: 'z', group: 'dakuten', kana: 'ぞ', romaji: 'zo' },

  { row: 'd', group: 'dakuten', kana: 'だ', romaji: 'da' },
  { row: 'd', group: 'dakuten', kana: 'ぢ', romaji: 'ji' },
  { row: 'd', group: 'dakuten', kana: 'づ', romaji: 'zu' },
  { row: 'd', group: 'dakuten', kana: 'で', romaji: 'de' },
  { row: 'd', group: 'dakuten', kana: 'ど', romaji: 'do' },

  { row: 'b', group: 'dakuten', kana: 'ば', romaji: 'ba' },
  { row: 'b', group: 'dakuten', kana: 'び', romaji: 'bi' },
  { row: 'b', group: 'dakuten', kana: 'ぶ', romaji: 'bu' },
  { row: 'b', group: 'dakuten', kana: 'べ', romaji: 'be' },
  { row: 'b', group: 'dakuten', kana: 'ぼ', romaji: 'bo' },

  { row: 'p', group: 'handakuten', kana: 'ぱ', romaji: 'pa' },
  { row: 'p', group: 'handakuten', kana: 'ぴ', romaji: 'pi' },
  { row: 'p', group: 'handakuten', kana: 'ぷ', romaji: 'pu' },
  { row: 'p', group: 'handakuten', kana: 'ぺ', romaji: 'pe' },
  { row: 'p', group: 'handakuten', kana: 'ぽ', romaji: 'po' },

  // --- Ёон (сочетания) ---
  { row: 'ky', group: 'yoon', kana: 'きゃ', romaji: 'kya' },
  { row: 'ky', group: 'yoon', kana: 'きゅ', romaji: 'kyu' },
  { row: 'ky', group: 'yoon', kana: 'きょ', romaji: 'kyo' },
  { row: 'sh', group: 'yoon', kana: 'しゃ', romaji: 'sha' },
  { row: 'sh', group: 'yoon', kana: 'しゅ', romaji: 'shu' },
  { row: 'sh', group: 'yoon', kana: 'しょ', romaji: 'sho' },
  { row: 'ch', group: 'yoon', kana: 'ちゃ', romaji: 'cha' },
  { row: 'ch', group: 'yoon', kana: 'ちゅ', romaji: 'chu' },
  { row: 'ch', group: 'yoon', kana: 'ちょ', romaji: 'cho' },
  { row: 'ny', group: 'yoon', kana: 'にゃ', romaji: 'nya' },
  { row: 'ny', group: 'yoon', kana: 'にゅ', romaji: 'nyu' },
  { row: 'ny', group: 'yoon', kana: 'にょ', romaji: 'nyo' },
  { row: 'hy', group: 'yoon', kana: 'ひゃ', romaji: 'hya' },
  { row: 'hy', group: 'yoon', kana: 'ひゅ', romaji: 'hyu' },
  { row: 'hy', group: 'yoon', kana: 'ひょ', romaji: 'hyo' },
  { row: 'my', group: 'yoon', kana: 'みゃ', romaji: 'mya' },
  { row: 'my', group: 'yoon', kana: 'みゅ', romaji: 'myu' },
  { row: 'my', group: 'yoon', kana: 'みょ', romaji: 'myo' },
  { row: 'ry', group: 'yoon', kana: 'りゃ', romaji: 'rya' },
  { row: 'ry', group: 'yoon', kana: 'りゅ', romaji: 'ryu' },
  { row: 'ry', group: 'yoon', kana: 'りょ', romaji: 'ryo' },
  { row: 'gy', group: 'yoon', kana: 'ぎゃ', romaji: 'gya' },
  { row: 'gy', group: 'yoon', kana: 'ぎゅ', romaji: 'gyu' },
  { row: 'gy', group: 'yoon', kana: 'ぎょ', romaji: 'gyo' },
  { row: 'j',  group: 'yoon', kana: 'じゃ', romaji: 'ja' },
  { row: 'j',  group: 'yoon', kana: 'じゅ', romaji: 'ju' },
  { row: 'j',  group: 'yoon', kana: 'じょ', romaji: 'jo' },
  { row: 'by', group: 'yoon', kana: 'びゃ', romaji: 'bya' },
  { row: 'by', group: 'yoon', kana: 'びゅ', romaji: 'byu' },
  { row: 'by', group: 'yoon', kana: 'びょ', romaji: 'byo' },
  { row: 'py', group: 'yoon', kana: 'ぴゃ', romaji: 'pya' },
  { row: 'py', group: 'yoon', kana: 'ぴゅ', romaji: 'pyu' },
  { row: 'py', group: 'yoon', kana: 'ぴょ', romaji: 'pyo' },
];

// Катакана строится из тех же слогов — просто другая графика.
const KATAKANA_MAP = {
  a:'ア',i:'イ',u:'ウ',e:'エ',o:'オ',
  ka:'カ',ki:'キ',ku:'ク',ke:'ケ',ko:'コ',
  sa:'サ',shi:'シ',su:'ス',se:'セ',so:'ソ',
  ta:'タ',chi:'チ',tsu:'ツ',te:'テ',to:'ト',
  na:'ナ',ni:'ニ',nu:'ヌ',ne:'ネ',no:'ノ',
  ha:'ハ',hi:'ヒ',fu:'フ',he:'ヘ',ho:'ホ',
  ma:'マ',mi:'ミ',mu:'ム',me:'メ',mo:'モ',
  ya:'ヤ',yu:'ユ',yo:'ヨ',
  ra:'ラ',ri:'リ',ru:'ル',re:'レ',ro:'ロ',
  wa:'ワ',wo:'ヲ',n:'ン',
  ga:'ガ',gi:'ギ',gu:'グ',ge:'ゲ',go:'ゴ',
  za:'ザ',ji:'ジ',zu:'ズ',ze:'ゼ',zo:'ゾ',
  da:'ダ','ji2':'ヂ','zu2':'ヅ',de:'デ',do:'ド',
  ba:'バ',bi:'ビ',bu:'ブ',be:'ベ',bo:'ボ',
  pa:'パ',pi:'ピ',pu:'プ',pe:'ペ',po:'ポ',
  kya:'キャ',kyu:'キュ',kyo:'キョ',
  sha:'シャ',shu:'シュ',sho:'ショ',
  cha:'チャ',chu:'チュ',cho:'チョ',
  nya:'ニャ',nyu:'ニュ',nyo:'ニョ',
  hya:'ヒャ',hyu:'ヒュ',hyo:'ヒョ',
  mya:'ミャ',myu:'ミュ',myo:'ミョ',
  rya:'リャ',ryu:'リュ',ryo:'リョ',
  gya:'ギャ',gyu:'ギュ',gyo:'ギョ',
  ja:'ジャ',ju:'ジュ',jo:'ジョ',
  bya:'ビャ',byu:'ビュ',byo:'ビョ',
  pya:'ピャ',pyu:'ピュ',pyo:'ピョ',
};

let dupCounter = {};
export const KATAKANA = HIRAGANA.map(h => {
  let key = h.romaji;
  // ぢ/づ дают тот же romaji, что ji/zu — различаем вручную для катаканы
  if (h.kana === 'ぢ') key = 'ji2';
  if (h.kana === 'づ') key = 'zu2';
  return { row: h.row, group: h.group, kana: KATAKANA_MAP[key] || '?', romaji: h.romaji };
});
