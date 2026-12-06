import { ANIMALS } from '../data/animals';
import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import type {
  AnimalProfile,
  AxisId,
  AxisSynergy,
  CompatibilityRank,
  CompatibilityReport,
} from '../types/personality';

function pairHash(a: string, b: string): number {
  const sorted = [a, b].sort().join(':');
  let hash = 0;
  for (let i = 0; i < sorted.length; i += 1) {
    hash = (hash * 31 + sorted.charCodeAt(i)) % 997;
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
  O: {
    resonanceHeadline: '見ている風景と美意識の波長が重なる',
    resonanceDetail:
      '好奇心や世界への眼差しが近いため、旅先や会話のテーマでも自然と「それいいね！」が重なりやすい相性です。',
    complementHeadline: '空想の翼と確かな大地の好バランス',
    complementDetail:
      '新しい可能性を広げる視点と、現実を丁寧に形にする視点が支え合い、アイデアが現実に花開きます。',
  },
  C: {
    resonanceHeadline: '暮らしのリズムと歩幅が心地よく揃う',
    resonanceDetail:
      '段取りや約束のテンポが似ているため、一緒の計画や共同作業でも無理なく息を合わせられます。',
    complementHeadline: '頼れる道しるべと軽やかな余白の調和',
    complementDetail:
      '着実に整える計画力と、偶然の楽しさを拾う柔軟さが合わさり、安心感と冒険心の両方が宿ります。',
  },
  E: {
    resonanceHeadline: '人との距離感と休息の取り方が合う',
    resonanceDetail:
      'にぎやかに過ごす時間と静かに整える時間のバランス感覚が近く、一緒にいて気疲れしにくい関係です。',
    complementHeadline: '陽光の輪と月影の安らぎの循環',
    complementDetail:
      '外の世界へ連れ出す活力と、落ち着いた静けさを届ける包容力が互いの毎日を立体的に彩ります。',
  },
  A: {
    resonanceHeadline: '思いやりと対話の軸がまっすぐ通じ合う',
    resonanceDetail:
      '人間関係で大切にしたい価値観が近く、本音を預け合ってもすれ違いが起きにくい穏やかな信頼が育ちます。',
    complementHeadline: '温かな共感と凛とした客観性の支え合い',
    complementDetail:
      '心に寄り添う優しさと、冷静に筋道を照らす視点が組み合わさり、困ったとき最強の相談相手になります。',
  },
  N: {
    resonanceHeadline: '心の揺らぎや安心のツボを分かり合える',
    resonanceDetail:
      '感受性の温度が近いため、相手のちょっとした変化にも気づき合い、無理のない優しさで寄り添えます。',
    complementHeadline: '繊細な気づきと動じぬ泰然のクッション',
    complementDetail:
      '細やかな機微を拾う感性と、どっしり受け止める安定感が響き合い、心から安心できる居場所になります。',
  },
};

const PAIR_TITLES: Record<CompatibilityRank, string[]> = {
  運命の双星: [
    '星と風が結ぶ黄金の二重奏',
    '森の奥で響き合う双星の光',
    '互いの翼を完成させる運命の対',
    '五つの気質が調和する奇跡の標本',
  ],
  森の共鳴者: [
    '木漏れ日の下で笑い合う共鳴者',
    '言葉を超えて通じ合う静かな味方',
    '同じ季節を分かち合う森の伴走者',
    '穏やかな呼吸が重なる安らぎの対',
  ],
  未知を拓く相棒: [
    '新しい小径を共に拓く冒険の相棒',
    '異なる彩りが溶け合う万華鏡の対',
    '互いの世界を広げる頼もしき好敵手',
    '刺激と発見が弾む森の旅仲間',
  ],
  響き合う対比: [
    '月と太陽のように引き合う対比',
    '静と動が織りなす美しいコントラスト',
    '驚きと発見が尽きない異色の協奏',
  ],
  磨かれ合う原石: [
    '違いを宝石へ変える磨かれ合う原石',
    'ゆっくり歩幅を知るほど深まる絆',
    '別の森から出会った希少なふたり',
  ],
};

/**
 * Symmetric 5D Big Five compatibility engine covering all 99 x 99 = 9,801 pairs.
 */
export function calculateCompatibility(
  animalA: AnimalProfile,
  animalB: AnimalProfile,
): CompatibilityReport {
  const sameAnimal = animalA.id === animalB.id;
  const vA = animalA.vector;
  const vB = animalB.vector;

  const diffO = Math.abs(vA.O - vB.O);
  const diffC = Math.abs(vA.C - vB.C);
  const diffE = Math.abs(vA.E - vB.E);
  const diffA = Math.abs(vA.A - vB.A);
  const diffN = Math.abs(vA.N - vB.N);
  const hash = pairHash(animalA.id, animalB.id);

  let score: number;
  if (sameAnimal) {
    score = 88 + (hash % 4); // 88..91 mirror resonance
  } else {
    // Psychological compatibility model (strictly symmetric):
    // 1. Shared Openness & Agreeableness create deep baseline understanding
    const agreeHarmony = 1 - diffA / 90;
    const openHarmony = 1 - diffO / 90;
    // 2. Emotional warmth & stability cushioning (high average A and low-N cushioning)
    const warmthBonus = ((vA.A + vB.A) / 200) * 10;
    const cushionBonus = diffN >= 18 && diffN <= 48 ? 6 : 1 - diffN / 110 > 0.7 ? 4 : 1;
    // 3. Healthy complementarity in Extraversion & Conscientiousness (moderate contrast adds sparkle)
    const energyHarmony = diffE <= 22 ? 6 : diffE <= 52 ? 8 : 3;
    const paceHarmony = diffC <= 24 ? 7 : diffC <= 50 ? 6 : 2;
    // 4. Realm contrast intrigue
    const realmBonus = animalA.realm === animalB.realm ? 3 : 2;

    const raw =
      52 +
      agreeHarmony * 14 +
      openHarmony * 12 +
      warmthBonus +
      cushionBonus +
      energyHarmony +
      paceHarmony +
      realmBonus +
      ((hash % 5) - 2);

    score = Math.min(98, Math.max(64, Math.round(raw)));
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
    const scoreA = vA[axis];
    const scoreB = vB[axis];
    const relation = Math.abs(scoreA - scoreB) <= 24 ? 'resonance' : 'complement';
    const copy = SYNERGY_COPY[axis];
    return {
      axis,
      axisTitle: AXIS_METADATA[axis].shortName,
      scoreA,
      scoreB,
      relation,
      headline: relation === 'resonance' ? copy.resonanceHeadline : copy.complementHeadline,
      detail: relation === 'resonance' ? copy.resonanceDetail : copy.complementDetail,
    };
  });

  const summary = buildPairSummary(animalA, animalB, rank, sameAnimal, diffO, diffA);
  const chemistryPoints = buildChemistryPoints(animalA, animalB, sameAnimal, diffO, diffC, diffE, diffA);
  const harmonyTip = buildHarmonyTip(animalA, animalB, sameAnimal, diffC, diffE, diffA, diffN);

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

/**
 * Find the highest-compatibility companion animals for a given specimen across all 99 species.
 */
export function getTopCompatibleAnimals(
  animal: AnimalProfile,
  count = 3,
): Array<{ animal: AnimalProfile; score: number; rank: CompatibilityRank }> {
  return ANIMALS.filter((other) => other.id !== animal.id)
    .map((other) => {
      const rep = calculateCompatibility(animal, other);
      return { animal: other, score: rep.score, rank: rep.rank };
    })
    .sort((a, b) => b.score - a.score || a.animal.id.localeCompare(b.animal.id))
    .slice(0, count);
}

function buildPairSummary(
  a: AnimalProfile,
  b: AnimalProfile,
  rank: CompatibilityRank,
  sameAnimal: boolean,
  diffO: number,
  diffA: number,
): string {
  if (sameAnimal) {
    return `同じ「${a.name}」同士は、言葉にしなくても心の温度やこだわりがすっと伝わる安心感抜群のペア。${a.botanicalPair}の香りを分かち合うように、自然体のままで深く寛げる関係です。`;
  }
  if (rank === '運命の双星') {
    return `「${a.name}」の${a.keywords[0]}と、「${b.name}」の${b.keywords[0]}が美しく噛み合う特別な相性。互いの魅力を引き出し合いながら、一緒に過ごすほど世界が豊かに広がっていきます。`;
  }
  if (rank === '森の共鳴者') {
    return `「${a.name}」と「${b.name}」は、森の同じ空気を吸い込むような自然な親近感を持つふたり。${
      diffO <= 24 ? '感性や興味の波長が近く会話が弾みやすく、' : '互いの誠実さに安心感を覚えやすく、'
    }穏やかで長続きする信頼を育めます。`;
  }
  if (rank === '未知を拓く相棒') {
    return `「${a.name}」の視点と「${b.name}」の個性が交差することで、一人では見られなかった景色が開ける相棒関係。${
      diffA <= 24 ? '思いやりの温度感が近く、' : '異なるアプローチを面白がるほど、'
    }仕事でもプライベートでも頼もしい化学反応が生まれます。`;
  }
  return `「${a.name}」と「${b.name}」は、別の森からやってきたふたつの希少な標本が出会うような新鮮な組み合わせ。最初はテンポの違いに驚くこともありますが、違いを面白がり始めると互いを大きく成長させ合えます。`;
}

function buildChemistryPoints(
  a: AnimalProfile,
  b: AnimalProfile,
  sameAnimal: boolean,
  diffO: number,
  diffC: number,
  diffE: number,
  diffA: number,
): [string, string, string] {
  if (sameAnimal) {
    return [
      `「${a.keywords[0]}」という美意識をそのまま共有でき、気を遣わずにいられる`,
      `好きな空間や心地よいリズムが一致しやすく、何気ない時間が満たされる`,
      `繊細なポイントも似ているからこそ、お互いの頑張りを一番温かくねぎらえる`,
    ];
  }

  const p1 =
    diffO <= 24
      ? `好奇心や美意識の方向性が自然と重なり、時間を忘れて語り合える`
      : `「${a.name}」と「${b.name}」の異なる視座が合わさり、発想と実行の両輪が回る`;

  const p2 =
    diffA <= 24
      ? `相手を思いやるポイントが近く、心のすれ違いが起きにくい`
      : `温かな共感と冷静な整理力が補い合い、迷ったときに頼れる相談相手になる`;

  const p3 =
    diffE > 24
      ? `太陽のような活力と月影のような落ち着きが循環し、刺激と安らぎの両方を得られる`
      : diffC > 24
        ? `計画の安心感と柔軟なひらめきが絶妙なスパイスとなり、毎日が色鮮やかになる`
        : `日々の歩幅が揃いやすく、一緒に何かを積み上げる心地よさがある`;

  return [p1, p2, p3];
}

function buildHarmonyTip(
  a: AnimalProfile,
  b: AnimalProfile,
  sameAnimal: boolean,
  diffC: number,
  diffE: number,
  diffA: number,
  diffN: number,
): string {
  if (sameAnimal) {
    return `似ているからこそ「言わなくても伝わるはず」と甘えすぎず、ときどき言葉で感謝を伝えると、ずっと新鮮な敬意が保てます。`;
  }
  if (diffA > 28) {
    return `意見が交差したときは「どう感じるか」と「どう整えたいか」の両方を並べて話すと、${a.name}と${b.name}の優しさと知性が最高の味方になります。`;
  }
  if (diffC > 28) {
    return `大切な約束の大枠だけは共有しつつ、細部には心地よい余白を残す——その“半分の約束”がふたりの黄金バランスです。`;
  }
  if (diffE > 28) {
    return `にぎやかに楽しむ時間と、静かに心を充電する時間の両方を予定に組み込むことで、ふたりのエネルギーが健やかに循環します。`;
  }
  if (diffN > 28) {
    return `小さな不安や気づきを早めに共有し、おおらかに受け止め合うことで、互いが何より安心できる居場所になります。`;
  }
  return `お互いの「${a.keywords[1]}」と「${b.keywords[1]}」を言葉にして褒め合うことで、安心感の中に心地よい刺激が宿り続けます。`;
}
