import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import type {
  AnimalProfile,
  AxisId,
  AxisSynergy,
  CompatibilityRank,
  CompatibilityReport,
} from '../types/personality';

function getAxisLetter(code: string, axis: AxisId): string {
  switch (axis) {
    case 'EI':
      return code[0];
    case 'NS':
      return code[1];
    case 'FT':
      return code[2];
    case 'JP':
      return code[3];
  }
}

function pairHash(a: string, b: string): number {
  const sorted = [a, b].sort().join(':');
  let hash = 0;
  for (let i = 0; i < sorted.length; i += 1) {
    hash = (hash * 31 + sorted.charCodeAt(i)) % 1000;
  }
  return hash;
}

const SYNERGY_COPY: Record<
  AxisId,
  {
    resonanceHeadline: string;
    resonanceDetail: string;
    complementHeadline: string;
    complementDetail: string;
  }
> = {
  EI: {
    resonanceHeadline: '心地よい距離感が自然と合う',
    resonanceDetail:
      '人との関わり方や休息の取り方が似ており、一緒に過ごす時間とひとりの時間のバランスで無理が生じにくい関係です。',
    complementHeadline: '外の世界と内なる静けさの好循環',
    complementDetail:
      '片方が新しい風や出会いを運び、もう片方が落ち着いた安心感をもたらすことで、二人の世界が立体的に広がります。',
  },
  NS: {
    resonanceHeadline: '見ている風景と言葉の波長が重なる',
    resonanceDetail:
      '物事の捉え方が共通しているため、長い説明をしなくても「わかる！」と直感的に通じ合える場面が多くなります。',
    complementHeadline: '空想の翼と大地の確かさが補い合う',
    complementDetail:
      '未来の可能性を広げる視点と、今目の前を確かに形にする視点が合わさることで、夢を現実へ変える力が生まれます。',
  },
  FT: {
    resonanceHeadline: '大切にしたい価値観の軸が響き合う',
    resonanceDetail:
      '判断の基準が近いため、大事な選択の場面でも気持ちをすり合わせやすく、安心して本音を預け合えます。',
    complementHeadline: '温かな共感と明晰な視点のバランス',
    complementDetail:
      '心の機微を包む優しさと、客観的に本質を見抜く冷静さが支え合い、ひとりでは辿り着けない納得解を見つけられます。',
  },
  JP: {
    resonanceHeadline: '日々のリズムと歩幅が揃いやすい',
    resonanceDetail:
      '計画の立て方や物事の進め方のテンポが似ており、旅や共同作業でもストレス少なく歩調を合わせられます。',
    complementHeadline: '安心の道しるべと軽やかな余白の調和',
    complementDetail:
      'しっかり段取りを整える力と、偶然の面白さを楽しむ柔軟さが合わさり、頼もしくも自由な毎日が育まれます。',
  },
};

const PAIR_TITLES: Record<CompatibilityRank, string[]> = {
  運命の双星: ['星と風が結ぶ黄金の二重奏', '森の奥で響き合う双星の光', '互いの翼を完成させる運命の対'],
  森の共鳴者: ['木漏れ日の下で笑い合う共鳴者', '言葉を超えて通じ合う静かな味方', '同じ季節を分かち合う森の伴走者'],
  未知を拓く相棒: ['新しい小径を共に拓く冒険の相棒', '異なる彩りが溶け合う万華鏡の対', '互いの世界を広げる頼もしき好敵手'],
  響き合う対比: ['月と太陽のように引き合う対比', '静と動が織りなす美しいコントラスト', '驚きと発見が尽きない異色の協奏'],
  磨かれ合う原石: ['違いを宝石へ変える磨かれ合う原石', 'ゆっくり歩幅を知るほど深まる絆', '別の森から出会った希少なふたり'],
};

/**
 * Compute a rich, symmetric compatibility report for any pair of the 16 animal archetypes.
 */
