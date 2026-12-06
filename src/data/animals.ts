import type { AnimalId, AnimalProfile, HouseId, HouseInfo, MbtiCode } from '../types/personality';

export const HOUSES: Record<HouseId, HouseInfo> = {
  nocturne: {
    id: 'nocturne',
    chapterLabel: 'Chapter I',
    name: '星夜の思索者',
    englishName: 'Nocturne Thinkers',
    tagline: '直観と論理の翼で、世界の仕組みを静かに見通す群れ',
    accent: '#3B5249',
  },
  poets: {
    id: 'poets',
    chapterLabel: 'Chapter II',
    name: '森の詩人たち',
    englishName: 'Forest Poets',
    tagline: '豊かな想像と深い共感で、物語と光を紡ぐ群れ',
    accent: '#6B5B7B',
  },
  guardians: {
    id: 'guardians',
    chapterLabel: 'Chapter III',
    name: '大地の守り手',
    englishName: 'Earth Guardians',
    tagline: '確かな誠実さと温もりで、日々の暮らしを支える群れ',
    accent: '#7A5B3E',
  },
  breeze: {
    id: 'breeze',
    chapterLabel: 'Chapter IV',
    name: '風の表現者',
    englishName: 'Breeze Artisans',
    tagline: '研ぎ澄まされた感性と行動力で、今を鮮やかに生きる群れ',
    accent: '#A85842',
  },
};

export const HOUSE_ORDER: HouseId[] = ['nocturne', 'poets', 'guardians', 'breeze'];

