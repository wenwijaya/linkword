// words.js — LINKWORD's wordbook: the words the game accepts.
// A hand-picked list of common English words, 3 letters and up. The game only
// accepts words from this list, so the how-to-play screen tells players to try
// common words. Words are grouped by first letter, one line per letter group.

export const WORDS = [
  // A
  "able about above act add after again age ago agree air all also always am among an and animal answer any ape apple april area arm army around art ask ate away",
  // B
  "baby back bad bag ball band bank bar base bat be bear beat became because become bed bee been before began begin behind being bell belong below best better between big bird bit black block blood blue board boat body book born both box boy break bring broad broke brother brought brown build bus busy but buy by",
  // C
  "call came can cap car care carry case cat catch cause cell cent center certain chair chance change character charge check chicken chief child choose church circle city claim class clean clear clock close cloth cloud coach coast coat code coffee cold collect college color come comfort common company compare complete computer condition consider contain continue control cook cool copy corn corner correct cost could count country course court cover create cross cry cup current cut",
  // D
  "dance dark data day dead deal dear death decide deep deer define degree depend describe desert design desk despite detail develop did die different difficult dig dinner direct dirty discover discuss disease distance do doctor does dog doll dollar door double doubt down draw dream dress drink drive drop dry duck during dust duty",
  // E
  "each ear early earn earth east easy eat edge effect egg eight either elbow elder elect eleven else empty end enemy energy engine enjoy enough enter entire entry equal escape especially essay even evening event ever every exact except exchange excite excuse exercise exist expect expense explain express eye",
  // F
  "face fact fail fair fall family famous far farm fast fat father fear feather feature february feed feel feet fell fellow felt fence few field fierce fifteen fight figure file fill film final finally find fine finger finish fire firm first fish fit five fix flag flame flat flavor flee flesh flight float flood floor flour flow flower fly focus fog fold folk follow food foot for force forest forget form former forth fortune forty forward found four fox frame free freeze fresh friend from front frost fruit full fun fund funny fur future",
  // G
  "gain game garden gas gate gather gave gear gem general gentle get gift girl give glad glass go goat god gold golf gone good got govern grade grain grand grant grape graph grasp grass grave gray great green grew grey grind grip ground group grow growth guard guess guest guide gun guy",
  // H
  "habit hair half hall hand handle hang happen happy hard harm hat hate have he head heal health hear heart heat heavy held hell help hen her here hero hers herself hey hidden high hill him hint hip hire his history hit hold hole holiday home honest honey honor hope horn horse hospital host hot hotel hour house how however huge human hunt hurry hurt husband",
  // I
  "ice idea ideal if ignore ill image imagine immediate impact import important improve in inch include income indeed index indian indoor industry infant info initial injury inner input insect inside instead instrument interest into invent invite iron island issue it item its itself",
  // J
  "jacket january jaw jazz jeans jet job join joke journal journey joy judge juice july jump june junior just",
  // K
  "keep key kick kid kill kind king kiss kitchen knee knew knife knock know known",
  // L
  "lab lack ladder lady lake lamp land language large last late laugh law lay lazy lead leaf learn least leather leave left leg legal lemon lend length less lesson let letter level liar library lid lie life lift light like likely limb line link lion lip liquid list listen little live load loan local lock log long look loose lord lose loss lost lot loud love low luck lunch",
  // M
  "machine mad made magic mail main major make male mall man manage many map march mark market marriage married marry mask mass master match mate math matter may maybe mayor meal mean measure meat media medical meet melody member memory men mend mental mention menu mere mess metal meter method middle might mild mile milk mill mind mine minute mirror miss mistake mix mode model modern mom moment money monkey month mood moon more morning most mother motion motor mount mouse mouth move movie much mud music must my myself",
  // N
  "nail name narrow nation native natural nature near neat necessary neck need needle neighbor neither nerve nest net network never new news next nice night nine no noble nobody nod noise none noon nor north nose note nothing notice novel now number nurse nut",
  // O
  "object obtain obvious occasion occupy occur ocean october odd of off offer office often oh oil old on once one only onto open operate opinion oppose option or order organ origin other our out outer outside over own owner",
  // P
  "pack page pain paint pair pale pan paper parent park part party pass past path patient pattern pay peace peak pen pencil people per perfect perform perhaps period person pet phone photo phrase pick picture piece pig pile pilot pin pink pipe pitch place plain plan plane planet plant plastic plate play pleasant please plenty plot plug plus pocket poem poet point pole police policy pond pool poor pop popular port pose post pot pound pour powder power praise pray precise predict prefer prepare present press pretty prevent price pride priest prime prince print prior prison private prize probably problem process produce product profile profit program progress project promise prompt proof proper property protect proud prove provide public pull pulse pump punch pupil pure purple purpose push put",
  // Q
  "quality quarter queen question quick quiet quit quite quote",
  // R
  "race radio rail rain raise ran range rank rapid rare rate rather raw reach read ready real reason rebel recall receive recent recipe record red reduce refer reflect reform refuse regard region regret regular relate release relief rely remain remember remind remote remove rent repair repeat replace reply report represent require rescue research reserve resist resolve resort respect respond rest result return reveal revenue review reward rice rich ride right ring rise risk river road roar rock role roll roof room root rope rose rough round route row royal rub rude rule run rural rush",
  // S
  "sad safe sail salad sale salt same sand sat save say scale scan scare scene school science score sea search season seat second secret section see seed seek seem seen sell send sense sent series serious serve set settle seven several shade shadow shake shall shame shape share sharp she sheep sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shut shy sick side sigh sight sign signal silence silk silly silver similar simple since sing single sink sir sister sit site six size skill skin skirt sky sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth snake snow so soap soccer social sock soft soil solar sold sole solid solve some son song soon sorry sort soul sound soup source south space spare speak special speed spell spend sphere spill spin spirit split spoke sport spot spread spring square stable staff stage stair stand star start state station stay steady steak steal steam steel steep stem step stick still sting stir stock stomach stone stood stop store storm story stove straight strange stream street stress stretch strict strike string strong student study stuff stupid style subject submit such sudden suffer sugar suggest suit summer sun super supply support sure surface surprise surround survey survive sweet swim swing switch symbol system",
  // T
  "table tail take tale talk tall tank tap tape target task taste tax tea teach team tear tell ten tend tennis tent term test text than thank that the their them then there these they thick thin thing think third this those though thought thousand three throat through throw thumb thursday thus ticket tide tie tight till time tin tiny tip tired title to today toe together toilet tomato tomorrow ton tone tongue tonight too tool tooth top total touch tough tour toward tower town toy trace track trade train travel treat tree trend trial tribe trick trip troop true trust truth try tube tuesday tune turn twelve twenty twice twin two type",
  // U
  "ugly unable uncle under understand unit united universe unless until up upon upper upset urban urge us use used useful usual",
  // V
  "valley value van various vary vast vegetable vehicle vendor venture verb very veteran via victim victory video view village visit visual vital voice volume vote",
  // W
  "wait wake walk wall want war warm warn wash waste watch water wave way we weak wealth wear weather web week weigh welcome well west wet what wheat wheel when where whether which while white who whole whose why wide wife wild will win wind window wine wing winter wipe wire wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound wrap write wrong",
  // Y
  "yard year yell yellow yes yet yield you young your youth",
  // Z
  "zero zone zoo",
].join(" ").split(" ").filter((w) => w.length >= 3);

// The set the game checks guesses against. Built once, at load.
export const WORD_SET = new Set(WORDS);

// Points per letter: rare letters are worth more, so a word with a J or Z
// pays off — that is the scoring twist that rewards bold words.
export const LETTER_POINTS = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1,
  m: 3, n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8,
  y: 4, z: 10,
};

// A small seeded random generator, so screenshot poses and demo chains are
// reproducible: same seed, same words, same chain.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick a random starter word: a mid-length word, so the first link is easy.
export function randomStarterWord(random) {
  const starters = WORDS.filter((w) => w.length >= 4 && w.length <= 6);
  return starters[Math.floor(random() * starters.length)];
}
