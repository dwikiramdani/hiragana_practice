import { HiraganaCharacter, LessonGroup } from '@/types';

export const hiraganaCharacters: HiraganaCharacter[] = [
  // Vowels (あ行)
  { id: 'a', character: 'あ', romaji: 'a', group: 'vowels', groupOrder: 1, strokeOrder: [1, 2, 3], audioUrl: '/audio/a.mp3', exampleWord: 'あめ', exampleMeaning: 'rain' },
  { id: 'i', character: 'い', romaji: 'i', group: 'vowels', groupOrder: 1, strokeOrder: [1, 2], audioUrl: '/audio/i.mp3', exampleWord: 'いぬ', exampleMeaning: 'dog' },
  { id: 'u', character: 'う', romaji: 'u', group: 'vowels', groupOrder: 1, strokeOrder: [1, 2, 3], audioUrl: '/audio/u.mp3', exampleWord: 'うみ', exampleMeaning: 'sea' },
  { id: 'e', character: 'え', romaji: 'e', group: 'vowels', groupOrder: 1, strokeOrder: [1, 2, 3], audioUrl: '/audio/e.mp3', exampleWord: 'えき', exampleMeaning: 'station' },
  { id: 'o', character: 'お', romaji: 'o', group: 'vowels', groupOrder: 1, strokeOrder: [1, 2, 3], audioUrl: '/audio/o.mp3', exampleWord: 'おかね', exampleMeaning: 'money' },

  // K-group (か行)
  { id: 'ka', character: 'か', romaji: 'ka', group: 'k-group', groupOrder: 2, strokeOrder: [1, 2, 3], audioUrl: '/audio/ka.mp3', exampleWord: 'かみ', exampleMeaning: 'paper' },
  { id: 'ki', character: 'き', romaji: 'ki', group: 'k-group', groupOrder: 2, strokeOrder: [1, 2, 3], audioUrl: '/audio/ki.mp3', exampleWord: 'きく', exampleMeaning: 'to hear' },
  { id: 'ku', character: 'く', romaji: 'ku', group: 'k-group', groupOrder: 2, strokeOrder: [1, 2, 3], audioUrl: '/audio/ku.mp3', exampleWord: 'くち', exampleMeaning: 'mouth' },
  { id: 'ke', character: 'け', romaji: 'ke', group: 'k-group', groupOrder: 2, strokeOrder: [1, 2, 3], audioUrl: '/audio/ke.mp3', exampleWord: 'けし', exampleMeaning: 'eraser' },
  { id: 'ko', character: 'こ', romaji: 'ko', group: 'k-group', groupOrder: 2, strokeOrder: [1, 2, 3], audioUrl: '/audio/ko.mp3', exampleWord: 'こおり', exampleMeaning: 'ice' },

  // S-group (さ行)
  { id: 'sa', character: 'さ', romaji: 'sa', group: 's-group', groupOrder: 3, strokeOrder: [1, 2, 3], audioUrl: '/audio/sa.mp3', exampleWord: 'さくら', exampleMeaning: 'cherry blossom' },
  { id: 'shi', character: 'し', romaji: 'shi', group: 's-group', groupOrder: 3, strokeOrder: [1, 2], audioUrl: '/audio/shi.mp3', exampleWord: 'しお', exampleMeaning: 'salt' },
  { id: 'su', character: 'す', romaji: 'su', group: 's-group', groupOrder: 3, strokeOrder: [1, 2, 3], audioUrl: '/audio/su.mp3', exampleWord: 'すし', exampleMeaning: 'sushi' },
  { id: 'se', character: 'せ', romaji: 'se', group: 's-group', groupOrder: 3, strokeOrder: [1, 2, 3], audioUrl: '/audio/se.mp3', exampleWord: 'せき', exampleMeaning: 'cough' },
  { id: 'so', character: 'そ', romaji: 'so', group: 's-group', groupOrder: 3, strokeOrder: [1, 2, 3], audioUrl: '/audio/so.mp3', exampleWord: 'そと', exampleMeaning: 'outside' },

  // T-group (た行)
  { id: 'ta', character: 'た', romaji: 'ta', group: 't-group', groupOrder: 4, strokeOrder: [1, 2, 3], audioUrl: '/audio/ta.mp3', exampleWord: 'たこ', exampleMeaning: 'octopus' },
  { id: 'chi', character: 'ち', romaji: 'chi', group: 't-group', groupOrder: 4, strokeOrder: [1, 2, 3], audioUrl: '/audio/chi.mp3', exampleWord: 'ちち', exampleMeaning: 'father' },
  { id: 'tsu', character: 'つ', romaji: 'tsu', group: 't-group', groupOrder: 4, strokeOrder: [1, 2, 3], audioUrl: '/audio/tsu.mp3', exampleWord: 'つみ', exampleMeaning: 'crime' },
  { id: 'te', character: 'て', romaji: 'te', group: 't-group', groupOrder: 4, strokeOrder: [1, 2, 3], audioUrl: '/audio/te.mp3', exampleWord: 'て', exampleMeaning: 'hand' },
  { id: 'to', character: 'と', romaji: 'to', group: 't-group', groupOrder: 4, strokeOrder: [1, 2, 3], audioUrl: '/audio/to.mp3', exampleWord: 'とり', exampleMeaning: 'bird' },

  // N-group (な行)
  { id: 'na', character: 'な', romaji: 'na', group: 'n-group', groupOrder: 5, strokeOrder: [1, 2, 3], audioUrl: '/audio/na.mp3', exampleWord: 'なみ', exampleMeaning: 'wave' },
  { id: 'ni', character: 'に', romaji: 'ni', group: 'n-group', groupOrder: 5, strokeOrder: [1, 2, 3], audioUrl: '/audio/ni.mp3', exampleWord: 'にわ', exampleMeaning: 'garden' },
  { id: 'nu', character: 'ぬ', romaji: 'nu', group: 'n-group', groupOrder: 5, strokeOrder: [1, 2, 3], audioUrl: '/audio/nu.mp3', exampleWord: 'ぬいぐるみ', exampleMeaning: 'stuffed animal' },
  { id: 'ne', character: 'ね', romaji: 'ne', group: 'n-group', groupOrder: 5, strokeOrder: [1, 2, 3], audioUrl: '/audio/ne.mp3', exampleWord: 'ねこ', exampleMeaning: 'cat' },
  { id: 'no', character: 'の', romaji: 'no', group: 'n-group', groupOrder: 5, strokeOrder: [1, 2], audioUrl: '/audio/no.mp3', exampleWord: 'のり', exampleMeaning: 'seaweed' },

  // H-group (は行)
  { id: 'ha', character: 'は', romaji: 'ha', group: 'h-group', groupOrder: 6, strokeOrder: [1, 2, 3], audioUrl: '/audio/ha.mp3', exampleWord: 'はし', exampleMeaning: 'chopsticks' },
  { id: 'hi', character: 'ひ', romaji: 'hi', group: 'h-group', groupOrder: 6, strokeOrder: [1, 2, 3], audioUrl: '/audio/hi.mp3', exampleWord: 'ひる', exampleMeaning: 'noon' },
  { id: 'fu', character: 'ふ', romaji: 'fu', group: 'h-group', groupOrder: 6, strokeOrder: [1, 2, 3], audioUrl: '/audio/fu.mp3', exampleWord: 'ふとん', exampleMeaning: 'futon' },
  { id: 'he', character: 'へ', romaji: 'he', group: 'h-group', groupOrder: 6, strokeOrder: [1, 2], audioUrl: '/audio/he.mp3', exampleWord: 'へや', exampleMeaning: 'room' },
  { id: 'ho', character: 'ほ', romaji: 'ho', group: 'h-group', groupOrder: 6, strokeOrder: [1, 2, 3], audioUrl: '/audio/ho.mp3', exampleWord: 'ほん', exampleMeaning: 'book' },

  // M-group (ま行)
  { id: 'ma', character: 'ま', romaji: 'ma', group: 'm-group', groupOrder: 7, strokeOrder: [1, 2, 3], audioUrl: '/audio/ma.mp3', exampleWord: 'うま', exampleMeaning: 'horse' },
  { id: 'mi', character: 'み', romaji: 'mi', group: 'm-group', groupOrder: 7, strokeOrder: [1, 2, 3], audioUrl: '/audio/mi.mp3', exampleWord: 'みかん', exampleMeaning: 'orange' },
  { id: 'mu', character: 'む', romaji: 'mu', group: 'm-group', groupOrder: 7, strokeOrder: [1, 2, 3], audioUrl: '/audio/mu.mp3', exampleWord: 'むすこ', exampleMeaning: 'son' },
  { id: 'me', character: 'め', romaji: 'me', group: 'm-group', groupOrder: 7, strokeOrder: [1, 2, 3], audioUrl: '/audio/me.mp3', exampleWord: 'めがね', exampleMeaning: 'glasses' },
  { id: 'mo', character: 'も', romaji: 'mo', group: 'm-group', groupOrder: 7, strokeOrder: [1, 2, 3], audioUrl: '/audio/mo.mp3', exampleWord: 'もみじ', exampleMeaning: 'maple leaf' },

  // Y-group (や行)
  { id: 'ya', character: 'や', romaji: 'ya', group: 'y-group', groupOrder: 8, strokeOrder: [1, 2, 3], audioUrl: '/audio/ya.mp3', exampleWord: 'やさい', exampleMeaning: 'vegetable' },
  { id: 'yu', character: 'ゆ', romaji: 'yu', group: 'y-group', groupOrder: 8, strokeOrder: [1, 2, 3], audioUrl: '/audio/yu.mp3', exampleWord: 'ゆき', exampleMeaning: 'snow' },
  { id: 'yo', character: 'よ', romaji: 'yo', group: 'y-group', groupOrder: 8, strokeOrder: [1, 2, 3], audioUrl: '/audio/yo.mp3', exampleWord: 'よう', exampleMeaning: 'sheep' },

  // R-group (ら行)
  { id: 'ra', character: 'ら', romaji: 'ra', group: 'r-group', groupOrder: 9, strokeOrder: [1, 2, 3], audioUrl: '/audio/ra.mp3', exampleWord: 'らいねん', exampleMeaning: 'next year' },
  { id: 'ri', character: 'り', romaji: 'ri', group: 'r-group', groupOrder: 9, strokeOrder: [1, 2], audioUrl: '/audio/ri.mp3', exampleWord: 'りか', exampleMeaning: 'physics' },
  { id: 'ru', character: 'る', romaji: 'ru', group: 'r-group', groupOrder: 9, strokeOrder: [1, 2, 3], audioUrl: '/audio/ru.mp3', exampleWord: 'るす', exampleMeaning: 'being away' },
  { id: 're', character: 'れ', romaji: 're', group: 'r-group', groupOrder: 9, strokeOrder: [1, 2, 3], audioUrl: '/audio/re.mp3', exampleWord: 'れきし', exampleMeaning: 'history' },
  { id: 'ro', character: 'ろ', romaji: 'ro', group: 'r-group', groupOrder: 9, strokeOrder: [1, 2, 3], audioUrl: '/audio/ro.mp3', exampleWord: 'ろうそく', exampleMeaning: 'candle' },

  // W-group (わ行) + N
  { id: 'wa', character: 'わ', romaji: 'wa', group: 'w-group', groupOrder: 10, strokeOrder: [1, 2, 3], audioUrl: '/audio/wa.mp3', exampleWord: 'わだち', exampleMeaning: 'path' },
  { id: 'wo', character: 'を', romaji: 'wo', group: 'w-group', groupOrder: 10, strokeOrder: [1, 2, 3], audioUrl: '/audio/wo.mp3', exampleWord: 'を', exampleMeaning: 'object marker' },
  { id: 'n', character: 'ん', romaji: 'n', group: 'w-group', groupOrder: 10, strokeOrder: [1], audioUrl: '/audio/n.mp3', exampleWord: 'パン', exampleMeaning: 'bread' },

  // Dakuten (濁点)
  { id: 'ga', character: 'が', romaji: 'ga', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/ga.mp3', exampleWord: 'がいこつ', exampleMeaning: 'skeleton' },
  { id: 'gi', character: 'ぎ', romaji: 'gi', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/gi.mp3', exampleWord: 'ぎんこう', exampleMeaning: 'bank' },
  { id: 'gu', character: 'ぐ', romaji: 'gu', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/gu.mp3', exampleWord: 'ぐあい', exampleMeaning: 'condition' },
  { id: 'ge', character: 'げ', romaji: 'ge', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/ge.mp3', exampleWord: 'げんき', exampleMeaning: 'healthy' },
  { id: 'go', character: 'ご', romaji: 'go', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/go.mp3', exampleWord: 'ごはん', exampleMeaning: 'rice' },

  // Dakuten H-group
  { id: 'za', character: 'ざ', romaji: 'za', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/za.mp3', exampleWord: 'ざいん', exampleMeaning: 'wine' },
  { id: 'ji', character: 'じ', romaji: 'ji', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3], audioUrl: '/audio/ji.mp3', exampleWord: 'じかん', exampleMeaning: 'time' },
  { id: 'zu', character: 'ず', romaji: 'zu', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/zu.mp3', exampleWord: 'ずかん', exampleMeaning: 'picture book' },
  { id: 'ze', character: 'ぜ', romaji: 'ze', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/ze.mp3', exampleWord: 'ぜいたく', exampleMeaning: 'luxury' },
  { id: 'zo', character: 'ぞ', romaji: 'zo', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/zo.mp3', exampleWord: 'ぞう', exampleMeaning: 'elephant' },

  // Dakuten T-group
  { id: 'da', character: 'だ', romaji: 'da', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/da.mp3', exampleWord: 'だいがく', exampleMeaning: 'university' },
  { id: 'dji', character: 'ぢ', romaji: 'dji', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/dji.mp3', exampleWord: 'ぢわ', exampleMeaning: 'earth' },
  { id: 'dzu', character: 'づ', romaji: 'dzu', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/dzu.mp3', exampleWord: 'づつ', exampleMeaning: 'each' },
  { id: 'de', character: 'で', romaji: 'de', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3], audioUrl: '/audio/de.mp3', exampleWord: 'でぐち', exampleMeaning: 'exit' },
  { id: 'do', character: 'ど', romaji: 'do', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/do.mp3', exampleWord: 'どこ', exampleMeaning: 'where' },

  // Dakuten B-group
  { id: 'ba', character: 'ば', romaji: 'ba', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/ba.mp3', exampleWord: 'ばなな', exampleMeaning: 'banana' },
  { id: 'bi', character: 'び', romaji: 'bi', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/bi.mp3', exampleWord: 'びよういん', exampleMeaning: 'beauty salon' },
  { id: 'bu', character: 'ぶ', romaji: 'bu', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/bu.mp3', exampleWord: 'ぶう', exampleMeaning: 'boo' },
  { id: 'be', character: 'べ', romaji: 'be', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/be.mp3', exampleWord: 'べんきょう', exampleMeaning: 'study' },
  { id: 'bo', character: 'ぼ', romaji: 'bo', group: 'dakuten', groupOrder: 11, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/bo.mp3', exampleWord: 'ぼしゅう', exampleMeaning: 'recruitment' },

  // Handakuten (半濁点)
  { id: 'pa', character: 'ぱ', romaji: 'pa', group: 'handakuten', groupOrder: 12, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/pa.mp3', exampleWord: 'ぱそこん', exampleMeaning: 'computer' },
  { id: 'pi', character: 'ぴ', romaji: 'pi', group: 'handakuten', groupOrder: 12, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/pi.mp3', exampleWord: 'ぴあの', exampleMeaning: 'piano' },
  { id: 'pu', character: 'ぷ', romaji: 'pu', group: 'handakuten', groupOrder: 12, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/pu.mp3', exampleWord: 'ぷうる', exampleMeaning: 'pool' },
  { id: 'pe', character: 'ぺ', romaji: 'pe', group: 'handakuten', groupOrder: 12, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/pe.mp3', exampleWord: 'ぺちゃん', exampleMeaning: 'flat' },
  { id: 'po', character: 'ぽ', romaji: 'po', group: 'handakuten', groupOrder: 12, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/po.mp3', exampleWord: 'ぽけっと', exampleMeaning: 'pocket' },

  // Combinations (きゅ, しょ, etc.)
  { id: 'kya', character: 'きゃ', romaji: 'kya', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/kya.mp3', exampleWord: 'きゃりあ', exampleMeaning: 'calorie' },
  { id: 'kyu', character: 'きゅ', romaji: 'kyu', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/kyu.mp3', exampleWord: 'きゅうり', exampleMeaning: 'cucumber' },
  { id: 'kyo', character: 'きょ', romaji: 'kyo', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/kyo.mp3', exampleWord: 'きょり', exampleMeaning: 'distance' },
  { id: 'sha', character: 'しゃ', romaji: 'sha', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3], audioUrl: '/audio/sha.mp3', exampleWord: 'しゃしん', exampleMeaning: 'photo' },
  { id: 'shu', character: 'しゅ', romaji: 'shu', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3], audioUrl: '/audio/shu.mp3', exampleWord: 'しゅみ', exampleMeaning: 'hobby' },
  { id: 'sho', character: 'しょ', romaji: 'sho', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3], audioUrl: '/audio/sho.mp3', exampleWord: 'しょくどう', exampleMeaning: 'cafeteria' },
  { id: 'cha', character: 'ちゃ', romaji: 'cha', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3], audioUrl: '/audio/cha.mp3', exampleWord: 'ちゃん', exampleMeaning: 'chan (suffix)' },
  { id: 'chu', character: 'ちゅ', romaji: 'chu', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3], audioUrl: '/audio/chu.mp3', exampleWord: 'ちゅうごく', exampleMeaning: 'China' },
  { id: 'cho', character: 'ちょ', romaji: 'cho', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3], audioUrl: '/audio/cho.mp3', exampleWord: 'ちょき', exampleMeaning: 'clipper' },
  { id: 'nya', character: 'にゃ', romaji: 'nya', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/nya.mp3', exampleWord: 'にゃんこ', exampleMeaning: 'kitty' },
  { id: 'nyu', character: 'にゅ', romaji: 'nyu', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/nyu.mp3', exampleWord: 'にゅうがく', exampleMeaning: 'entrance exam' },
  { id: 'nyo', character: 'にょ', romaji: 'nyo', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/nyo.mp3', exampleWord: 'にょうぼ', exampleMeaning: 'goddess' },
  { id: 'hya', character: 'ひゃ', romaji: 'hya', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/hya.mp3', exampleWord: 'ひゃく', exampleMeaning: 'hundred' },
  { id: 'hyu', character: 'ひゅ', romaji: 'hyu', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/hyu.mp3', exampleWord: 'ひゅうが', exampleMeaning: 'Hyuga (place)' },
  { id: 'hyo', character: 'ひょ', romaji: 'hyo', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/hyo.mp3', exampleWord: 'ひょうし', exampleMeaning: 'cover' },
  { id: 'mya', character: 'みゃ', romaji: 'mya', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/mya.mp3', exampleWord: 'みゃあ', exampleMeaning: 'meow' },
  { id: 'myu', character: 'みゅ', romaji: 'myu', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/myu.mp3', exampleWord: 'みゅう', exampleMeaning: 'myu (sound)' },
  { id: 'myo', character: 'みょ', romaji: 'myo', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/myo.mp3', exampleWord: 'みょうじ', exampleMeaning: 'surname' },
  { id: 'rya', character: 'りゃ', romaji: 'rya', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/rya.mp3', exampleWord: 'りゃくれき', exampleMeaning: 'rhetoric' },
  { id: 'ryu', character: 'りゅ', romaji: 'ryu', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/ryu.mp3', exampleWord: 'りゅうがく', exampleMeaning: 'study abroad' },
  { id: 'ryo', character: 'りょ', romaji: 'ryo', group: 'combinations', groupOrder: 13, strokeOrder: [1, 2, 3, 4], audioUrl: '/audio/ryo.mp3', exampleWord: 'りょう', exampleMeaning: 'dormitory' },
];

export const lessonGroups: LessonGroup[] = [
  { id: 'vowels', name: 'Vowels (あ行)', description: 'The fundamental vowel sounds', characters: [], order: 1 },
  { id: 'k-group', name: 'K-Group (か行)', description: 'K sounds: ka, ki, ku, ke, ko', characters: [], order: 2 },
  { id: 's-group', name: 'S-Group (さ行)', description: 'S sounds: sa, shi, su, se, so', characters: [], order: 3 },
  { id: 't-group', name: 'T-Group (た行)', description: 'T sounds: ta, chi, tsu, te, to', characters: [], order: 4 },
  { id: 'n-group', name: 'N-Group (な行)', description: 'N sounds: na, ni, nu, ne, no', characters: [], order: 5 },
  { id: 'h-group', name: 'H-Group (は行)', description: 'H sounds: ha, hi, fu, he, ho', characters: [], order: 6 },
  { id: 'm-group', name: 'M-Group (ま行)', description: 'M sounds: ma, mi, mu, me, mo', characters: [], order: 7 },
  { id: 'y-group', name: 'Y-Group (や行)', description: 'Y sounds: ya, yu, yo', characters: [], order: 8 },
  { id: 'r-group', name: 'R-Group (ら行)', description: 'R sounds: ra, ri, ru, re, ro', characters: [], order: 9 },
  { id: 'w-group', name: 'W-Group (わ行) + N', description: 'W sounds + N: wa, wo, n', characters: [], order: 10 },
  { id: 'dakuten', name: 'Dakuten (濁点)', description: 'Voiced consonants: ga, za, da, ba', characters: [], order: 11 },
  { id: 'handakuten', name: 'Handakuten (半濁点)', description: 'P sounds: pa, pi, pu, pe, po', characters: [], order: 12 },
  { id: 'combinations', name: 'Combinations', description: 'Small kana: kya, sha, cha, etc.', characters: [], order: 13 },
];

lessonGroups.forEach(group => {
  group.characters = hiraganaCharacters.filter(c => c.group === group.id);
});

export function getCharacterById(id: string): HiraganaCharacter | undefined {
  return hiraganaCharacters.find(c => c.id === id);
}

export function getGroupById(id: string): LessonGroup | undefined {
  return lessonGroups.find(g => g.id === id);
}

export function getAllGroups(): LessonGroup[] {
  return lessonGroups;
}