export function calculateCompatibility(
  animalA: AnimalProfile,
  animalB: AnimalProfile,
): CompatibilityReport {
  const sameAnimal = animalA.id === animalB.id;
  const isDeclaredBest =
    animalA.bestMatches.includes(animalB.id) || animalB.bestMatches.includes(animalA.id);
  const isDeclaredIntriguing =
    animalA.intriguingMatch === animalB.id || animalB.intriguingMatch === animalA.id;

  const sameEI = getAxisLetter(animalA.code, 'EI') === getAxisLetter(animalB.code, 'EI');
  const sameNS = getAxisLetter(animalA.code, 'NS') === getAxisLetter(animalB.code, 'NS');
  const sameFT = getAxisLetter(animalA.code, 'FT') === getAxisLetter(animalB.code, 'FT');
  const sameJP = getAxisLetter(animalA.code, 'JP') === getAxisLetter(animalB.code, 'JP');
  const sameCount = [sameEI, sameNS, sameFT, sameJP].filter(Boolean).length;

  const hash = pairHash(animalA.id, animalB.id);
  let score: number;

  if (isDeclaredBest) {
    // Golden complementary pairs (e.g. INTJ x ENFP, INFJ x ENTP, ISTJ x ESFP...)
    score = 94 + (hash % 5); // 94..98
  } else if (sameAnimal) {
    // Mirror self-pair
    score = 88 + (hash % 4); // 88..91
  } else if (isDeclaredIntriguing) {
    // High-resonance kindred spirits
    score = 89 + (hash % 4); // 89..92
  } else {
    // Psychometric complementarity heuristic (symmetric):
    // Shared N/S perception builds strong baseline communication (+10)
    // Complementary E/I and J/P add healthy polarity (+6 / +5)
    // Same house (NT/NF/SJ/SP) adds kindred understanding (+6)
    let base = 68;
    if (sameNS) base += 10;
    if (!sameEI) base += 5;
    else base += 2;
    if (sameFT) base += 5;
    else if (sameNS) base += 4;
    if (!sameJP && sameNS) base += 4;
    else if (sameJP) base += 3;
    if (animalA.house === animalB.house) base += 5;
    if (sameCount === 0) base += 7; // Exact opposite duality intrigue
    score = Math.min(93, Math.max(64, base + (hash % 4) - 1));
  }

  let rank: CompatibilityRank;
  if (score >= 93) {
    rank = '運命の双星';
  } else if (score >= 86) {
    rank = '森の共鳴者';
  } else if (score >= 78) {
    rank = '未知を拓く相棒';
  } else if (score >= 71) {
    rank = '響き合う対比';
  } else {
    rank = '磨かれ合う原石';
  }

  const titleCandidates = PAIR_TITLES[rank];
  const pairTitle = sameAnimal
    ? `鏡のように寄り添う「${animalA.name}」同士の安らぎ`
    : titleCandidates[hash % titleCandidates.length];

  const axisSynergies: AxisSynergy[] = AXIS_ORDER.map((axis) => {
    const codeA = getAxisLetter(animalA.code, axis);
    const codeB = getAxisLetter(animalB.code, axis);
    const relation = codeA === codeB ? 'resonance' : 'complement';
    const copy = SYNERGY_COPY[axis];
    return {
      axis,
      axisTitle: AXIS_METADATA[axis].title,
      animalACode: codeA,
      animalBCode: codeB,
      relation,
      headline: relation === 'resonance' ? copy.resonanceHeadline : copy.complementHeadline,
      detail: relation === 'resonance' ? copy.resonanceDetail : copy.complementDetail,
    };
  });

  const summary = buildPairSummary(animalA, animalB, rank, sameAnimal, sameNS, sameFT);
  const chemistryPoints = buildChemistryPoints(animalA, animalB, sameAnimal, sameEI, sameNS, sameFT, sameJP);
  const harmonyTip = buildHarmonyTip(animalA, animalB, sameAnimal, sameEI, sameFT, sameJP);

  return {
    animalA,
    animalB,
    score,
    rank,
    pairTitle,
    summary,
    chemistryPoints,
    harmonyTip,
    axisSynergies,
  };
}