export const ANIMALS: AnimalProfile[] = [
  // Chapter I: 星夜の思索者 (NT)
  {
    id: 'white-owl',
    plateNumber: 'Plate No. 01',
    code: 'INTJ',
    house: 'nocturne',
    name: '白フクロウ',
    englishName: 'Snowy Owl',
    latinName: 'Strix Noctis',
    epithet: '静寂の星読み',
    catchphrase: '月夜の静けさの奥から、まだ誰も気づかぬ未来の地図を描く孤高の戦略家',
    botanicalPair: '月下美人と銀葉オリーブ',
    habitat: '星明かりの針葉樹林',
    accentColor: '#3B5249',
    softTint: '#E9F0EC',
    imagePath: './assets/animals/white-owl.jpg',
    keywords: ['静かな洞察', '長期ビジョン', '揺るがぬ自立'],
    summary:
      '騒がしい場所から一歩引き、森全体の風向きを俯瞰できる白フクロウ。目先の流行に流されず、「本質は何か」「三年後にどうあるべきか」を静かに見据えます。一見クールに見えても、内側には美学と理想への熱い灯火を絶やさず、一度心に決めた目標は緻密な設計図どおりに成し遂げる底力を秘めています。',
    strengths: [
      '複雑な事象から本質と法則を一瞬で見抜く洞察力',
      '周囲の空気に流されず、自分の美学と信念を貫く強さ',
      '長期的な構想を現実の仕組みへ落とし込む設計力',
    ],
    blindSpots: [
      '完璧を追い求めすぎて、自分にも他者にも基準が厳しくなりがち',
      '頭の中で結論が完成しているため、途中の気持ちの共有を省いてしまうことも',
    ],
    loveStyle:
      '軽やかな駆け引きより、知性と魂が深く響き合う一対一の信頼関係を求めます。心を開いた相手には驚くほど一途で、言葉少なでも行動で揺るぎない誠実さを示します。',
    workStyle:
      '全体設計・研究・クリエイティブディレクションなど、自分の裁量で構造から磨ける環境で真価を発揮。無駄な慣習を見直し、洗練されたシステムを生み出します。',
    secretCharm: '信頼する人の前だけでふと見せる、不器用で純粋な優しさと独特のユーモア。',
    bestMatches: ['otter', 'raven'],
    intriguingMatch: 'snow-rabbit',
    archetypeSpectrum: { EI: 24, NS: 82, FT: 26, JP: 78 },
  },
  {
    id: 'red-fox',
    plateNumber: 'Plate No. 02',
    code: 'INTP',
    house: 'nocturne',
    name: '赤ギツネ',
    englishName: 'Red Fox',
    latinName: 'Vulpes Curiosa',
    epithet: '霧の森の探究者',
    catchphrase: '「なぜ？」の足跡をどこまでも辿り、知の迷宮を軽やかに楽しむ思索家',
    botanicalPair: 'シダと赤い野いちご',
    habitat: '朝霧たなびく雑木林',
    accentColor: '#B85D3B',
    softTint: '#F7EAE3',
    imagePath: './assets/animals/red-fox.jpg',
    keywords: ['自在な知性', '本質への問い', '軽やかな独創'],
    summary:
      '澄んだ瞳で世界の仕組みを観察し続ける赤ギツネ。常識をそのまま受け入れるより、「本当にそうだろうか？」「別の角度から見たら？」と分解し、自分だけの理論を組み立てることに無上の喜びを覚えます。マイペースで掴みどころがないように見えて、興味の火がついた瞬間には誰も追いつけない集中力と独創性を放ちます。',
    strengths: [
      '既成概念に縛られない柔軟でシャープな分析力',
      '矛盾や違和感にいち早く気づく観察眼と知的好奇心',
      '誰に対しても偏見が少なく、フラットに向き合える公平さ',
    ],
    blindSpots: [
      '思考を深めることに夢中になり、実行や締め切りが後回しになりやすい',
      '自分の感情を言葉にするのが少し照れくさく、距離を取ってしまいがち',
    ],
    loveStyle:
      '束縛や過剰な干渉は苦手ですが、知的な会話が尽きない相手には自然と心を許します。同じ空間でそれぞれ好きなことに没頭できる「心地よい余白」を大切にします。',
    workStyle:
      '研究開発・設計・執筆・アルゴリズム構築など、難題のパズルを解く仕事で輝きます。細かい管理よりも「目的だけ渡されて自由に探究できる場」が最適です。',
    secretCharm: '好きな分野の話になると、急に子どもみたいに目を輝かせて止まらなくなる瞬間。',
    bestMatches: ['golden-eagle', 'golden-retriever'],
    intriguingMatch: 'white-deer',
    archetypeSpectrum: { EI: 22, NS: 84, FT: 22, JP: 25 },
  },
  {
    id: 'golden-eagle',
    plateNumber: 'Plate No. 03',
    code: 'ENTJ',
    house: 'nocturne',
    name: 'イヌワシ',
    englishName: 'Golden Eagle',
    latinName: 'Aquila Regalis',
    epithet: '蒼天の指揮者',
    catchphrase: '高い空から地平線の先を見据え、仲間とともに未来を現実へ変える先導者',
    botanicalPair: '月桂樹と山シダー',
    habitat: '風渡る高山と蒼天',
    accentColor: '#8C6239',
    softTint: '#F4EDE3',
    imagePath: './assets/animals/golden-eagle.svg',
    keywords: ['圧倒的推進力', '大局の視座', '誠実な統率'],
    summary:
      '凛とした眼差しで大きなビジョンを掲げるイヌワシ。曖昧な停滞を好まず、「どうすれば理想を最短で形にできるか」を瞬時に見抜いて旗を立てます。厳しい言葉を口にすることもありますが、それは相手やチームの力を心から信じているからこそ。困難な局面ほど翼を広げ、周囲に頼もしさと突破口をもたらします。',
    strengths: [
      '迷いのある場に明快な方針とスピードをもたらす決断力',
      '人や資源のポテンシャルを見抜き、適材適所へ導く力',
      '高い目標を掲げ、最後までやり抜く圧倒的な実行力',
    ],
    blindSpots: [
      '効率と成果を急ぐあまり、周囲のペースや繊細な感情を置き去りにしがち',
      '弱音を吐くのが苦手で、ひとりで責任を背負い込みやすい',
    ],
    loveStyle:
      'お互いを高め合えるパートナーシップに惹かれます。愛情表現はストレートで行動的。大切な人の夢や挑戦を全力で応援し、頼もしく背中を押し続けます。',
    workStyle:
      'プロジェクトの立ち上げ・経営・プロデュースなど、大きな舵取りを任されるほど本領を発揮。停滞した組織に新しい風を通す変革者です。',
    secretCharm: '普段は堂々としているのに、オフの時間には驚くほど甘え上手だったり、動物や自然に癒やされる一面。',
    bestMatches: ['red-fox', 'snow-rabbit'],
    intriguingMatch: 'white-owl',
    archetypeSpectrum: { EI: 80, NS: 78, FT: 24, JP: 84 },
  },
  {
    id: 'raven',
    plateNumber: 'Plate No. 04',
    code: 'ENTP',
    house: 'nocturne',
    name: 'ワタリガラス',
    englishName: 'Raven',
    latinName: 'Corvus Ingenium',
    epithet: '風を操る発明家',
    catchphrase: '常識の枠を軽やかに飛び越え、言葉と発想で新しい世界をひらくトリックスター',
    botanicalPair: '野生ラベンダーとアザミ',
    habitat: '光と雲が交差する丘陵',
    accentColor: '#5B4B7A',
    softTint: '#EFEBF6',
    imagePath: './assets/animals/raven.svg',
    keywords: ['閃きの連鎖', '機知とユーモア', '枠を超える冒険'],
    summary:
      '輝く瞳でいつも面白い発見を探しているワタリガラス。異質なアイデア同士を掛け合わせて誰も思いつかない企画を生み出す天才肌です。議論や対話を通じて思考を磨くのが大好きで、そのウィットに富んだ言葉は周囲の視野を一気に広げてくれます。退屈を嫌い、未知の扉を見つけると真っ先に羽ばたいていきます。',
    strengths: [
      '常識を鮮やかにひっくり返す発想力とアイデアの豊かさ',
      'どんな相手とも知的な会話で場を沸かせるコミュニケーション力',
      'ピンチさえも「面白い実験」として楽しめるタフな適応力',
    ],
    blindSpots: [
      '新しい閃きに次々と心が移り、細部の仕上げやルーチンワークに飽きやすい',
      '純粋な議論のつもりが、相手には論破されたように映ってしまうことも',
    ],
    loveStyle:
      '一緒にいて飽きない刺激と笑いを大切にします。お互いに自立しながらも、「次は何をしよう？」とワクワクを共有できる親友のような恋人に夢中になります。',
    workStyle:
      '新規事業・企画・広告・イノベーション創出など、0から1を生み出す舞台で無双。ルールが固定されすぎない環境ほど創造性が爆発します。',
    secretCharm: '飄々として見えて、実は仲間が本当に困っているときは誰より真っ先に知恵を絞って助けてくれる義理堅さ。',
    bestMatches: ['white-deer', 'white-owl'],
    intriguingMatch: 'otter',
    archetypeSpectrum: { EI: 78, NS: 84, FT: 28, JP: 22 },
  },

  // Chapter II: 森の詩人たち (NF)
  {
    id: 'white-deer',
    plateNumber: 'Plate No. 05',
    code: 'INFJ',
    house: 'poets',
    name: '白ジカ',
    englishName: 'White Deer',
    latinName: 'Cervus Lucis',
    epithet: '朝霧の預言者',
    catchphrase: '言葉にならない心の揺らぎをそっと汲み取り、静かな光を灯す森の案内人',
    botanicalPair: '白椿とビロード苔',
    habitat: '朝露きらめく深い聖域の森',
    accentColor: '#4A6B6B',
    softTint: '#E9F1F1',
    imagePath: './assets/animals/white-deer.jpg',
    keywords: ['静謐な共感', '深い直観', '揺るぎない理想'],
    summary:
      '澄んだ空気を纏い、人の心の奥にある本当の願いをそっと感じ取る白ジカ。普段は穏やかで控えめですが、内側には「世界や大切な人をより良くしたい」という静かで強い信念が流れています。表面的な言葉よりも行間や気配を読み取り、相手自身も気づいていない可能性をそっと照らし出す不思議な温もりを持っています。',
    strengths: [
      '言葉の奥にある感情や本質を静かに見抜く深い共感力',
      '理想を絵空事で終わらせず、粘り強く形にしていく芯の強さ',
      '人それぞれの物語を尊重し、安心できる場を生み出す包容力',
    ],
    blindSpots: [
      '周囲の感情を吸収しすぎて、気づかないうちに心を消耗させてしまう',
      '自分の本音や疲れを隠して「大丈夫」と微笑み続けてしまいがち',
    ],
    loveStyle:
      '表面的な付き合いは好まず、心の深い場所を安心して見せ合える運命的な絆を求めます。一度愛した相手には惜しみない優しさと献身を注ぎます。',
    workStyle:
      'カウンセリング・編集・デザイン・教育・社会課題の解決など、「誰かの人生に意味のある変化を届ける仕事」で深い充実感と才能を発揮します。',
    secretCharm: '普段の穏やかさとは裏腹に、譲れない正義や美意識に触れたときに見せる凛とした眼差し。',
    bestMatches: ['raven', 'otter'],
    intriguingMatch: 'snow-rabbit',
    archetypeSpectrum: { EI: 24, NS: 82, FT: 78, JP: 76 },
  },
  {
    id: 'snow-rabbit',
    plateNumber: 'Plate No. 06',
    code: 'INFP',
    house: 'poets',
    name: 'ユキウサギ',
    englishName: 'Snow Rabbit',
    latinName: 'Lepus Somnia',
    epithet: '花園の夢想家',
    catchphrase: '心の奥に小さな物語の庭園を持ち、優しさと美意識で世界を彩る詩人',
    botanicalPair: '薄桜とカモミール',
    habitat: '春霞の野原と花咲く小径',
    accentColor: '#B56B7A',
    softTint: '#F8ECEF',
    imagePath: './assets/animals/snow-rabbit.jpg',
    keywords: ['豊かな想像力', '純粋な誠実', '繊細な美意識'],
    summary:
      '柔らかな感性で日常のささやかな美しさを拾い集めるユキウサギ。自分の価値観や「本当に心から納得できるか」を何より大切にし、偽りのない生き方を求めます。争いを好まず穏やかに見えますが、誰かの痛みに寄り添う優しさと、独自の表現世界を紡ぎ出す想像力は、森のどの動物にも真似できない宝物です。',
    strengths: [
      'ありふれた日常に詩的な美しさや物語を見出す感受性',
      '相手の個性をジャッジせず、ありのままを受け止める温かさ',
      '自分の心に正直で、創作や表現に魂を込められる誠実さ',
    ],
    blindSpots: [
      '理想が高いために現実とのギャップで落ち込み、動けなくなることがある',
      '対立を避けようとして、自分の希望を飲み込んでしまいがち',
    ],
    loveStyle:
      'ロマンチックで一途な愛情の持ち主。派手な演出よりも、心が通じ合う静かな会話や小さな記念日、言葉のぬくもりをいつまでも大切に記憶します。',
    workStyle:
      'イラスト・文章・音楽・UXデザイン・福祉など、自分の価値観と共鳴するテーマで想像力を羽ばたかせるとき、人の心を打つ作品や仕事を生み出します。',
    secretCharm: 'おっとりしているのに、心を許した相手の前で急に繰り出すユニークな空想話と無邪気な笑顔。',
    bestMatches: ['golden-retriever', 'golden-eagle'],
    intriguingMatch: 'white-deer',
    archetypeSpectrum: { EI: 22, NS: 80, FT: 84, JP: 24 },
  },
  {
    id: 'golden-retriever',
    plateNumber: 'Plate No. 07',
    code: 'ENFJ',
    house: 'poets',
    name: 'ゴールデンレトリバー',
    englishName: 'Golden Retriever',
    latinName: 'Canis Solaris',
    epithet: '陽だまりの案内人',
    catchphrase: '出会う人の輝きを誰より早く見つけ、温かな言葉で未来へ導く太陽の伴走者',
    botanicalPair: '向日葵とミモザ',
    habitat: '光あふれる森の広場',
    accentColor: '#C28B37',
    softTint: '#FAF2E1',
    imagePath: './assets/animals/golden-retriever.jpg',
    keywords: ['太陽の包容力', '引き出す力', '誠実な情熱'],
    summary:
      'そこにいるだけで場の空気がふっと明るくなるゴールデンレトリバー。人の長所や隠れた才能に自然と目が向き、「あなたならできるよ」と心から背中を押す天性の導き手です。共感力と行動力の両方を備えており、バラバラだった人たちを温かなひとつの輪へと結びつける求心力を持っています。',
    strengths: [
      '相手の可能性を信じ、言葉と笑顔で力を引き出すエンパワーメント力',
      '全体の空気と一人ひとりの気持ちを同時に気遣えるバランス感覚',
      '理想のコミュニティや目標に向けて周囲を巻き込む情熱',
    ],
    blindSpots: [
      '誰かのために尽くしすぎて、自分自身の休息や本音を後回しにしがち',
      '全員に喜んでほしい気持ちから、批判や冷たい空気に傷つきやすい',
    ],
    loveStyle:
      '惜しみない愛情を注ぎ、パートナーの一番の味方でい続けます。記念日やサプライズも大切にし、二人で成長し合える温かな関係を育みます。',
    workStyle:
      '教育・チームマネジメント・コミュニティ運営・ブランディングなど、人と人をつなぎ、誰かの挑戦を輝かせる舞台で圧倒的な存在感を放ちます。',
    secretCharm: 'みんなを元気づけた帰り道、ふと一人で星空を見上げて感傷に浸るロマンチックな一面。',
    bestMatches: ['snow-rabbit', 'red-fox'],
    intriguingMatch: 'dolphin',
    archetypeSpectrum: { EI: 82, NS: 74, FT: 84, JP: 76 },
  },
  {
    id: 'otter',
    plateNumber: 'Plate No. 08',
    code: 'ENFP',
    house: 'poets',
    name: 'カワウソ',
    englishName: 'River Otter',
    latinName: 'Lutra Ludens',
    epithet: '清流の冒険家',
    catchphrase: 'きらめく好奇心を抱いて流れに飛び込み、世界に彩りと笑顔を運ぶ自由人',
    botanicalPair: '睡蓮と勿忘草',
    habitat: '陽光きらめく森の清流',
    accentColor: '#3F7C85',
    softTint: '#E6F2F4',
    imagePath: './assets/animals/otter.jpg',
    keywords: ['尽きない好奇心', '心をほどく魅力', '自由なひらめき'],
    summary:
      'きらきらした瞳で「これ、面白そう！」を次々と見つけ出すカワウソ。人懐っこくオープンな心で誰の壁もすっと溶かし、退屈な日常に魔法のようなワクワクを吹き込みます。一見ただ楽しそうに見えて、実は人の心の機微にとても敏感で、誰かがひとりぼっちにならないようにそっと気を配る優しさも秘めています。',
    strengths: [
      '初対面の人とも一瞬で打ち解け、場のエネルギーを明るくする魅力',
      '点と点を自由に結びつけ、新鮮なストーリーや企画を生み出す発想力',
      '変化を恐れず、新しい体験からどんどん成長していく軽やかさ',
    ],
    blindSpots: [
      '面白いことが多すぎて、同時にいくつも手を広げて収拾がつかなくなりがち',
      '細かい事務作業や単調な繰り返しになると急にエネルギーが切れやすい',
    ],
    loveStyle:
      '感情表現が豊かで、好きな人には全力で「大好き」を伝えます。一緒に新しい場所へ出かけたり、深夜まで夢を語り合ったりできる関係に心が満たされます。',
    workStyle:
      '企画・クリエイティブ・広報・イベント・起業など、自由度が高く人とワクワクを共有できるフィールドで唯一無二の輝きを放ちます。',
    secretCharm: '普段はムードメーカーなのに、大切な人の真剣な悩みには誰より深く静かに寄り添ってくれる誠実さ。',
    bestMatches: ['white-owl', 'white-deer'],
    intriguingMatch: 'raven',
    archetypeSpectrum: { EI: 84, NS: 82, FT: 80, JP: 22 },
  },

  // Chapter III: 大地の守り手 (SJ)
  {
    id: 'brown-bear',
    plateNumber: 'Plate No. 09',
    code: 'ISTJ',
    house: 'guardians',
    name: 'ヒグマ',
    englishName: 'Brown Bear',
    latinName: 'Ursus Fidelis',
    epithet: '古樹の守護者',
    catchphrase: '静かな誠実さと揺るがぬ責任感で、大切な約束と暮らしを守り抜く大樹のような存在',
    botanicalPair: 'どんぐりと松ぼっくり',
    habitat: '年輪刻む大木の森',
    accentColor: '#6E4F3A',
    softTint: '#F2ECE6',
    imagePath: './assets/animals/brown-bear.jpg',
    keywords: ['揺るがぬ誠実', '確かな実務力', '静かな安心感'],
    summary:
      '派手なアピールはしなくとも、引き受けた約束は必ず最後までやり遂げるヒグマ。根拠のない思いつきよりも、積み重ねてきた経験と確かな事実を重んじます。周囲が慌てる場面でも動じずに一つひとつ整えていく姿は、森の仲間たちにとって「この人がいれば大丈夫」と思える最大の拠り所です。',
    strengths: [
      '言葉より行動で信頼を積み上げる、揺るぎない誠実さと責任感',
      '細部の見落としを防ぎ、質の高い仕事を安定して仕上げる精密さ',
      '感情に振り回されず、現実的な手順で確実に物事を進める力',
    ],
    blindSpots: [
      '急な方針転換やルールのない場ではストレスを感じやすい',
      '慎重さゆえに、まだ形になっていない未知の挑戦に踏み出すまで時間がかかる',
    ],
    loveStyle:
      '軽い恋より、長く穏やかに寄り添い合える誠実な愛を選びます。甘い言葉は少なくても、約束を守り、暮らしを支え続ける深い愛情で相手を包みます。',
    workStyle:
      '品質管理・財務・インフラ・専門職・プロジェクト推進など、正確さと信頼が命となる領域で圧倒的な評価と感謝を集めます。',
    secretCharm: '真面目で硬派に見えるのに、お気に入りのスイーツや趣味の話になるとふっと表情が緩む可愛らしさ。',
    bestMatches: ['cockatoo', 'cheetah'],
    intriguingMatch: 'hedgehog',
    archetypeSpectrum: { EI: 24, NS: 22, FT: 26, JP: 86 },
  },
  {
    id: 'hedgehog',
    plateNumber: 'Plate No. 10',
    code: 'ISFJ',
    house: 'guardians',
    name: 'ハリネズミ',
    englishName: 'Woodland Hedgehog',
    latinName: 'Erinaceus Mitis',
    epithet: '木漏れ日の世話役',
    catchphrase: '小さな変化や誰かの好みをそっと覚え、温かな気配りで日々を包む森の守り手',
    botanicalPair: '野苺と四つ葉のクローバー',
    habitat: '落ち葉ふかふかの木漏れ日林',
    accentColor: '#8C6D46',
    softTint: '#F5EFE4',
    imagePath: './assets/animals/hedgehog.jpg',
    keywords: ['細やかな気配り', '温かな記憶力', '静かな献身'],
    summary:
      '控えめで優しい眼差しを持ちながら、大切な人のためなら驚くほどの粘り強さを発揮するハリネズミ。「あの人が好きだったお茶」「少し疲れていそうな表情」など、他の人が見過ごす小さなサインを丁寧にすくい上げます。安心できる暮らしと穏やかな調和を、日々の小さな思いやりでそっと編み上げる存在です。',
    strengths: [
      '相手が言葉にする前に必要なサポートへ気づく繊細な観察力',
      '約束や思い出を大切にし、長い時間をかけて深い信頼を育む力',
      '裏方の仕事も手を抜かず、丁寧に仕上げる誠実さと持続力',
    ],
    blindSpots: [
      '「断ったら悪いかな」と無理を引き受け、ひとりで抱え込んでしまいがち',
      '自分の頑張りを過小評価しやすく、もっと頼ってよい場面でも遠慮してしまう',
    ],
    loveStyle:
      '相手の日常をそっと温める、春の日差しのような愛情を注ぎます。心の距離が縮まるまで少し慎重ですが、一度信頼するとどこまでも一途で優しいパートナーになります。',
    workStyle:
      '医療・教育・サポート・総務・細やかなモノづくりなど、人の暮らしを陰から確かに支え、「ありがとう」が直接届く環境で大きく輝きます。',
    secretCharm: '普段はおっとり優しいのに、大切な仲間が不当に扱われたときだけ見せる、まっすぐで凛とした勇気。',
    bestMatches: ['cheetah', 'cockatoo'],
    intriguingMatch: 'brown-bear',
    archetypeSpectrum: { EI: 26, NS: 24, FT: 82, JP: 80 },
  },
  {
    id: 'lion',
    plateNumber: 'Plate No. 11',
    code: 'ESTJ',
    house: 'guardians',
    name: 'ライオン',
    englishName: 'Savanna Lion',
    latinName: 'Panthera Dux',
    epithet: '草原の統率者',
    catchphrase: '明快な判断と揺るがぬ誇りで、仲間を確かな勝利と安心へ導く頼れる主役',
    botanicalPair: 'マリーゴールドと黄金の麦穂',
    habitat: '陽光そそぐ黄金の草原',
    accentColor: '#B06A2B',
    softTint: '#F8EDE2',
    imagePath: './assets/animals/lion.jpg',
    keywords: ['明快なリーダーシップ', '実直な実行力', '仲間への誇り'],
    summary:
      '背筋を伸ばし、正面から物事に向き合う堂々としたライオン。曖昧な先延ばしを嫌い、事実とルールに基づいてテキパキと仕組みを整えていきます。口調がはっきりしているため厳格に見えることもありますが、根底にあるのは「仲間全員が報われる結果を出したい」という熱い責任感と面倒見の良さです。',
    strengths: [
      '混乱した状況でも即座に優先順位を整理し、前進させる統率力',
      '言行一致で、自分が掲げた基準を率先して体現する誠実さ',
      '現実的なゴールを設定し、計画を確実に達成へ導く実行力',
    ],
    blindSpots: [
      '「正しさ」を優先するあまり、回り道や気分屋な相手のペースにやきもきしがち',
      '休むことや頼ることを「甘え」と感じてしまい、肩に力が入りやすい',
    ],
    loveStyle:
      '裏表のない真っ直ぐな愛情表現が魅力。大切な人を守る意識がとても強く、将来の見通しや暮らしの基盤をしっかりと築こうとする頼もしい存在です。',
    workStyle:
      'マネジメント・プロジェクト統括・オペレーション改善・法務や組織運営など、確かな基準と実行力で成果を出す場で揺るぎない信頼を得ます。',
    secretCharm: '頼られると断れない親分肌で、実はサプライズや褒め言葉に素直に照れてしまう純朴さ。',
    bestMatches: ['red-panda', 'black-panther'],
    intriguingMatch: 'dolphin',
    archetypeSpectrum: { EI: 82, NS: 24, FT: 24, JP: 84 },
  },
  {
    id: 'dolphin',
    plateNumber: 'Plate No. 12',
    code: 'ESFJ',
    house: 'guardians',
    name: 'イルカ',
    englishName: 'Bottlenose Dolphin',
    latinName: 'Delphinus Harmonia',
    epithet: '潮風のつなぎ手',
    catchphrase: '軽やかな笑顔と細やかな心配りで、みんなの心を一つの輪に結ぶ調和の使者',
    botanicalPair: '紫陽花とシーホリー',
    habitat: 'きらめく入江と潮風の岬',
    accentColor: '#3D6E8E',
    softTint: '#E7F0F6',
    imagePath: './assets/animals/dolphin.svg',
    keywords: ['温かな社交性', '場を整える力', '寄り添う誠実'],
    summary:
      '軽やかな声と柔らかな笑顔で、人々が自然と集まる居場所をつくるイルカ。誰かが輪に入りづらそうにしていれば真っ先に声をかけ、みんなで喜びを分かち合うことに何よりの幸せを感じます。気配りだけでなく段取り上手でもあり、楽しいイベントや心地よい人間関係をさりげなく支える名ホストです。',
    strengths: [
      '誰とでもすぐに温かい関係を築ける親しみやすさと社交力',
      '場の空気を読み、全員が居心地よく過ごせるように整える調整力',
      '感謝や労いを言葉にして伝えられる、人を元気にする表現力',
    ],
    blindSpots: [
      '周囲からの評価や人間関係の摩擦を気にしすぎて心が疲れやすい',
      '「みんなのため」を優先し、自分の本当の望みを後回しにしてしまいがち',
    ],
    loveStyle:
      'まめな連絡や日々の「ありがとう」を大切にする、愛情深く誠実なパートナー。お互いの家族や友人も含めて、温かなつながりを育むことに喜びを感じます。',
    workStyle:
      'カスタマーサクセス・広報・人事・ホスピタリティ・チームコーディネーターなど、人との信頼関係がそのまま価値になる仕事で周囲から愛されます。',
    secretCharm: 'みんなの記念日や好物を驚くほど細かく覚えていて、何気ない日にぴったりの贈り物をくれる優しさ。',
    bestMatches: ['black-panther', 'red-panda'],
    intriguingMatch: 'golden-retriever',
    archetypeSpectrum: { EI: 84, NS: 26, FT: 82, JP: 78 },
  },

  // Chapter IV: 風の表現者 (SP)
  {
    id: 'black-panther',
    plateNumber: 'Plate No. 13',
    code: 'ISTP',
    house: 'breeze',
    name: 'クロヒョウ',
    englishName: 'Black Panther',
    latinName: 'Panthera Umbra',
    epithet: '静かなる職人',
    catchphrase: '無駄を削ぎ落とした静かな所作で、本質と構造を一瞬で見抜く孤高のクラフトマン',
    botanicalPair: 'ユーカリと銀葉セージ',
    habitat: '静寂の岩場と深い常緑樹林',
    accentColor: '#3D4E4F',
    softTint: '#E9EEEE',
    imagePath: './assets/animals/black-panther.jpg',
    keywords: ['冷静な即応力', '研ぎ澄まされた技', '飾らぬ自由'],
    summary:
      '多くを語らず、確かな観察と手際の良さで問題を鮮やかに解決するクロヒョウ。複雑な理論をこねくり回すより、実際に触れて試しながら仕組みを体得していく実践派です。普段は省エネでマイペースですが、いざトラブルや緊急事態が起きると誰より冷静に最善手を打ち、周囲を驚かせます。',
    strengths: [
      'ピンチの瞬間ほど頭が冴えわたる冷静さと現場対応力',
      '道具や技術の本質を素早く掴み、洗練された技へと高める職人肌',
      '他人の目を気にしすぎず、自然体でいられるしなやかな自立心',
    ],
    blindSpots: [
      '自分の気持ちや考えを言葉にするのが面倒になり、誤解されることがある',
      '長い会議や形式的なルールに縛られると、一気に意欲が薄れやすい',
    ],
    loveStyle:
      'ベタベタした依存より、お互いの自由を尊重し合う大人な距離感が心地よいタイプ。言葉での愛情表現は控えめでも、さりげなく荷物を運んだり困り事を解決したりと行動で愛を示します。',
    workStyle:
      'エンジニアリング・クラフト・建築・写真・フィールドワークなど、手を動かして具体的な解決策や美しい機能美を生み出す領域で無類の強さを発揮します。',
    secretCharm: 'クールに見えて、実は自分の「お気に入り」に対してはとことんこだわる無邪気な少年・少女のような心。',
    bestMatches: ['dolphin', 'lion'],
    intriguingMatch: 'red-panda',
    archetypeSpectrum: { EI: 24, NS: 22, FT: 24, JP: 24 },
  },
  {
    id: 'red-panda',
    plateNumber: 'Plate No. 14',
    code: 'ISFP',
    house: 'breeze',
    name: 'レッサーパンダ',
    englishName: 'Red Panda',
    latinName: 'Ailurus Aesthetica',
    epithet: '彩りの芸術家',
    catchphrase: '風の色や季節の匂いを五感で抱きしめ、自分だけの美しさを紡ぐ穏やかな感性家',
    botanicalPair: '秋紅葉と若竹',
    habitat: '木漏れ日ゆれる竹と楓の森',
    accentColor: '#B6533E',
    softTint: '#F8ECE8',
    imagePath: './assets/animals/red-panda.jpg',
    keywords: ['鋭い美意識', 'やわらかな芯', '今を味わう感性'],
    summary:
      '光や色、質感、音楽といった「今この瞬間の美しさ」に誰より敏感なレッサーパンダ。人前で自分を誇示することは少ないものの、持ち物や空間、表現の端々にハッとするほど洗練されたセンスが宿ります。穏やかで平和を愛する一方、「自分の感性に嘘はつきたくない」という静かで確かな芯を持っています。',
    strengths: [
      '色・音・空間の調和を直感的に感じ取る天性の美的センス',
      '相手を無理に変えようとせず、ありのままを尊重する優しい包容力',
      '日常の中に小さな幸せやアートを見つけ出す豊かな感性',
    ],
    blindSpots: [
      '長期計画や数字の管理に追われると、本来の伸びやかさが縮こまりやすい',
      '批判や強い口調を真正面から受け止めてしまい、静かに距離を置きがち',
    ],
    loveStyle:
      '無理に飾らず、一緒に美味しいものを食べたり季節の景色を眺めたりする穏やかな時間を愛します。言葉より仕草や小さな気遣いで深い想いを伝えます。',
    workStyle:
      'デザイン・ファッション・料理・フラワー・映像・手仕事など、五感の美意識と丁寧な手触りを活かせる分野で唯一無二の世界観を築きます。',
    secretCharm: 'おっとり癒やし系に見えて、自分が心から「好き！」と感じたものには驚くほど情熱的な行動力を見せるギャップ。',
    bestMatches: ['lion', 'dolphin'],
    intriguingMatch: 'black-panther',
    archetypeSpectrum: { EI: 26, NS: 26, FT: 80, JP: 22 },
  },
  {
    id: 'cheetah',
    plateNumber: 'Plate No. 15',
    code: 'ESTP',
    house: 'breeze',
    name: 'チーター',
    englishName: 'Cheetah',
    latinName: 'Acinonyx Ventus',
    epithet: '疾風の挑戦者',
    catchphrase: '迷う前に風を切り、鮮やかな機転と度胸でチャンスを掴み取るアクションスター',
    botanicalPair: 'ひなげしと柑橘の葉',
    habitat: '風吹き抜ける広大な草原',
    accentColor: '#C46B33',
    softTint: '#FAF0E6',
    imagePath: './assets/animals/cheetah.jpg',
    keywords: ['電光石火の行動', '鋭い現実眼', '場を動かす度胸'],
    summary:
      '「まずやってみよう！」の軽やかさと抜群の瞬発力を持つチーター。机上の空論にとどまらず、現場の空気と相手の表情を瞬時に読み取って最適解へ飛び込みます。スリルや新しい挑戦ほど瞳が輝き、停滞した空気を一気に吹き飛ばす爽快なエネルギーで、周囲に勇気と活気をもたらします。',
    strengths: [
      'チャンスの瞬間を逃さず飛び込める圧倒的な行動力と度胸',
      '目の前の状況をリアルに把握し、臨機応変に解決する実践知',
      '明るく飾らない人柄で、人を惹きつけ場を活性化させるカリスマ',
    ],
    blindSpots: [
      'スピード感を重視するあまり、長期的なリスクや細かな約束事を見落としやすい',
      '退屈や変化のないルーチンが続くと、衝動的に新しい刺激を求めがち',
    ],
    loveStyle:
      '駆け引きが少なくストレートで情熱的。一緒にスポーツや旅、新しい体験を思いきり楽しむアクティブなデートで絆がぐっと深まります。',
    workStyle:
      '営業・事業開発・スポーツ・エンターテインメント・現場ディレクションなど、スピードと機転がそのまま成果に直結するステージで無双します。',
    secretCharm: 'タフで陽気に見えて、実は仲間思いで涙もろく、感謝の言葉を素直に届けられる真っ直ぐさ。',
    bestMatches: ['hedgehog', 'brown-bear'],
    intriguingMatch: 'cockatoo',
    archetypeSpectrum: { EI: 84, NS: 22, FT: 26, JP: 22 },
  },
  {
    id: 'cockatoo',
    plateNumber: 'Plate No. 16',
    code: 'ESFP',
    house: 'breeze',
    name: 'コバタン',
    englishName: 'Sulphur-Crested Cockatoo',
    latinName: 'Cacatua Festa',
    epithet: '祝祭のエンターテイナー',
    catchphrase: '何気ない一日を祝祭へと変え、笑顔と華やぎで森じゅうを照らす生粋の表現者',
    botanicalPair: 'ハイビスカスと花ユーカリ',
    habitat: '陽光と花の香る南の森',
    accentColor: '#C85A6A',
    softTint: '#FAECEE',
    imagePath: './assets/animals/cockatoo.svg',
    keywords: ['輝く表現力', '今を祝う心', '愛され上手'],
    summary:
      'ふわりと冠羽を広げ、いるだけでその場を華やかな祝祭に変えてしまうコバタン。楽しいこと、美しいもの、美味しい時間を誰かと分かち合う天才です。人に対する温かな関心と抜群のセンスを持ち、「今ここ」を全力で楽しむ姿が、周りの人の緊張や悩みを自然とほぐしていきます。',
    strengths: [
      'どんな場所にも温かな笑顔と華やぎをもたらす天性のスター性',
      '人の表情やムードを瞬時に察知して盛り上げる抜群のセンス',
      '過去や未来に縛られすぎず、今この瞬間を豊かに味わう生命力',
    ],
    blindSpots: [
      '楽しい予定を優先しすぎて、地道な準備や先々の計画が後回しになりやすい',
      'いつも明るく振る舞うぶん、ひとりの時間にふと寂しさを抱え込むことも',
    ],
    loveStyle:
      '愛されることも愛することも全力で楽しむロマンチスト。相手を笑顔にするサプライズや、感情を素直に言葉やハグで伝え合う温かな関係を大切にします。',
    workStyle:
      'パフォーマンス・接客・イベント・PR・クリエイティブ表現など、人前で魅力を届け、目の前の相手を笑顔にするフィールドで一番輝きます。',
    secretCharm: '華やかで陽気な印象の奥に、大切な人の小さな変化をそっと気遣う繊細で優しい眼差しを持っていること。',
    bestMatches: ['brown-bear', 'hedgehog'],
    intriguingMatch: 'cheetah',
    archetypeSpectrum: { EI: 86, NS: 24, FT: 82, JP: 20 },
  },
];

export const ANIMAL_BY_ID: Record<AnimalId, AnimalProfile> = ANIMALS.reduce(
  (acc, animal) => {
    acc[animal.id] = animal;
    return acc;
  },
  {} as Record<AnimalId, AnimalProfile>,
);

export const ANIMAL_BY_CODE: Record<MbtiCode, AnimalProfile> = ANIMALS.reduce(
  (acc, animal) => {
    acc[animal.code] = animal;
    return acc;
  },
  {} as Record<MbtiCode, AnimalProfile>,
);

export function isValidAnimalId(value: string | null): value is AnimalId {
  return value !== null && Object.prototype.hasOwnProperty.call(ANIMAL_BY_ID, value);
}