function buildPairSummary(
  a: AnimalProfile,
  b: AnimalProfile,
  rank: CompatibilityRank,
  sameAnimal: boolean,
  sameNS: boolean,
  sameFT: boolean,
): string {
  if (sameAnimal) {
    return `同じ「${a.name}（${a.code}）」同士は、言葉にしなくても心の温度やこだわりがすっと伝わる安心感抜群のペア。${a.botanicalPair}の香りを分かち合うように、自然体のままで深く寛げる関係です。`;
  }
  if (rank === '運命の双星') {
    return `「${a.name}」の${a.keywords[0]}と、「${b.name}」の${b.keywords[0]}がパズルのピースのように噛み合う特別な相性。自分にはない魅力に惹かれながらも根底で深く響き合い、一緒にいるほど互いの長所が花開きます。`;
  }
  if (rank === '森の共鳴者') {
    return `「${a.name}」と「${b.name}」は、森の同じ空気を吸い込むような自然な親近感を持つふたり。${
      sameNS ? '世界の捉え方が似ているため会話が弾みやすく、' : '互いの誠実さに安心感を覚えやすく、'
    }穏やかで長続きする信頼を築けます。`;
  }
  if (rank === '未知を拓く相棒') {
    return `「${a.name}」の視点と「${b.name}」の感性が交差することで、一人では見られなかった景色が開ける相棒関係。${
      sameFT ? '心の温度感が近く、' : '異なるアプローチを面白がるほど、'
    }仕事でもプライベートでも頼もしい化学反応が生まれます。`;
  }
  return `「${a.name}」と「${b.name}」は、まるで別の森からやってきたふたつの標本が出会うような新鮮な組み合わせ。最初はテンポの違いに驚くこともありますが、互いの「当たり前」を面白がり始めると、何ものにも代えがたい成長をもたらし合えます。`;
}

function buildChemistryPoints(
  a: AnimalProfile,
  b: AnimalProfile,
  sameAnimal: boolean,
  sameEI: boolean,
  sameNS: boolean,
  sameFT: boolean,
  sameJP: boolean,
): [string, string, string] {
  if (sameAnimal) {
    return [
      `「${a.keywords[0]}」という美意識をそのまま共有でき、気を遣わずにいられる`,
      `好きな空間や心地よいリズムが一致しやすく、何気ない時間が満たされる`,
      `弱点も似ているからこそ、お互いの頑張りを一番温かくねぎらえる`,
    ];
  }

  const p1 = sameNS
    ? `会話のテンポや関心の方向が自然と重なり、時間を忘れて語り合える`
    : `「${a.name}」と「${b.name}」の異なる視座が組み合わさり、発想と実行の両輪が回る`;

  const p2 = sameFT
    ? `相手を思いやるポイントが似ており、心のすれ違いが起きにくい`
    : `感情の温もりと冷静な整理力が補い合い、困ったときに頼れる最強の相談相手になる`;

  const p3 = !sameEI
    ? `外向と内向のコントラストが心地よく、刺激と安らぎの両方を得られる`
    : !sameJP
      ? `計画の安心感と柔軟なひらめきが絶妙なスパイスとなり、毎日が色鮮やかになる`
      : `生活や行動の歩幅が揃いやすく、一緒に何かを成し遂げる心地よさがある`;

  return [p1, p2, p3];
}

function buildHarmonyTip(
  a: AnimalProfile,
  b: AnimalProfile,
  sameAnimal: boolean,
  sameEI: boolean,
  sameFT: boolean,
  sameJP: boolean,
): string {
  if (sameAnimal) {
    return `似ているからこそ「言わなくてもわかるはず」と甘えすぎず、ときどき言葉で感謝を伝えると、ずっと新鮮な敬意が保てます。`;
  }
  if (!sameFT) {
    return `意見が交差したときは「どちらが正しいか」より「どう感じているか・どう整えたいか」の両方を並べて話すと、互いの知性と優しさが最高の味方になります。`;
  }
  if (!sameJP) {
    return `大切な約束だけはざっくり共有しつつ、当日の細部には余白を残す——その“半分の約束”が、${a.name}と${b.name}の心地よい黄金バランスです。`;
  }
  if (!sameEI) {
    return `にぎやかに楽しむ時間と、静かに心を充電する時間の両方を予定に組み込むことで、ふたりのエネルギーがいつまでも健やかに循環します。`;
  }
  return `お互いの「${a.keywords[1]}」と「${b.keywords[1]}」を言葉にして褒め合うことで、安心感の中に心地よい刺激が宿り続けます。`;
}
