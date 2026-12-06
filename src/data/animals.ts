import type { AnimalId, AnimalProfile, RealmId, RealmInfo } from '../types/personality';

export const REALMS: Record<RealmId, RealmInfo> = {
  "forest": {
    "id": "forest",
    "chapterLabel": "Realm I",
    "name": "深森の棲み処",
    "englishName": "Deep Forest",
    "tagline": "古樹の木漏れ日と静かな苔の香りに抱かれて生きる森の住人たち",
    "accent": "#3B5249",
    "softTint": "#E9F0EC"
  },
  "meadow": {
    "id": "meadow",
    "chapterLabel": "Realm II",
    "name": "花野と草原",
    "englishName": "Sunlit Meadow",
    "tagline": "陽光の降りそそぐ草原と花畑をのびやかに駆ける仲間たち",
    "accent": "#A66A38",
    "softTint": "#F7EEE3"
  },
  "sky": {
    "id": "sky",
    "chapterLabel": "Realm III",
    "name": "蒼天と風",
    "englishName": "Sky & Canopy",
    "tagline": "風を読み、高い空と梢のあいだを自在に舞う翼の標本たち",
    "accent": "#5B4B7A",
    "softTint": "#EFEBF6"
  },
  "waters": {
    "id": "waters",
    "chapterLabel": "Realm IV",
    "name": "清流と蒼海",
    "englishName": "Waters & Ocean",
    "tagline": "透き通る渓流から深い青の海原まで、流れとともに息づく生き物たち",
    "accent": "#3D6E8E",
    "softTint": "#E7F0F6"
  },
  "alpine": {
    "id": "alpine",
    "chapterLabel": "Realm V",
    "name": "雪嶺と極地",
    "englishName": "Alpine & Frost",
    "tagline": "凛とした白銀の嶺と澄んだ冬空の下で芯の強さを宿す孤高の標本たち",
    "accent": "#4A6B6B",
    "softTint": "#E9F1F1"
  },
  "mystic": {
    "id": "mystic",
    "chapterLabel": "Realm VI",
    "name": "星夜と秘境",
    "englishName": "Twilight & Mystic",
    "tagline": "薄明の霧や星明かりの奥で、不思議な個性と美意識を放つ希少種たち",
    "accent": "#8F4F5E",
    "softTint": "#F7EAEF"
  }
};

export const REALM_ORDER: RealmId[] = ['forest', 'meadow', 'sky', 'waters', 'alpine', 'mystic'];

export const ANIMALS: AnimalProfile[] = [
  {
    "id": "white-owl",
    "plateNumber": "Plate No. 01",
    "realm": "forest",
    "name": "白フクロウ",
    "englishName": "Snowy Owl",
    "latinName": "Strix Noctis",
    "epithet": "静寂の星読み",
    "catchphrase": "騒がしさから一歩引き、森全体の風向きと三年先の未来を静かに見通す戦略家気質。月下美人と銀葉オリーブの気配を纏う「静寂の星読み」",
    "botanicalPair": "月下美人と銀葉オリーブ",
    "habitat": "星明かりの針葉樹林",
    "accentColor": "#3B5249",
    "softTint": "#E9F0EC",
    "imagePath": "./assets/animals/white-owl.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "静かな洞察",
      "長期ビジョン",
      "揺るがぬ自立"
    ],
    "summary": "騒がしさから一歩引き、森全体の風向きと三年先の未来を静かに見通す戦略家気質を持つ白フクロウ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。星明かりの針葉樹林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「静かな洞察」を軸に、騒がしさから一歩引き、森全体の風向きと三年先の未来を静かに見通す戦略家気質を自然と体現できる魅力",
      "「長期ビジョン」によって、周囲に独自の価値や安心感をもたらす力",
      "「揺るがぬ自立」を活かした、白フクロウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "軽やかな駆け引きより、知性と価値観が深く響き合う一対一の信頼関係を求める。白フクロウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "全体設計・研究・ディレクションなど構造から磨ける環境で真価を発揮。自分らしいリズムと「静かな洞察」が活きる舞台で大きく花開きます。",
    "secretCharm": "信頼する人の前だけでふと見せる不器用で純粋な優しさと独特のユーモア。",
    "vector": {
      "O": 84,
      "C": 82,
      "E": 20,
      "A": 34,
      "N": 42
    },
    "artPromptSubject": "serene Snowy White Owl with amber-gold eyes framed by luminous moonflowers and silver-green olive branches"
  },
  {
    "id": "red-fox",
    "plateNumber": "Plate No. 02",
    "realm": "forest",
    "name": "赤ギツネ",
    "englishName": "Red Fox",
    "latinName": "Vulpes Curiosa",
    "epithet": "霧の森の探究者",
    "catchphrase": "「なぜ？」の足跡を辿り、常識を軽やかに分解して自分だけの理論を組み立てる思索家。シダと赤い野いちごの気配を纏う「霧の森の探究者」",
    "botanicalPair": "シダと赤い野いちご",
    "habitat": "朝霧たなびく雑木林",
    "accentColor": "#B85D3B",
    "softTint": "#F7EAE3",
    "imagePath": "./assets/animals/red-fox.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "自在な知性",
      "本質への問い",
      "軽やかな独創"
    ],
    "summary": "「なぜ？」の足跡を辿り、常識を軽やかに分解して自分だけの理論を組み立てる思索家を持つ赤ギツネ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。朝霧たなびく雑木林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「自在な知性」を軸に、「なぜ？」の足跡を辿り、常識を軽やかに分解して自分だけの理論を組み立てる思索家を自然と体現できる魅力",
      "「本質への問い」によって、周囲に独自の価値や安心感をもたらす力",
      "「軽やかな独創」を活かした、赤ギツネならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "束縛を嫌い、知的な会話が尽きない相手と心地よい余白を分かち合う。赤ギツネらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "研究開発・設計・執筆など難題のパズルを自由に解くフィールドで輝く。自分らしいリズムと「自在な知性」が活きる舞台で大きく花開きます。",
    "secretCharm": "好きな分野の話になると急に子どもみたいに目を輝かせて止まらなくなる瞬間。",
    "vector": {
      "O": 88,
      "C": 34,
      "E": 32,
      "A": 32,
      "N": 46
    },
    "artPromptSubject": "alert curious Red Fox with rust-orange fur nestled amidst autumn ferns and crimson wild berries"
  },
  {
    "id": "white-deer",
    "plateNumber": "Plate No. 03",
    "realm": "forest",
    "name": "白ジカ",
    "englishName": "White Deer",
    "latinName": "Cervus Lucis",
    "epithet": "朝霧の預言者",
    "catchphrase": "言葉にならない心の揺らぎをそっと汲み取り、相手自身も気づかぬ光を照らす案内人。白椿とビロード苔の気配を纏う「朝霧の預言者」",
    "botanicalPair": "白椿とビロード苔",
    "habitat": "朝露きらめく聖域の森",
    "accentColor": "#4A6B6B",
    "softTint": "#E9F1F1",
    "imagePath": "./assets/animals/white-deer.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "静謐な共感",
      "深い直観",
      "揺るぎない理想"
    ],
    "summary": "言葉にならない心の揺らぎをそっと汲み取り、相手自身も気づかぬ光を照らす案内人を持つ白ジカ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。朝露きらめく聖域の森に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「静謐な共感」を軸に、言葉にならない心の揺らぎをそっと汲み取り、相手自身も気づかぬ光を照らす案内人を自然と体現できる魅力",
      "「深い直観」によって、周囲に独自の価値や安心感をもたらす力",
      "「揺るぎない理想」を活かした、白ジカならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "心の深い場所を安心して見せ合える運命的な絆を何より大切にする。白ジカらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "カウンセリング・編集・デザイン・教育など人の人生に意味ある変化を届ける仕事。自分らしいリズムと「静謐な共感」が活きる舞台で大きく花開きます。",
    "secretCharm": "普段の穏やかさとは裏腹に、譲れない美意識に触れたとき見せる凛とした眼差し。",
    "vector": {
      "O": 86,
      "C": 76,
      "E": 22,
      "A": 84,
      "N": 72
    },
    "artPromptSubject": "mystical gentle White Deer with branching antlers surrounded by white camellia blossoms and velvet emerald moss"
  },
  {
    "id": "brown-bear",
    "plateNumber": "Plate No. 04",
    "realm": "forest",
    "name": "ヒグマ",
    "englishName": "Brown Bear",
    "latinName": "Ursus Fidelis",
    "epithet": "古樹の守護者",
    "catchphrase": "派手なアピールはせずとも、引き受けた約束を必ず最後まで守り抜く大樹のような存在。どんぐりと松ぼっくりの気配を纏う「古樹の守護者」",
    "botanicalPair": "どんぐりと松ぼっくり",
    "habitat": "年輪刻む大木の森",
    "accentColor": "#6E4F3A",
    "softTint": "#F2ECE6",
    "imagePath": "./assets/animals/brown-bear.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "揺るがぬ誠実",
      "確かな実務力",
      "静かな安心感"
    ],
    "summary": "派手なアピールはせずとも、引き受けた約束を必ず最後まで守り抜く大樹のような存在を持つヒグマ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。年輪刻む大木の森に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「揺るがぬ誠実」を軸に、派手なアピールはせずとも、引き受けた約束を必ず最後まで守り抜く大樹のような存在を自然と体現できる魅力",
      "「確かな実務力」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな安心感」を活かした、ヒグマならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "甘い言葉は少なくても、約束と暮らしを誠実に支え続ける深い愛情で相手を包む。ヒグマらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "品質管理・財務・インフラ・専門職など正確さと信頼が命となる領域で圧倒的評価。自分らしいリズムと「揺るがぬ誠実」が活きる舞台で大きく花開きます。",
    "secretCharm": "真面目で硬派に見えるのに、お気に入りの甘味や趣味の話になるとふっと緩む表情。",
    "vector": {
      "O": 26,
      "C": 88,
      "E": 28,
      "A": 42,
      "N": 22
    },
    "artPromptSubject": "steadfast warm-eyed Brown Bear framed by botanical oak leaves, golden acorns, and pine cones"
  },
  {
    "id": "hedgehog",
    "plateNumber": "Plate No. 05",
    "realm": "forest",
    "name": "ハリネズミ",
    "englishName": "Woodland Hedgehog",
    "latinName": "Erinaceus Mitis",
    "epithet": "木漏れ日の世話役",
    "catchphrase": "誰かの好みや小さな疲れをそっと覚え、日々のささやかな思いやりで暮らしを包む守り手。野苺と四つ葉のクローバーの気配を纏う「木漏れ日の世話役」",
    "botanicalPair": "野苺と四つ葉のクローバー",
    "habitat": "落ち葉ふかふかの木漏れ日林",
    "accentColor": "#8C6D46",
    "softTint": "#F5EFE4",
    "imagePath": "./assets/animals/hedgehog.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "細やかな気配り",
      "温かな記憶力",
      "静かな献身"
    ],
    "summary": "誰かの好みや小さな疲れをそっと覚え、日々のささやかな思いやりで暮らしを包む守り手を持つハリネズミ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。落ち葉ふかふかの木漏れ日林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「細やかな気配り」を軸に、誰かの好みや小さな疲れをそっと覚え、日々のささやかな思いやりで暮らしを包む守り手を自然と体現できる魅力",
      "「温かな記憶力」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな献身」を活かした、ハリネズミならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "心の距離が縮まるまで慎重だが、一度信頼すると春の日差しのように一途に寄り添う。ハリネズミらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "医療・教育・サポート・丁寧な手仕事など「ありがとう」が直接届く環境で輝く。自分らしいリズムと「細やかな気配り」が活きる舞台で大きく花開きます。",
    "secretCharm": "普段はおっとり優しいのに、大切な仲間が困ったときだけ見せるまっすぐな勇気。",
    "vector": {
      "O": 36,
      "C": 82,
      "E": 22,
      "A": 86,
      "N": 68
    },
    "artPromptSubject": "endearing Woodland Hedgehog curled beside wild red strawberries, tiny white blossoms, and four-leaf clovers"
  },
  {
    "id": "black-panther",
    "plateNumber": "Plate No. 06",
    "realm": "forest",
    "name": "クロヒョウ",
    "englishName": "Black Panther",
    "latinName": "Panthera Umbra",
    "epithet": "静かなる職人",
    "catchphrase": "多くを語らず、確かな観察と研ぎ澄まされた手際で難題を鮮やかに解決するクラフトマン。ユーカリと銀葉セージの気配を纏う「静かなる職人」",
    "botanicalPair": "ユーカリと銀葉セージ",
    "habitat": "静寂の岩場と常緑樹林",
    "accentColor": "#3D4E4F",
    "softTint": "#E9EEEE",
    "imagePath": "./assets/animals/black-panther.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "冷静な即応力",
      "研ぎ澄まされた技",
      "飾らぬ自由"
    ],
    "summary": "多くを語らず、確かな観察と研ぎ澄まされた手際で難題を鮮やかに解決するクラフトマンを持つクロヒョウ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。静寂の岩場と常緑樹林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「冷静な即応力」を軸に、多くを語らず、確かな観察と研ぎ澄まされた手際で難題を鮮やかに解決するクラフトマンを自然と体現できる魅力",
      "「研ぎ澄まされた技」によって、周囲に独自の価値や安心感をもたらす力",
      "「飾らぬ自由」を活かした、クロヒョウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "ベタベタした依存より互いの自由を尊重し、さりげない行動で深い愛を示す。クロヒョウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "エンジニアリング・クラフト・写真・建築など美しい機能美を生む領域で無類の強さ。自分らしいリズムと「冷静な即応力」が活きる舞台で大きく花開きます。",
    "secretCharm": "クールに見えて、自分の「お気に入り」に対してだけはとことんこだわる純粋な心。",
    "vector": {
      "O": 42,
      "C": 34,
      "E": 18,
      "A": 24,
      "N": 18
    },
    "artPromptSubject": "sleek composed Black Panther with emerald-gold eyes poised amidst silvery-green eucalyptus and sage"
  },
  {
    "id": "red-panda",
    "plateNumber": "Plate No. 07",
    "realm": "forest",
    "name": "レッサーパンダ",
    "englishName": "Red Panda",
    "latinName": "Ailurus Aesthetica",
    "epithet": "彩りの芸術家",
    "catchphrase": "光や色、質感といった「今この瞬間の美しさ」に敏感で、さりげなく洗練された世界観を紡ぐ感性家。秋紅葉と若竹の気配を纏う「彩りの芸術家」",
    "botanicalPair": "秋紅葉と若竹",
    "habitat": "木漏れ日ゆれる竹と楓の森",
    "accentColor": "#B6533E",
    "softTint": "#F8ECE8",
    "imagePath": "./assets/animals/red-panda.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "鋭い美意識",
      "やわらかな芯",
      "今を味わう感性"
    ],
    "summary": "光や色、質感といった「今この瞬間の美しさ」に敏感で、さりげなく洗練された世界観を紡ぐ感性家を持つレッサーパンダ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。木漏れ日ゆれる竹と楓の森に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「鋭い美意識」を軸に、光や色、質感といった「今この瞬間の美しさ」に敏感で、さりげなく洗練された世界観を紡ぐ感性家を自然と体現できる魅力",
      "「やわらかな芯」によって、周囲に独自の価値や安心感をもたらす力",
      "「今を味わう感性」を活かした、レッサーパンダならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "飾らずに美味しいものや季節の景色を分かち合う穏やかな時間を愛する。レッサーパンダらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "デザイン・料理・フラワー・映像など五感の美意識と手触りを活かせる分野。自分らしいリズムと「鋭い美意識」が活きる舞台で大きく花開きます。",
    "secretCharm": "おっとり癒やし系に見えて、心から「好き」と感じたものへ見せる情熱的な行動力。",
    "vector": {
      "O": 76,
      "C": 36,
      "E": 28,
      "A": 78,
      "N": 62
    },
    "artPromptSubject": "charming Red Panda with rust-red coat framed by crimson Japanese maple leaves and tender bamboo shoots"
  },
  {
    "id": "flying-squirrel",
    "plateNumber": "Plate No. 08",
    "realm": "forest",
    "name": "エゾモモンガ",
    "englishName": "Dwarf Flying Squirrel",
    "latinName": "Pteromys Velo",
    "epithet": "梢を渡る夜風の夢",
    "catchphrase": "枝から枝へふわりと跳び移るように、柔らかな発想と愛嬌で人の心をほぐす軽やかな夢想家。白樺の葉とスズランの気配を纏う「梢を渡る夜風の夢」",
    "botanicalPair": "白樺の葉とスズラン",
    "habitat": "星降る白樺の梢",
    "accentColor": "#6A7B6E",
    "softTint": "#EDF2EE",
    "imagePath": "./assets/animals/flying-squirrel.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "軽やかな閃き",
      "繊細な愛嬌",
      "夜更けの集中"
    ],
    "summary": "枝から枝へふわりと跳び移るように、柔らかな発想と愛嬌で人の心をほぐす軽やかな夢想家を持つエゾモモンガ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。星降る白樺の梢に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「軽やかな閃き」を軸に、枝から枝へふわりと跳び移るように、柔らかな発想と愛嬌で人の心をほぐす軽やかな夢想家を自然と体現できる魅力",
      "「繊細な愛嬌」によって、周囲に独自の価値や安心感をもたらす力",
      "「夜更けの集中」を活かした、エゾモモンガならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "少し寂しがり屋で甘え上手。安心できる相手にはとことん心を開いて無邪気に笑う。エゾモモンガらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "イラスト・SNS企画・小物づくりなど可愛らしさと軽快なひらめきが活きる場。自分らしいリズムと「軽やかな閃き」が活きる舞台で大きく花開きます。",
    "secretCharm": "普段は控えめなのに、夜になると急に創作意欲や面白い発想が羽ばたき出すところ。",
    "vector": {
      "O": 82,
      "C": 26,
      "E": 48,
      "A": 82,
      "N": 76
    },
    "artPromptSubject": "adorable tiny Japanese Flying Squirrel gliding gently amidst silver birch leaves and lily-of-the-valley blooms"
  },
  {
    "id": "japanese-squirrel",
    "plateNumber": "Plate No. 09",
    "realm": "forest",
    "name": "ニホンリス",
    "englishName": "Japanese Squirrel",
    "latinName": "Sciurus Granum",
    "epithet": "木の実集めの工夫家",
    "catchphrase": "小さな楽しみや役立つ知恵をコツコツ集め、いざというときに周囲を助ける頼もしい工夫家。くるみの葉と小さな木の実の気配を纏う「木の実集めの工夫家」",
    "botanicalPair": "くるみの葉と小さな木の実",
    "habitat": "陽だまりの広葉樹林",
    "accentColor": "#A3663E",
    "softTint": "#F6ECE4",
    "imagePath": "./assets/animals/japanese-squirrel.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "こまめな備え",
      "陽気な機転",
      "愛らしい探究"
    ],
    "summary": "小さな楽しみや役立つ知恵をコツコツ集め、いざというときに周囲を助ける頼もしい工夫家を持つニホンリス。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。陽だまりの広葉樹林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「こまめな備え」を軸に、小さな楽しみや役立つ知恵をコツコツ集め、いざというときに周囲を助ける頼もしい工夫家を自然と体現できる魅力",
      "「陽気な機転」によって、周囲に独自の価値や安心感をもたらす力",
      "「愛らしい探究」を活かした、ニホンリスならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "まめな連絡やちょっとした差し入れで、相手の毎日を明るく彩る可愛らしいパートナー。ニホンリスらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "進行管理・ショップ運営・編集など細かな段取りと明るさが同時に活きる仕事。自分らしいリズムと「こまめな備え」が活きる舞台で大きく花開きます。",
    "secretCharm": "一生懸命すぎてほっぺを膨らませるように集中しているときの愛おしい姿。",
    "vector": {
      "O": 52,
      "C": 80,
      "E": 68,
      "A": 74,
      "N": 62
    },
    "artPromptSubject": "lively Japanese Squirrel holding an acorn framed by walnut leaves and autumn forest nuts"
  },
  {
    "id": "raccoon",
    "plateNumber": "Plate No. 10",
    "realm": "forest",
    "name": "アライグマ",
    "englishName": "Raccoon",
    "latinName": "Procyon Dexter",
    "epithet": "器用な森の細工師",
    "catchphrase": "気になるものはまず手で触れて確かめる実験精神の持ち主。どんな道具もすぐ使いこなす器用さ。野ぶどうとミントの気配を纏う「器用な森の細工師」",
    "botanicalPair": "野ぶどうとミント",
    "habitat": "せせらぎ近くの雑木林",
    "accentColor": "#5D656B",
    "softTint": "#ECEFF1",
    "imagePath": "./assets/animals/raccoon.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "手先の器用さ",
      "旺盛な好奇心",
      "臨機応変"
    ],
    "summary": "気になるものはまず手で触れて確かめる実験精神の持ち主。どんな道具もすぐ使いこなす器用さを持つアライグマ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。せせらぎ近くの雑木林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「手先の器用さ」を軸に、気になるものはまず手で触れて確かめる実験精神の持ち主。どんな道具もすぐ使いこなす器用さを自然と体現できる魅力",
      "「旺盛な好奇心」によって、周囲に独自の価値や安心感をもたらす力",
      "「臨機応変」を活かした、アライグマならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "一緒に料理やDIY、未知の街歩きなど「手を動かして楽しむデート」で距離が縮まる。アライグマらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "プロトタイピング・現場改善・イベント設営など機転と工夫で形にする役割。自分らしいリズムと「手先の器用さ」が活きる舞台で大きく花開きます。",
    "secretCharm": "いたずらっぽい瞳の奥にある、自分のこだわりのものを丁寧に磨き上げる律儀さ。",
    "vector": {
      "O": 74,
      "C": 48,
      "E": 66,
      "A": 44,
      "N": 34
    },
    "artPromptSubject": "clever Raccoon with bright mask markings washing berries framed by wild grape vines and fresh mint"
  },
  {
    "id": "badger",
    "plateNumber": "Plate No. 11",
    "realm": "forest",
    "name": "アナグマ",
    "englishName": "Eurasian Badger",
    "latinName": "Meles Custos",
    "epithet": "地下書庫の堅実家",
    "catchphrase": "流行や雑音に流されず、自分の居場所と大切な暮らしを丁寧に整え続ける地に足のついた職人。タイムと苔むす小枝の気配を纏う「地下書庫の堅実家」",
    "botanicalPair": "タイムと苔むす小枝",
    "habitat": "静かな森の丘の巣穴",
    "accentColor": "#5A544C",
    "softTint": "#F0EEEA",
    "imagePath": "./assets/animals/badger.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "ぶれない芯",
      "暮らしの達人",
      "寡黙な誠実"
    ],
    "summary": "流行や雑音に流されず、自分の居場所と大切な暮らしを丁寧に整え続ける地に足のついた職人を持つアナグマ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。静かな森の丘の巣穴に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「ぶれない芯」を軸に、流行や雑音に流されず、自分の居場所と大切な暮らしを丁寧に整え続ける地に足のついた職人を自然と体現できる魅力",
      "「暮らしの達人」によって、周囲に独自の価値や安心感をもたらす力",
      "「寡黙な誠実」を活かした、アナグマならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "派手な演出は苦手でも、記念日や生活の安心を何年先も変わらず守り続ける。アナグマらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "経理・アーカイブ管理・伝統工芸・バックエンド設計など堅牢さが価値になる領域。自分らしいリズムと「ぶれない芯」が活きる舞台で大きく花開きます。",
    "secretCharm": "実は居心地の良い部屋づくりや美味しいお茶に並々ならぬこだわりを持つ一面。",
    "vector": {
      "O": 32,
      "C": 86,
      "E": 16,
      "A": 62,
      "N": 34
    },
    "artPromptSubject": "dignified striped Badger beside wild thyme sprigs, mossy roots, and forest chamomile"
  },
  {
    "id": "eurasian-lynx",
    "plateNumber": "Plate No. 12",
    "realm": "forest",
    "name": "オオヤマネコ",
    "englishName": "Eurasian Lynx",
    "latinName": "Lynx Silvestris",
    "epithet": "深林の孤高なる眼差し",
    "catchphrase": "群れに迎合せず、研ぎ澄まされた耳と静かな誇りで本質だけを見極める気高い独立者。黒松と山リンドウの気配を纏う「深林の孤高なる眼差し」",
    "botanicalPair": "黒松と山リンドウ",
    "habitat": "霧深い原生林の岩陰",
    "accentColor": "#5F6E6A",
    "softTint": "#ECF0EE",
    "imagePath": "./assets/animals/eurasian-lynx.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "鋭い直観眼",
      "気高い自立",
      "静かな美学"
    ],
    "summary": "群れに迎合せず、研ぎ澄まされた耳と静かな誇りで本質だけを見極める気高い独立者を持つオオヤマネコ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。霧深い原生林の岩陰に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「鋭い直観眼」を軸に、群れに迎合せず、研ぎ澄まされた耳と静かな誇りで本質だけを見極める気高い独立者を自然と体現できる魅力",
      "「気高い自立」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな美学」を活かした、オオヤマネコならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "距離感を尊重し合える成熟した関係を好み、心を許した相手にだけ深い誠実さを見せる。オオヤマネコらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "専門コンサル・批評・独立クリエイターなど独自の眼識が評価されるポジション。自分らしいリズムと「鋭い直観眼」が活きる舞台で大きく花開きます。",
    "secretCharm": "凛として近寄りがたく見えるのに、ふと柔らかい毛並みのように穏やかな笑顔を見せる瞬間。",
    "vector": {
      "O": 72,
      "C": 62,
      "E": 16,
      "A": 26,
      "N": 48
    },
    "artPromptSubject": "regal Eurasian Lynx with tufted ears framed by dark mountain pine and deep blue gentian blossoms"
  },
  {
    "id": "marten",
    "plateNumber": "Plate No. 13",
    "realm": "forest",
    "name": "テン",
    "englishName": "Japanese Marten",
    "latinName": "Martes Aurea",
    "epithet": "黄金毛並みの早足",
    "catchphrase": "迷う前にしなやかに身を翻し、軽快なフットワークでチャンスの枝へ飛び移る俊敏な感性家。ヤマブキと若葉の蔦の気配を纏う「黄金毛並みの早足」",
    "botanicalPair": "ヤマブキと若葉の蔦",
    "habitat": "朝露光る渓谷の森",
    "accentColor": "#B58438",
    "softTint": "#F8F1E1",
    "imagePath": "./assets/animals/marten.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "素早い機転",
      "洗練された勘",
      "自由な跳躍"
    ],
    "summary": "迷う前にしなやかに身を翻し、軽快なフットワークでチャンスの枝へ飛び移る俊敏な感性家を持つテン。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。朝露光る渓谷の森に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「素早い機転」を軸に、迷う前にしなやかに身を翻し、軽快なフットワークでチャンスの枝へ飛び移る俊敏な感性家を自然と体現できる魅力",
      "「洗練された勘」によって、周囲に独自の価値や安心感をもたらす力",
      "「自由な跳躍」を活かした、テンならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "テンポの良い会話とサプライズを楽しみ、お互いを縛らない軽やかな恋を好む。テンらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "バイヤー・トレンドリサーチ・スタートアップ初期など変化の速い現場で無双。自分らしいリズムと「素早い機転」が活きる舞台で大きく花開きます。",
    "secretCharm": "自由気ままに見えて、好きな人のピンチには風のように駆けつける粋な義理堅さ。",
    "vector": {
      "O": 66,
      "C": 32,
      "E": 56,
      "A": 36,
      "N": 28
    },
    "artPromptSubject": "agile golden-coated Japanese Marten peering gracefully amidst yellow kerria flowers and fresh forest vines"
  },
  {
    "id": "wild-boar",
    "plateNumber": "Plate No. 14",
    "realm": "forest",
    "name": "イノシシ",
    "englishName": "Wild Boar",
    "latinName": "Sus Fortis",
    "epithet": "一直線の突破者",
    "catchphrase": "「これだ！」と決めた目標に向かって迷わず道を切り拓く、熱量と突破力の塊のような存在。山椒とクヌギの葉の気配を纏う「一直線の突破者」",
    "botanicalPair": "山椒とクヌギの葉",
    "habitat": "力強い里山の尾根",
    "accentColor": "#7A4E3B",
    "softTint": "#F4EBE6",
    "imagePath": "./assets/animals/wild-boar.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "迷わぬ推進力",
      "熱い義理人情",
      "タフな胆力"
    ],
    "summary": "「これだ！」と決めた目標に向かって迷わず道を切り拓く、熱量と突破力の塊のような存在を持つイノシシ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。力強い里山の尾根に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「迷わぬ推進力」を軸に、「これだ！」と決めた目標に向かって迷わず道を切り拓く、熱量と突破力の塊のような存在を自然と体現できる魅力",
      "「熱い義理人情」によって、周囲に独自の価値や安心感をもたらす力",
      "「タフな胆力」を活かした、イノシシならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "裏表のない真っ直ぐな愛情表現が魅力。大切な人を守るためならどんな壁にも立ち向かう。イノシシらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "新規開拓・現場リーダー・スポーツ・起業など泥臭い突破力が結果を呼ぶ舞台。自分らしいリズムと「迷わぬ推進力」が活きる舞台で大きく花開きます。",
    "secretCharm": "豪快に見えて、実は家族や後輩の面倒見が驚くほど細やかで涙もろいところ。",
    "vector": {
      "O": 34,
      "C": 72,
      "E": 74,
      "A": 38,
      "N": 20
    },
    "artPromptSubject": "spirited dignified Wild Boar framed by Japanese pepper leaves, oak twigs, and wild woodland blossoms"
  },
  {
    "id": "serow",
    "plateNumber": "Plate No. 15",
    "realm": "forest",
    "name": "ニホンカモシカ",
    "englishName": "Japanese Serow",
    "latinName": "Capricornis Quietus",
    "epithet": "霧峰の静かな哲人",
    "catchphrase": "どんなに周囲が騒がしくても急がず焦らず、深い森の哲人のように静かに物事を見定める存在。シャクナゲと岩苔の気配を纏う「霧峰の静かな哲人」",
    "botanicalPair": "シャクナゲと岩苔",
    "habitat": "雲湧く深山の尾根",
    "accentColor": "#636E64",
    "softTint": "#EDF0ED",
    "imagePath": "./assets/animals/serow.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "動じない静観",
      "深い思慮",
      "穏やかな孤高"
    ],
    "summary": "どんなに周囲が騒がしくても急がず焦らず、深い森の哲人のように静かに物事を見定める存在を持つニホンカモシカ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。雲湧く深山の尾根に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「動じない静観」を軸に、どんなに周囲が騒がしくても急がず焦らず、深い森の哲人のように静かに物事を見定める存在を自然と体現できる魅力",
      "「深い思慮」によって、周囲に独自の価値や安心感をもたらす力",
      "「穏やかな孤高」を活かした、ニホンカモシカならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "一緒に黙っていても心地よい、静かで深い信頼と安らぎに満ちたパートナーシップ。ニホンカモシカらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "研究・法律・長期的戦略・自然や文化の保全など腰を据えて本質を扱う仕事。自分らしいリズムと「動じない静観」が活きる舞台で大きく花開きます。",
    "secretCharm": "じっと考え込んでいるように見えて、ときどき核心を突くひと言で周囲をハッとさせるところ。",
    "vector": {
      "O": 62,
      "C": 78,
      "E": 14,
      "A": 58,
      "N": 22
    },
    "artPromptSubject": "serene woolly Japanese Serow standing calmly amidst alpine rhododendron blossoms and soft stone moss"
  },
  {
    "id": "sloth",
    "plateNumber": "Plate No. 16",
    "realm": "forest",
    "name": "ナマケモノ",
    "englishName": "Three-Toed Sloth",
    "latinName": "Bradypus Pax",
    "epithet": "ゆらめく大樹の癒やし手",
    "catchphrase": "せかせかした世界に「少し休んでも大丈夫だよ」と教えてくれる、穏やかで揺るぎない平和の象徴。モンステラと木漏れ日の蘭の気配を纏う「ゆらめく大樹の癒やし手」",
    "botanicalPair": "モンステラと木漏れ日の蘭",
    "habitat": "穏やかな熱帯の樹冠",
    "accentColor": "#6E7F62",
    "softTint": "#EEF2EB",
    "imagePath": "./assets/animals/sloth.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "究極のマイペース",
      "争わぬ平和",
      "心をほどく力"
    ],
    "summary": "せかせかした世界に「少し休んでも大丈夫だよ」と教えてくれる、穏やかで揺るぎない平和の象徴を持つナマケモノ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。穏やかな熱帯の樹冠に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「究極のマイペース」を軸に、せかせかした世界に「少し休んでも大丈夫だよ」と教えてくれる、穏やかで揺るぎない平和の象徴を自然と体現できる魅力",
      "「争わぬ平和」によって、周囲に独自の価値や安心感をもたらす力",
      "「心をほどく力」を活かした、ナマケモノならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "相手を急かしたり責めたりせず、ありのままを受け入れて深い安らぎを届ける。ナマケモノらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "ヒーリング・ゆったりとした創作・顧客相談など急かさず寄り添う価値が活きる場。自分らしいリズムと「究極のマイペース」が活きる舞台で大きく花開きます。",
    "secretCharm": "のんびりしているのに、本当に大切な瞬間だけは意外と驚くほど的確な判断を下すところ。",
    "vector": {
      "O": 54,
      "C": 18,
      "E": 20,
      "A": 88,
      "N": 16
    },
    "artPromptSubject": "gentle smiling Three-Toed Sloth resting peacefully on a branch with delicate orchids and lush canopy leaves"
  },
  {
    "id": "okapi",
    "plateNumber": "Plate No. 17",
    "realm": "forest",
    "name": "オカピ",
    "englishName": "Okapi",
    "latinName": "Okapia Arcana",
    "epithet": "森の奥の秘めた美意識",
    "catchphrase": "人混みを離れて自分だけの美しい世界を丁寧に育む、控えめで品格あふれる希少な感性の持ち主。シダの新芽と白い蘭の気配を纏う「森の奥の秘めた美意識」",
    "botanicalPair": "シダの新芽と白い蘭",
    "habitat": "光差し込む秘境の密林",
    "accentColor": "#6B4A4A",
    "softTint": "#F3EBEB",
    "imagePath": "./assets/animals/okapi.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "希少な個性",
      "繊細な礼節",
      "静かな気品"
    ],
    "summary": "人混みを離れて自分だけの美しい世界を丁寧に育む、控えめで品格あふれる希少な感性の持ち主を持つオカピ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。光差し込む秘境の密林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「希少な個性」を軸に、人混みを離れて自分だけの美しい世界を丁寧に育む、控えめで品格あふれる希少な感性の持ち主を自然と体現できる魅力",
      "「繊細な礼節」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな気品」を活かした、オカピならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "丁寧な言葉遣いや静かな気遣いを大切にし、時間をかけて唯一無二の信頼を築く。オカピらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "キュレーション・書籍編集・工芸・ブランディングなど独自の品格が光る分野。自分らしいリズムと「希少な個性」が活きる舞台で大きく花開きます。",
    "secretCharm": "最初はとても慎ましいのに、打ち解けると驚くほど豊かな知識と詩的な感性を語ってくれる。",
    "vector": {
      "O": 85,
      "C": 69,
      "E": 12,
      "A": 70,
      "N": 54
    },
    "artPromptSubject": "graceful Okapi with velvety chestnut coat and striped legs framed by forest ferns and rare white orchids"
  },
  {
    "id": "snow-rabbit",
    "plateNumber": "Plate No. 18",
    "realm": "meadow",
    "name": "ユキウサギ",
    "englishName": "Snow Rabbit",
    "latinName": "Lepus Somnia",
    "epithet": "花園の夢想家",
    "catchphrase": "心の奥に小さな物語の庭園を持ち、優しさと美意識で日常のささやかな奇跡を拾い集める詩人。薄桜とカモミールの気配を纏う「花園の夢想家」",
    "botanicalPair": "薄桜とカモミール",
    "habitat": "春霞の野原と花咲く小径",
    "accentColor": "#B56B7A",
    "softTint": "#F8ECEF",
    "imagePath": "./assets/animals/snow-rabbit.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "豊かな想像力",
      "純粋な誠実",
      "繊細な美意識"
    ],
    "summary": "心の奥に小さな物語の庭園を持ち、優しさと美意識で日常のささやかな奇跡を拾い集める詩人を持つユキウサギ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。春霞の野原と花咲く小径に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「豊かな想像力」を軸に、心の奥に小さな物語の庭園を持ち、優しさと美意識で日常のささやかな奇跡を拾い集める詩人を自然と体現できる魅力",
      "「純粋な誠実」によって、周囲に独自の価値や安心感をもたらす力",
      "「繊細な美意識」を活かした、ユキウサギならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "ロマンチックで一途。派手な演出より、心が通う静かな会話や言葉のぬくもりを宝物にする。ユキウサギらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "イラスト・文章・音楽・UXデザインなど自分の価値観と共鳴する創作や表現の場。自分らしいリズムと「豊かな想像力」が活きる舞台で大きく花開きます。",
    "secretCharm": "おっとりしているのに、心を許した相手の前で繰り出すユニークな空想話と無邪気な笑顔。",
    "vector": {
      "O": 87,
      "C": 33,
      "E": 23,
      "A": 89,
      "N": 81
    },
    "artPromptSubject": "dreamy creamy-white Snow Rabbit surrounded by pale sakura cherry blossoms and tiny chamomile flowers"
  },
  {
    "id": "golden-retriever",
    "plateNumber": "Plate No. 19",
    "realm": "meadow",
    "name": "ゴールデンレトリバー",
    "englishName": "Golden Retriever",
    "latinName": "Canis Solaris",
    "epithet": "陽だまりの案内人",
    "catchphrase": "出会う人の輝きを誰より早く見つけ、温かな言葉と笑顔でみんなの輪を結ぶ太陽の伴走者。向日葵とミモザの気配を纏う「陽だまりの案内人」",
    "botanicalPair": "向日葵とミモザ",
    "habitat": "光あふれる森の広場",
    "accentColor": "#C28B37",
    "softTint": "#FAF2E1",
    "imagePath": "./assets/animals/golden-retriever.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "太陽の包容力",
      "引き出す力",
      "誠実な情熱"
    ],
    "summary": "出会う人の輝きを誰より早く見つけ、温かな言葉と笑顔でみんなの輪を結ぶ太陽の伴走者を持つゴールデンレトリバー。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。光あふれる森の広場に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「太陽の包容力」を軸に、出会う人の輝きを誰より早く見つけ、温かな言葉と笑顔でみんなの輪を結ぶ太陽の伴走者を自然と体現できる魅力",
      "「引き出す力」によって、周囲に独自の価値や安心感をもたらす力",
      "「誠実な情熱」を活かした、ゴールデンレトリバーならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "惜しみない愛情を注ぎ、パートナーの一番の味方として二人で成長し合う関係を育む。ゴールデンレトリバーらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "教育・チームマネジメント・コミュニティ運営など人の挑戦を輝かせる舞台。自分らしいリズムと「太陽の包容力」が活きる舞台で大きく花開きます。",
    "secretCharm": "みんなを元気づけた帰り道、ふと一人で星空を見上げて感傷に浸るロマンチックな一面。",
    "vector": {
      "O": 68,
      "C": 83,
      "E": 82,
      "A": 92,
      "N": 28
    },
    "artPromptSubject": "warm-hearted Golden Retriever framed by cheerful sunflowers and fluffy yellow mimosa sprigs"
  },
  {
    "id": "lion",
    "plateNumber": "Plate No. 20",
    "realm": "meadow",
    "name": "ライオン",
    "englishName": "Savanna Lion",
    "latinName": "Panthera Dux",
    "epithet": "草原の統率者",
    "catchphrase": "明快な判断と揺るがぬ誇りで、仲間を確かな勝利と安心へ導く頼れる主役。マリーゴールドと黄金の麦穂の気配を纏う「草原の統率者」",
    "botanicalPair": "マリーゴールドと黄金の麦穂",
    "habitat": "陽光そそぐ黄金の草原",
    "accentColor": "#B06A2B",
    "softTint": "#F8EDE2",
    "imagePath": "./assets/animals/lion.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "明快なリーダーシップ",
      "実直な実行力",
      "仲間への誇り"
    ],
    "summary": "明快な判断と揺るがぬ誇りで、仲間を確かな勝利と安心へ導く頼れる主役を持つライオン。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。陽光そそぐ黄金の草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「明快なリーダーシップ」を軸に、明快な判断と揺るがぬ誇りで、仲間を確かな勝利と安心へ導く頼れる主役を自然と体現できる魅力",
      "「実直な実行力」によって、周囲に独自の価値や安心感をもたらす力",
      "「仲間への誇り」を活かした、ライオンならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "裏表のない真っ直ぐな愛情。大切な人を守り、将来の基盤をしっかり築こうとする。ライオンらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "マネジメント・プロジェクト統括・組織運営など確かな基準と実行力が活きる場。自分らしいリズムと「明快なリーダーシップ」が活きる舞台で大きく花開きます。",
    "secretCharm": "頼られると断れない親分肌で、褒め言葉やサプライズに素直に照れる純朴さ。",
    "vector": {
      "O": 46,
      "C": 88,
      "E": 86,
      "A": 32,
      "N": 16
    },
    "artPromptSubject": "dignified noble Lion with golden-ochre mane framed by marigolds and golden wheat stalks"
  },
  {
    "id": "cheetah",
    "plateNumber": "Plate No. 21",
    "realm": "meadow",
    "name": "チーター",
    "englishName": "Cheetah",
    "latinName": "Acinonyx Ventus",
    "epithet": "疾風の挑戦者",
    "catchphrase": "迷う前に風を切り、鮮やかな機転と度胸でチャンスの瞬間を掴み取るアクションスター。ひなげしと柑橘の葉の気配を纏う「疾風の挑戦者」",
    "botanicalPair": "ひなげしと柑橘の葉",
    "habitat": "風吹き抜ける広大な草原",
    "accentColor": "#C46B33",
    "softTint": "#FAF0E6",
    "imagePath": "./assets/animals/cheetah.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "電光石火の行動",
      "鋭い現実眼",
      "場を動かす度胸"
    ],
    "summary": "迷う前に風を切り、鮮やかな機転と度胸でチャンスの瞬間を掴み取るアクションスターを持つチーター。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。風吹き抜ける広大な草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「電光石火の行動」を軸に、迷う前に風を切り、鮮やかな機転と度胸でチャンスの瞬間を掴み取るアクションスターを自然と体現できる魅力",
      "「鋭い現実眼」によって、周囲に独自の価値や安心感をもたらす力",
      "「場を動かす度胸」を活かした、チーターならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "駆け引きが少なくストレートで情熱的。旅や新しい体験を思いきり楽しむ恋を好む。チーターらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "営業・事業開発・スポーツ・現場ディレクションなどスピードが成果に直結する舞台。自分らしいリズムと「電光石火の行動」が活きる舞台で大きく花開きます。",
    "secretCharm": "タフで陽気に見えて、実は仲間思いで涙もろく感謝を素直に伝えられるところ。",
    "vector": {
      "O": 54,
      "C": 28,
      "E": 86,
      "A": 30,
      "N": 22
    },
    "artPromptSubject": "agile spirited Cheetah with spotted tawny coat framed by terracotta wild poppies and glossy citrus leaves"
  },
  {
    "id": "giraffe",
    "plateNumber": "Plate No. 22",
    "realm": "meadow",
    "name": "キリン",
    "englishName": "Giraffe",
    "latinName": "Giraffa Horizon",
    "epithet": "地平線の見晴らし役",
    "catchphrase": "目先の小競り合いに巻き込まれず、一段高い視座から物事の全体像を穏やかに見渡せる賢者。アカシアの黄色い花と草原の穂の気配を纏う「地平線の見晴らし役」",
    "botanicalPair": "アカシアの黄色い花と草原の穂",
    "habitat": "夕陽見渡す広大なサバンナ",
    "accentColor": "#B88442",
    "softTint": "#F8F1E4",
    "imagePath": "./assets/animals/giraffe.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "高い俯瞰力",
      "穏やかな気品",
      "争わぬ寛容"
    ],
    "summary": "目先の小競り合いに巻き込まれず、一段高い視座から物事の全体像を穏やかに見渡せる賢者を持つキリン。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。夕陽見渡す広大なサバンナに息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「高い俯瞰力」を軸に、目先の小競り合いに巻き込まれず、一段高い視座から物事の全体像を穏やかに見渡せる賢者を自然と体現できる魅力",
      "「穏やかな気品」によって、周囲に独自の価値や安心感をもたらす力",
      "「争わぬ寛容」を活かした、キリンならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "小さなことで感情的にならず、相手の歩幅を尊重してゆったり見守る大人な愛。キリンらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "中長期企画・アーキテクチャ・調整役など全体を俯瞰して調和させるポジション。自分らしいリズムと「高い俯瞰力」が活きる舞台で大きく花開きます。",
    "secretCharm": "いつも落ち着いているのに、大好きな景色や美味しいものに出会うと目を細めて喜ぶ可愛さ。",
    "vector": {
      "O": 73,
      "C": 73,
      "E": 43,
      "A": 81,
      "N": 23
    },
    "artPromptSubject": "graceful Giraffe in serene portrait framed by golden acacia blossoms and tall savanna grasses"
  },
  {
    "id": "african-elephant",
    "plateNumber": "Plate No. 23",
    "realm": "meadow",
    "name": "アフリカゾウ",
    "englishName": "African Elephant",
    "latinName": "Loxodonta Memoria",
    "epithet": "大地の記憶を守る長老",
    "catchphrase": "一度結んだ絆や受けた恩を決して忘れず、大きな包容力で群れ全体を守り支える大地の柱。バオバブの花と野草の気配を纏う「大地の記憶を守る長老」",
    "botanicalPair": "バオバブの花と野草",
    "habitat": "赤い大地と風の草原",
    "accentColor": "#766E66",
    "softTint": "#F1EFEA",
    "imagePath": "./assets/animals/african-elephant.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "深い記憶と慈愛",
      "揺るがぬ包容力",
      "家族思いの誇り"
    ],
    "summary": "一度結んだ絆や受けた恩を決して忘れず、大きな包容力で群れ全体を守り支える大地の柱を持つアフリカゾウ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。赤い大地と風の草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「深い記憶と慈愛」を軸に、一度結んだ絆や受けた恩を決して忘れず、大きな包容力で群れ全体を守り支える大地の柱を自然と体現できる魅力",
      "「揺るがぬ包容力」によって、周囲に独自の価値や安心感をもたらす力",
      "「家族思いの誇り」を活かした、アフリカゾウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "家族や仲間ぐるみの温かな絆を大切にし、どんな逆風からも大切な人を守り抜く。アフリカゾウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "組織の要・福祉・地域づくり・長期プロジェクトの守護役として絶大な信頼を得る。自分らしいリズムと「深い記憶と慈愛」が活きる舞台で大きく花開きます。",
    "secretCharm": "堂々とした佇まいの中に宿る、小さな花や子どもをそっと気遣う繊細な優しさ。",
    "vector": {
      "O": 52,
      "C": 80,
      "E": 52,
      "A": 92,
      "N": 18
    },
    "artPromptSubject": "wise gentle African Elephant framed by cream baobab blossoms and warm savanna botanicals"
  },
  {
    "id": "zebra",
    "plateNumber": "Plate No. 24",
    "realm": "meadow",
    "name": "シマウマ",
    "englishName": "Plains Zebra",
    "latinName": "Equus Rhythmus",
    "epithet": "白黒のモダンな自由人",
    "catchphrase": "仲間と足並みを揃えながらも「私だけの模様」を絶対に失わない、スタイリッシュなバランス感覚の持ち主。白いコスモスと銀色の穂の気配を纏う「白黒のモダンな自由人」",
    "botanicalPair": "白いコスモスと銀色の穂",
    "habitat": "風波立つ草原の道",
    "accentColor": "#44484B",
    "softTint": "#ECEEEF",
    "imagePath": "./assets/animals/zebra.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "個性と協調の両立",
      "明快なセンス",
      "軽快な連帯"
    ],
    "summary": "仲間と足並みを揃えながらも「私だけの模様」を絶対に失わない、スタイリッシュなバランス感覚の持ち主を持つシマウマ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。風波立つ草原の道に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「個性と協調の両立」を軸に、仲間と足並みを揃えながらも「私だけの模様」を絶対に失わない、スタイリッシュなバランス感覚の持ち主を自然と体現できる魅力",
      "「明快なセンス」によって、周囲に独自の価値や安心感をもたらす力",
      "「軽快な連帯」を活かした、シマウマならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "対等で風通しの良い関係が好き。お互いの個性や交友関係を尊重し合える相手と長続き。シマウマらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "広報・ブランドデザイン・ファッション・チーム企画など個性と調和が交差する場。自分らしいリズムと「個性と協調の両立」が活きる舞台で大きく花開きます。",
    "secretCharm": "はっきりした白黒思考に見えて、実は仲間のピンチには一番に寄り添う温かさ。",
    "vector": {
      "O": 61,
      "C": 62,
      "E": 73,
      "A": 53,
      "N": 47
    },
    "artPromptSubject": "striking Plains Zebra with fine ink stripes framed by white cosmos blossoms and silver meadow grass"
  },
  {
    "id": "meerkat",
    "plateNumber": "Plate No. 25",
    "realm": "meadow",
    "name": "ミーアキャット",
    "englishName": "Meerkat",
    "latinName": "Suricata Vigila",
    "epithet": "陽だまりの見張り番",
    "catchphrase": "周囲の小さな変化や空気の異変にいち早く気づき、仲間が安心して過ごせるよう見守る名サポーター。砂漠のセージと小さな黄花の気配を纏う「陽だまりの見張り番」",
    "botanicalPair": "砂漠のセージと小さな黄花",
    "habitat": "朝日さす乾いた丘",
    "accentColor": "#A87C4F",
    "softTint": "#F6EFE6",
    "imagePath": "./assets/animals/meerkat.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "鋭い察知力",
      "仲間への献身",
      "機敏な連携"
    ],
    "summary": "周囲の小さな変化や空気の異変にいち早く気づき、仲間が安心して過ごせるよう見守る名サポーターを持つミーアキャット。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。朝日さす乾いた丘に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「鋭い察知力」を軸に、周囲の小さな変化や空気の異変にいち早く気づき、仲間が安心して過ごせるよう見守る名サポーターを自然と体現できる魅力",
      "「仲間への献身」によって、周囲に独自の価値や安心感をもたらす力",
      "「機敏な連携」を活かした、ミーアキャットならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "相手の体調や気分の揺らぎを敏感に察知し、さりげない気配りで安心感を届ける。ミーアキャットらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "プロジェクト管理・リスク対策・カスタマーケアなど目配りとチームワークが光る仕事。自分らしいリズムと「鋭い察知力」が活きる舞台で大きく花開きます。",
    "secretCharm": "しっかり者で気を張っているぶん、安心できる人の隣でふにゃっと寛ぐギャップ。",
    "vector": {
      "O": 38,
      "C": 73,
      "E": 75,
      "A": 79,
      "N": 79
    },
    "artPromptSubject": "alert endearing Meerkat standing upright amidst desert sage sprigs and tiny golden wildflowers"
  },
  {
    "id": "capybara",
    "plateNumber": "Plate No. 26",
    "realm": "meadow",
    "name": "カピバラ",
    "englishName": "Capybara",
    "latinName": "Hydrochoerus Zen",
    "epithet": "温泉の外交官",
    "catchphrase": "どんなに異なるタイプの人とも不思議と穏やかに隣り合える、森じゅうから愛される究極の平和大使。柚子の実と葦の葉の気配を纏う「温泉の外交官」",
    "botanicalPair": "柚子の実と葦の葉",
    "habitat": "湯気ゆらめく水辺の草原",
    "accentColor": "#8F6E4E",
    "softTint": "#F4EFE7",
    "imagePath": "./assets/animals/capybara.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "誰とでも馴染む",
      "泰然たる癒やし",
      "争わぬ寛大さ"
    ],
    "summary": "どんなに異なるタイプの人とも不思議と穏やかに隣り合える、森じゅうから愛される究極の平和大使を持つカピバラ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。湯気ゆらめく水辺の草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「誰とでも馴染む」を軸に、どんなに異なるタイプの人とも不思議と穏やかに隣り合える、森じゅうから愛される究極の平和大使を自然と体現できる魅力",
      "「泰然たる癒やし」によって、周囲に独自の価値や安心感をもたらす力",
      "「争わぬ寛大さ」を活かした、カピバラならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "嫉妬や駆け引きとは無縁。一緒にいるだけで相手の肩の力を抜いてくれる安心の塊。カピバラらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "コミュニティの潤滑油・接客・対話のファシリテーションなど場を和ませる役割。自分らしいリズムと「誰とでも馴染む」が活きる舞台で大きく花開きます。",
    "secretCharm": "何事にも動じない顔で、実は美味しいご飯と温かいお風呂に誰より幸せを感じているところ。",
    "vector": {
      "O": 38,
      "C": 45,
      "E": 52,
      "A": 92,
      "N": 10
    },
    "artPromptSubject": "serene Capybara resting calmly beside golden yuzu citrus fruit, reeds, and meadow clover"
  },
  {
    "id": "alpaca",
    "plateNumber": "Plate No. 27",
    "realm": "meadow",
    "name": "アルパカ",
    "englishName": "Alpaca",
    "latinName": "Vicugna Lana",
    "epithet": "雲の毛並みのマイペース",
    "catchphrase": "ふわふわと優しげな雰囲気を纏いながら、自分の心地よい距離感と美意識をしっかり守る愛らしい個性派。アンデスの小花とラベンダーの気配を纏う「雲の毛並みのマイペース」",
    "botanicalPair": "アンデスの小花とラベンダー",
    "habitat": "風澄む高原の牧草地",
    "accentColor": "#A98967",
    "softTint": "#F6F0E9",
    "imagePath": "./assets/animals/alpaca.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "やわらかな個性",
      "マイペースな芯",
      "穏やかな審美眼"
    ],
    "summary": "ふわふわと優しげな雰囲気を纏いながら、自分の心地よい距離感と美意識をしっかり守る愛らしい個性派を持つアルパカ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。風澄む高原の牧草地に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「やわらかな個性」を軸に、ふわふわと優しげな雰囲気を纏いながら、自分の心地よい距離感と美意識をしっかり守る愛らしい個性派を自然と体現できる魅力",
      "「マイペースな芯」によって、周囲に独自の価値や安心感をもたらす力",
      "「穏やかな審美眼」を活かした、アルパカならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "強引なアプローチは苦手。ゆっくりペースを合わせてくれる優しい相手と穏やかな恋を育む。アルパカらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "雑貨・アパレル・カフェ・イラストなど温かみのある世界観を届ける仕事。自分らしいリズムと「やわらかな個性」が活きる舞台で大きく花開きます。",
    "secretCharm": "いつもにこやかで穏やかなのに、譲れない一線を越えたときだけ見せるきっぱりした態度。",
    "vector": {
      "O": 62,
      "C": 47,
      "E": 38,
      "A": 68,
      "N": 50
    },
    "artPromptSubject": "fluffy cream Alpaca with gentle expressive eyes framed by highland wildflowers and soft lavender"
  },
  {
    "id": "white-horse",
    "plateNumber": "Plate No. 28",
    "realm": "meadow",
    "name": "白馬",
    "englishName": "White Thoroughbred",
    "latinName": "Equus Nobilitas",
    "epithet": "風を纏う高貴な走者",
    "catchphrase": "高い志と美しい所作を大切にし、目標へ向かって真っ直ぐに駆け抜ける気品ある努力家。白百合と月桂樹の葉の気配を纏う「風を纏う高貴な走者」",
    "botanicalPair": "白百合と月桂樹の葉",
    "habitat": "朝霧晴れる緑の丘",
    "accentColor": "#7E786E",
    "softTint": "#F4F2EE",
    "imagePath": "./assets/animals/white-horse.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "気高い向上心",
      "凛とした誠実",
      "美しい躍動"
    ],
    "summary": "高い志と美しい所作を大切にし、目標へ向かって真っ直ぐに駆け抜ける気品ある努力家を持つ白馬。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。朝霧晴れる緑の丘に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「気高い向上心」を軸に、高い志と美しい所作を大切にし、目標へ向かって真っ直ぐに駆け抜ける気品ある努力家を自然と体現できる魅力",
      "「凛とした誠実」によって、周囲に独自の価値や安心感をもたらす力",
      "「美しい躍動」を活かした、白馬ならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "誠実でロマンチック。互いに尊敬し合い、高みを目指せる誇り高い関係に惹かれる。白馬らしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "リーダーシップ・スポーツ・舞台・品質を極める専門職でひときわ輝く。自分らしいリズムと「気高い向上心」が活きる舞台で大きく花開きます。",
    "secretCharm": "完璧に見えようと頑張る裏側で、信頼できる人にだけ見せる健気な努力と優しさ。",
    "vector": {
      "O": 66,
      "C": 87,
      "E": 75,
      "A": 62,
      "N": 42
    },
    "artPromptSubject": "noble White Horse in graceful three-quarter portrait framed by white lilies and sage laurel leaves"
  },
  {
    "id": "koala",
    "plateNumber": "Plate No. 29",
    "realm": "meadow",
    "name": "コアラ",
    "englishName": "Koala",
    "latinName": "Phascolarctos Folium",
    "epithet": "ユーカリの静かな愛好家",
    "catchphrase": "たくさんのものを追いかけるより、本当に好きなひとつをじっくり味わい尽くす穏やかな愛着家。銀葉ユーカリと白い蕾の気配を纏う「ユーカリの静かな愛好家」",
    "botanicalPair": "銀葉ユーカリと白い蕾",
    "habitat": "風そよぐユーカリの林",
    "accentColor": "#6F7B76",
    "softTint": "#EEF1EF",
    "imagePath": "./assets/animals/koala.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "一途なこだわり",
      "穏やかな省エネ",
      "マイペースな愛嬌"
    ],
    "summary": "たくさんのものを追いかけるより、本当に好きなひとつをじっくり味わい尽くす穏やかな愛着家を持つコアラ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。風そよぐユーカリの林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「一途なこだわり」を軸に、たくさんのものを追いかけるより、本当に好きなひとつをじっくり味わい尽くす穏やかな愛着家を自然と体現できる魅力",
      "「穏やかな省エネ」によって、周囲に独自の価値や安心感をもたらす力",
      "「マイペースな愛嬌」を活かした、コアラならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "べったりではないけれど、一度「この人」と決めた相手にはずっと変わらない安心感を注ぐ。コアラらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "専門分野の深掘り・リサーチ・丁寧なモノづくりなど集中と静けさが活きる場。自分らしいリズムと「一途なこだわり」が活きる舞台で大きく花開きます。",
    "secretCharm": "省エネで眠そうに見えるのに、お気に入りの話題になると急に目がきらりと輝くところ。",
    "vector": {
      "O": 44,
      "C": 48,
      "E": 16,
      "A": 76,
      "N": 36
    },
    "artPromptSubject": "gentle Koala hugging a silvery eucalyptus branch with delicate cream blossom buds"
  },
  {
    "id": "kangaroo",
    "plateNumber": "Plate No. 30",
    "realm": "meadow",
    "name": "カンガルー",
    "englishName": "Red Kangaroo",
    "latinName": "Osphranter Saltus",
    "epithet": "大地を跳ねる推進者",
    "catchphrase": "過去の失敗にとどまらず、一歩を大きく踏み出して次の景色へ跳び越えていくパワフルな前進者。ユーカリの赤い花と草原の気配を纏う「大地を跳ねる推進者」",
    "botanicalPair": "ユーカリの赤い花と草原",
    "habitat": "夕焼け広がる赤土の草原",
    "accentColor": "#B86B43",
    "softTint": "#F8EEE7",
    "imagePath": "./assets/animals/kangaroo.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "力強い跳躍力",
      "仲間を守る誇り",
      "前向きな行動"
    ],
    "summary": "過去の失敗にとどまらず、一歩を大きく踏み出して次の景色へ跳び越えていくパワフルな前進者を持つカンガルー。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。夕焼け広がる赤土の草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「力強い跳躍力」を軸に、過去の失敗にとどまらず、一歩を大きく踏み出して次の景色へ跳び越えていくパワフルな前進者を自然と体現できる魅力",
      "「仲間を守る誇り」によって、周囲に独自の価値や安心感をもたらす力",
      "「前向きな行動」を活かした、カンガルーならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "頼もしくアクティブ。大切な人を懐に包むように守り、一緒に外の世界を楽しみたい。カンガルーらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "営業推進・チーム牽引・フィットネス・フィールドワークなど躍動感あふれる領域。自分らしいリズムと「力強い跳躍力」が活きる舞台で大きく花開きます。",
    "secretCharm": "強くて頼もしいのに、身近な家族や仲間にはとびきり甘い保護本能を見せるところ。",
    "vector": {
      "O": 47,
      "C": 65,
      "E": 81,
      "A": 57,
      "N": 27
    },
    "artPromptSubject": "athletic Red Kangaroo portrait framed by crimson eucalyptus blossoms and warm golden grass"
  },
  {
    "id": "wombat",
    "plateNumber": "Plate No. 31",
    "realm": "meadow",
    "name": "ウォンバット",
    "englishName": "Wombat",
    "latinName": "Vombatus Solidus",
    "epithet": "ころんと頑丈な実直家",
    "catchphrase": "ころんとした愛らしさの中に、どんな嵐にも揺らがない岩のようなタフさと実直さを秘めた大器。ワattleの花と野草の気配を纏う「ころんと頑丈な実直家」",
    "botanicalPair": "ワattleの花と野草",
    "habitat": "穏やかな草地の巣穴",
    "accentColor": "#846C55",
    "softTint": "#F3EEE9",
    "imagePath": "./assets/animals/wombat.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "驚異のタフさ",
      "マイペースな実直",
      "愛らしい安定感"
    ],
    "summary": "ころんとした愛らしさの中に、どんな嵐にも揺らがない岩のようなタフさと実直さを秘めた大器を持つウォンバット。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。穏やかな草地の巣穴に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「驚異のタフさ」を軸に、ころんとした愛らしさの中に、どんな嵐にも揺らがない岩のようなタフさと実直さを秘めた大器を自然と体現できる魅力",
      "「マイペースな実直」によって、周囲に独自の価値や安心感をもたらす力",
      "「愛らしい安定感」を活かした、ウォンバットならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "華やかさより「毎日ちゃんと帰ってこられる温かな場所」を何より大切にする。ウォンバットらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "地道な開発・製造・運用保守など、粘り強さとブレない安定感が輝く領域。自分らしいリズムと「驚異のタフさ」が活きる舞台で大きく花開きます。",
    "secretCharm": "おっとり丸い印象なのに、いざというときの防御力と決断力が誰より頼もしいギャップ。",
    "vector": {
      "O": 19,
      "C": 69,
      "E": 26,
      "A": 68,
      "N": 17
    },
    "artPromptSubject": "plump charming Wombat nestled amidst golden wattle blossoms and soft meadow ferns"
  },
  {
    "id": "fennec-fox",
    "plateNumber": "Plate No. 32",
    "realm": "meadow",
    "name": "フェネック",
    "englishName": "Fennec Fox",
    "latinName": "Vulpes Auris",
    "epithet": "砂漠の星を聴く小さな耳",
    "catchphrase": "大きな耳で世界中の面白さや人の心の微細なニュアンスをキャッチする、感性豊かな愛されキャラ。砂漠のバラと星草の気配を纏う「砂漠の星を聴く小さな耳」",
    "botanicalPair": "砂漠のバラと星草",
    "habitat": "星降る黄金の砂丘",
    "accentColor": "#C69553",
    "softTint": "#FAF3E6",
    "imagePath": "./assets/animals/fennec-fox.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "鋭敏なアンテナ",
      "愛らしい社交",
      "繊細な機転"
    ],
    "summary": "大きな耳で世界中の面白さや人の心の微細なニュアンスをキャッチする、感性豊かな愛されキャラを持つフェネック。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。星降る黄金の砂丘に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「鋭敏なアンテナ」を軸に、大きな耳で世界中の面白さや人の心の微細なニュアンスをキャッチする、感性豊かな愛されキャラを自然と体現できる魅力",
      "「愛らしい社交」によって、周囲に独自の価値や安心感をもたらす力",
      "「繊細な機転」を活かした、フェネックならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "少し照れ屋で繊細だが、心を通わせた相手にはとびきりの笑顔と細やかな優しさを注ぐ。フェネックらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "トレンド発信・PR・エンタメ企画・SNS運営など時代の空気を聴き取る仕事。自分らしいリズムと「鋭敏なアンテナ」が活きる舞台で大きく花開きます。",
    "secretCharm": "明るく振る舞いながらも、実は誰かの小さなひと言をずっと大切に覚えている繊細さ。",
    "vector": {
      "O": 73,
      "C": 33,
      "E": 75,
      "A": 69,
      "N": 77
    },
    "artPromptSubject": "delicate Fennec Fox with large expressive ears framed by pale desert roses and golden starflowers"
  },
  {
    "id": "prairie-dog",
    "plateNumber": "Plate No. 33",
    "realm": "meadow",
    "name": "プレーリードッグ",
    "englishName": "Prairie Dog",
    "latinName": "Cynomys Vox",
    "epithet": "草原のおしゃべり連絡員",
    "catchphrase": "「ねえ聞いて！」と嬉しいニュースを分かち合い、仲間同士の絆を笑顔でつなぎ続ける愛され連絡員。野菊とクローバーの気配を纏う「草原のおしゃべり連絡員」",
    "botanicalPair": "野菊とクローバー",
    "habitat": "陽光まぶしい草原の村",
    "accentColor": "#B5854B",
    "softTint": "#F8F1E6",
    "imagePath": "./assets/animals/prairie-dog.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "抜群の連絡網",
      "温かな仲間意識",
      "愛嬌ある好奇心"
    ],
    "summary": "「ねえ聞いて！」と嬉しいニュースを分かち合い、仲間同士の絆を笑顔でつなぎ続ける愛され連絡員を持つプレーリードッグ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。陽光まぶしい草原の村に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「抜群の連絡網」を軸に、「ねえ聞いて！」と嬉しいニュースを分かち合い、仲間同士の絆を笑顔でつなぎ続ける愛され連絡員を自然と体現できる魅力",
      "「温かな仲間意識」によって、周囲に独自の価値や安心感をもたらす力",
      "「愛嬌ある好奇心」を活かした、プレーリードッグならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "日々の何気ない出来事を共有し合い、いつもそばで笑い合える親密な関係を愛する。プレーリードッグらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "コミュニティ運営・広報・チームアシスタントなど情報と温もりをつなぐ仕事。自分らしいリズムと「抜群の連絡網」が活きる舞台で大きく花開きます。",
    "secretCharm": "みんなで集まるのが大好きで、少し離れるとすぐ「元気かな？」と気にかけてくれる優しさ。",
    "vector": {
      "O": 40,
      "C": 68,
      "E": 89,
      "A": 90,
      "N": 62
    },
    "artPromptSubject": "cheerful Prairie Dog framed by meadow daisies, clover blossoms, and sunlit grasses"
  },
  {
    "id": "quokka",
    "plateNumber": "Plate No. 34",
    "realm": "meadow",
    "name": "クオッカ",
    "englishName": "Quokka",
    "latinName": "Setonix Risus",
    "epithet": "笑顔を運ぶ陽だまりの妖精",
    "catchphrase": "そこにいるだけで周囲の緊張を溶かし、誰の心にも明るい日差しを灯す天性のハッピーメーカー。白い小花とユーカリ若葉の気配を纏う「笑顔を運ぶ陽だまりの妖精」",
    "botanicalPair": "白い小花とユーカリ若葉",
    "habitat": "海風わたる光の小島",
    "accentColor": "#9B7654",
    "softTint": "#F5EFE8",
    "imagePath": "./assets/animals/quokka.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "天性の笑顔",
      "屈託ない善意",
      "場を照らす力"
    ],
    "summary": "そこにいるだけで周囲の緊張を溶かし、誰の心にも明るい日差しを灯す天性のハッピーメーカーを持つクオッカ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。海風わたる光の小島に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「天性の笑顔」を軸に、そこにいるだけで周囲の緊張を溶かし、誰の心にも明るい日差しを灯す天性のハッピーメーカーを自然と体現できる魅力",
      "「屈託ない善意」によって、周囲に独自の価値や安心感をもたらす力",
      "「場を照らす力」を活かした、クオッカならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "素直で真っ直ぐな愛情表現。「一緒にいると楽しい！」を全身で伝えて相手を幸せにする。クオッカらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "ホスピタリティ・イベント・教育・エンタメなど人を笑顔にするすべての舞台。自分らしいリズムと「天性の笑顔」が活きる舞台で大きく花開きます。",
    "secretCharm": "誰に対しても壁を作らない無邪気さが、実は一番多くの人を救っているところ。",
    "vector": {
      "O": 62,
      "C": 34,
      "E": 88,
      "A": 92,
      "N": 18
    },
    "artPromptSubject": "joyful smiling Quokka surrounded by tiny white island blossoms and fresh eucalyptus sprigs"
  },
  {
    "id": "golden-eagle",
    "plateNumber": "Plate No. 35",
    "realm": "sky",
    "name": "イヌワシ",
    "englishName": "Golden Eagle",
    "latinName": "Aquila Regalis",
    "epithet": "蒼天の指揮者",
    "catchphrase": "高い空から地平線の先を見据え、迷いのある場に明快な方針と突破口をもたらす先導者。月桂樹と山シダーの気配を纏う「蒼天の指揮者」",
    "botanicalPair": "月桂樹と山シダー",
    "habitat": "風渡る高山と蒼天",
    "accentColor": "#8C6239",
    "softTint": "#F4EDE3",
    "imagePath": "./assets/animals/golden-eagle.svg",
    "artKind": "illustrated-svg",
    "keywords": [
      "圧倒的推進力",
      "大局の視座",
      "誠実な統率"
    ],
    "summary": "高い空から地平線の先を見据え、迷いのある場に明快な方針と突破口をもたらす先導者を持つイヌワシ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。風渡る高山と蒼天に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「圧倒的推進力」を軸に、高い空から地平線の先を見据え、迷いのある場に明快な方針と突破口をもたらす先導者を自然と体現できる魅力",
      "「大局の視座」によって、周囲に独自の価値や安心感をもたらす力",
      "「誠実な統率」を活かした、イヌワシならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "お互いを高め合える対等なパートナーシップを愛し、相手の夢を全力で応援する。イヌワシらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "事業立ち上げ・経営・プロデュースなど大きな舵取りを任されるほど本領を発揮。自分らしいリズムと「圧倒的推進力」が活きる舞台で大きく花開きます。",
    "secretCharm": "普段は堂々としているのに、オフには驚くほど甘え上手だったり自然に癒やされる一面。",
    "vector": {
      "O": 74,
      "C": 92,
      "E": 80,
      "A": 24,
      "N": 14
    },
    "artPromptSubject": "noble commanding Golden Eagle with bronze-gold nape framed by golden laurel leaves and mountain cedar"
  },
  {
    "id": "raven",
    "plateNumber": "Plate No. 36",
    "realm": "sky",
    "name": "ワタリガラス",
    "englishName": "Raven",
    "latinName": "Corvus Ingenium",
    "epithet": "風を操る発明家",
    "catchphrase": "常識の枠を軽やかに飛び越え、異質なアイデア同士を掛け合わせて新世界をひらく発明家。野生ラベンダーとアザミの気配を纏う「風を操る発明家」",
    "botanicalPair": "野生ラベンダーとアザミ",
    "habitat": "光と雲が交差する丘陵",
    "accentColor": "#5B4B7A",
    "softTint": "#EFEBF6",
    "imagePath": "./assets/animals/raven.svg",
    "artKind": "illustrated-svg",
    "keywords": [
      "閃きの連鎖",
      "機知とユーモア",
      "枠を超える冒険"
    ],
    "summary": "常識の枠を軽やかに飛び越え、異質なアイデア同士を掛け合わせて新世界をひらく発明家を持つワタリガラス。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。光と雲が交差する丘陵に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「閃きの連鎖」を軸に、常識の枠を軽やかに飛び越え、異質なアイデア同士を掛け合わせて新世界をひらく発明家を自然と体現できる魅力",
      "「機知とユーモア」によって、周囲に独自の価値や安心感をもたらす力",
      "「枠を超える冒険」を活かした、ワタリガラスならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "一緒にいて飽きない刺激と笑いを愛し、親友のようにワクワクを語り合える恋に夢中。ワタリガラスらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "新規事業・企画・広告・イノベーション創出など0から1を生み出す舞台で無双。自分らしいリズムと「閃きの連鎖」が活きる舞台で大きく花開きます。",
    "secretCharm": "飄々として見えて、仲間が本当に困ったときは誰より真っ先に知恵を絞る義理堅さ。",
    "vector": {
      "O": 92,
      "C": 26,
      "E": 76,
      "A": 26,
      "N": 36
    },
    "artPromptSubject": "clever charismatic glossy Raven with iridescent plum-teal sheen framed by wild lavender and thistle"
  },
  {
    "id": "cockatoo",
    "plateNumber": "Plate No. 37",
    "realm": "sky",
    "name": "コバタン",
    "englishName": "Sulphur-Crested Cockatoo",
    "latinName": "Cacatua Festa",
    "epithet": "祝祭のエンターテイナー",
    "catchphrase": "何気ない一日を祝祭へと変え、華やかな表現力と笑顔で森じゅうを照らす生粋のスター。ハイビスカスと花ユーカリの気配を纏う「祝祭のエンターテイナー」",
    "botanicalPair": "ハイビスカスと花ユーカリ",
    "habitat": "陽光と花の香る南の森",
    "accentColor": "#C85A6A",
    "softTint": "#FAECEE",
    "imagePath": "./assets/animals/cockatoo.svg",
    "artKind": "illustrated-svg",
    "keywords": [
      "輝く表現力",
      "今を祝う心",
      "愛され上手"
    ],
    "summary": "何気ない一日を祝祭へと変え、華やかな表現力と笑顔で森じゅうを照らす生粋のスターを持つコバタン。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。陽光と花の香る南の森に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「輝く表現力」を軸に、何気ない一日を祝祭へと変え、華やかな表現力と笑顔で森じゅうを照らす生粋のスターを自然と体現できる魅力",
      "「今を祝う心」によって、周囲に独自の価値や安心感をもたらす力",
      "「愛され上手」を活かした、コバタンならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "愛されることも愛することも全力。感情を素直に言葉やサプライズで伝え合う恋を愛する。コバタンらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "パフォーマンス・PR・イベント・接客など人前で魅力を届けるフィールドで一番輝く。自分らしいリズムと「輝く表現力」が活きる舞台で大きく花開きます。",
    "secretCharm": "華やかで陽気な印象の奥に、大切な人の小さな変化をそっと気遣う繊細な眼差し。",
    "vector": {
      "O": 73,
      "C": 21,
      "E": 92,
      "A": 73,
      "N": 49
    },
    "artPromptSubject": "joyful snowy-white Sulphur-Crested Cockatoo with radiant golden crest fanned amidst coral hibiscus blooms"
  },
  {
    "id": "kingfisher",
    "plateNumber": "Plate No. 38",
    "realm": "sky",
    "name": "カワセミ",
    "englishName": "Common Kingfisher",
    "latinName": "Alcedo Gemma",
    "epithet": "翡翠の一閃",
    "catchphrase": "静かに水面を見つめ、ここぞという一瞬に翡翠の閃光のように的確な成果を射抜く美意識の職人。忘れな草と水辺の柳の気配を纏う「翡翠の一閃」",
    "botanicalPair": "忘れな草と水辺の柳",
    "habitat": "透き通る渓流の枝先",
    "accentColor": "#2D7A8C",
    "softTint": "#E5F2F5",
    "imagePath": "./assets/animals/kingfisher.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "研ぎ澄まされた美",
      "一点集中の冴え",
      "静かな誇り"
    ],
    "summary": "静かに水面を見つめ、ここぞという一瞬に翡翠の閃光のように的確な成果を射抜く美意識の職人を持つカワセミ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。透き通る渓流の枝先に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「研ぎ澄まされた美」を軸に、静かに水面を見つめ、ここぞという一瞬に翡翠の閃光のように的確な成果を射抜く美意識の職人を自然と体現できる魅力",
      "「一点集中の冴え」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな誇り」を活かした、カワセミならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "軽々しく心を開かないが、一度惹かれた相手には宝石のように純粋で深い想いを貫く。カワセミらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "精密デザイン・写真・編集・投資判断など観察眼とタイミングが勝負を分ける領域。自分らしいリズムと「研ぎ澄まされた美」が活きる舞台で大きく花開きます。",
    "secretCharm": "普段は静かに佇んでいるのに、得意分野の瞬間だけ見せる息を呑むような鮮やかさ。",
    "vector": {
      "O": 75,
      "C": 70,
      "E": 32,
      "A": 46,
      "N": 31
    },
    "artPromptSubject": "jewel-bright turquoise and amber Common Kingfisher perched amidst blue forget-me-nots and willow sprigs"
  },
  {
    "id": "mute-swan",
    "plateNumber": "Plate No. 39",
    "realm": "sky",
    "name": "白鳥",
    "englishName": "Mute Swan",
    "latinName": "Cygnus Gratia",
    "epithet": "湖面の優雅なる誓い",
    "catchphrase": "優雅で落ち着いた佇まいの裏側で、誰にも見せずひたむきに努力を重ね続ける気品ある美学の持ち主。白睡蓮と柳の葉の気配を纏う「湖面の優雅なる誓い」",
    "botanicalPair": "白睡蓮と柳の葉",
    "habitat": "朝霧ゆらぐ静かな湖",
    "accentColor": "#5E7582",
    "softTint": "#ECF1F4",
    "imagePath": "./assets/animals/mute-swan.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "優雅な品格",
      "水面下の努力",
      "一途な忠誠"
    ],
    "summary": "優雅で落ち着いた佇まいの裏側で、誰にも見せずひたむきに努力を重ね続ける気品ある美学の持ち主を持つ白鳥。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。朝霧ゆらぐ静かな湖に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「優雅な品格」を軸に、優雅で落ち着いた佇まいの裏側で、誰にも見せずひたむきに努力を重ね続ける気品ある美学の持ち主を自然と体現できる魅力",
      "「水面下の努力」によって、周囲に独自の価値や安心感をもたらす力",
      "「一途な忠誠」を活かした、白鳥ならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "生涯を添い遂げるような深い一途さを秘め、美しい記憶と誠実な約束を大切にする。白鳥らしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "アートディレクション・外交・ブランド構築・舞台表現など品位と完成度が求められる場。自分らしいリズムと「優雅な品格」が活きる舞台で大きく花開きます。",
    "secretCharm": "気高く見えて、実は心を許した相手にはとても繊細で甘えたがりな優しい素顔。",
    "vector": {
      "O": 72,
      "C": 84,
      "E": 34,
      "A": 64,
      "N": 62
    },
    "artPromptSubject": "graceful Mute Swan gliding peacefully framed by white water lilies and delicate weeping willow leaves"
  },
  {
    "id": "flamingo",
    "plateNumber": "Plate No. 40",
    "realm": "sky",
    "name": "フラミンゴ",
    "englishName": "Greater Flamingo",
    "latinName": "Phoenicopterus Rosa",
    "epithet": "夕映えの社交家",
    "catchphrase": "鮮やかな存在感と洗練されたセンスで周囲の視線を集め、場の彩りを一段引き上げる社交のアーティスト。ピンクの蓮と葦の穂の気配を纏う「夕映えの社交家」",
    "botanicalPair": "ピンクの蓮と葦の穂",
    "habitat": "桃色に染まる夕暮れの干潟",
    "accentColor": "#C96A7A",
    "softTint": "#FAECEF",
    "imagePath": "./assets/animals/flamingo.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "華やかな審美眼",
      "絶妙なバランス",
      "社交の華"
    ],
    "summary": "鮮やかな存在感と洗練されたセンスで周囲の視線を集め、場の彩りを一段引き上げる社交のアーティストを持つフラミンゴ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。桃色に染まる夕暮れの干潟に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「華やかな審美眼」を軸に、鮮やかな存在感と洗練されたセンスで周囲の視線を集め、場の彩りを一段引き上げる社交のアーティストを自然と体現できる魅力",
      "「絶妙なバランス」によって、周囲に独自の価値や安心感をもたらす力",
      "「社交の華」を活かした、フラミンゴならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "美しい場所や素敵なレストランなど、二人で非日常のトキメキを味わう恋に心が躍る。フラミンゴらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "ファッション・空間演出・広報・インフルエンサーなど華やぎと美的バランスが光る場。自分らしいリズムと「華やかな審美眼」が活きる舞台で大きく花開きます。",
    "secretCharm": "華麗に見えて、実は一本足で立つように見えないところで繊細にバランスを取っている頑張り屋。",
    "vector": {
      "O": 79,
      "C": 57,
      "E": 85,
      "A": 63,
      "N": 57
    },
    "artPromptSubject": "elegant rose-pink Flamingo poised gracefully amidst pink lotus blossoms and golden marsh reeds"
  },
  {
    "id": "red-crowned-crane",
    "plateNumber": "Plate No. 41",
    "realm": "sky",
    "name": "タンチョウ",
    "englishName": "Red-Crowned Crane",
    "latinName": "Grus Aeterna",
    "epithet": "雪原の気高き舞い手",
    "catchphrase": "古き良き美しさと礼節を重んじ、大切な縁や約束を長い歳月をかけて守り抜く気高き守り手。松の枝と紅梅の気配を纏う「雪原の気高き舞い手」",
    "botanicalPair": "松の枝と紅梅",
    "habitat": "朝焼けの湿原と雪原",
    "accentColor": "#A64246",
    "softTint": "#F7EAEA",
    "imagePath": "./assets/animals/red-crowned-crane.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "凛とした礼節",
      "永遠を尊ぶ心",
      "気高い調和"
    ],
    "summary": "古き良き美しさと礼節を重んじ、大切な縁や約束を長い歳月をかけて守り抜く気高き守り手を持つタンチョウ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。朝焼けの湿原と雪原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「凛とした礼節」を軸に、古き良き美しさと礼節を重んじ、大切な縁や約束を長い歳月をかけて守り抜く気高き守り手を自然と体現できる魅力",
      "「永遠を尊ぶ心」によって、周囲に独自の価値や安心感をもたらす力",
      "「気高い調和」を活かした、タンチョウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "軽薄さを嫌い、互いに敬意と美しさを保ちながら生涯寄り添う深いパートナーシップを築く。タンチョウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "伝統文化・教育・建築・エグゼクティブ補佐など信頼と品格が重んじられる分野。自分らしいリズムと「凛とした礼節」が活きる舞台で大きく花開きます。",
    "secretCharm": "厳格に見えて、大切な人の前ではまるで求愛ダンスのように素直に喜びを表現するところ。",
    "vector": {
      "O": 62,
      "C": 90,
      "E": 39,
      "A": 75,
      "N": 43
    },
    "artPromptSubject": "majestic white and ink-black Red-Crowned Crane with crimson crown framed by red plum blossoms and pine needles"
  },
  {
    "id": "hummingbird",
    "plateNumber": "Plate No. 42",
    "realm": "sky",
    "name": "ハチドリ",
    "englishName": "Hummingbird",
    "latinName": "Trochilus Scintilla",
    "epithet": "花蜜を巡る光の雫",
    "catchphrase": "目にも留まらぬ軽やかさで次々と新しい花の蜜を味わい、世界に彩りと活力をもたらす小さな天才。フクシアと赤いサルビアの気配を纏う「花蜜を巡る光の雫」",
    "botanicalPair": "フクシアと赤いサルビア",
    "habitat": "陽光きらめく花園",
    "accentColor": "#2E8A78",
    "softTint": "#E5F4F0",
    "imagePath": "./assets/animals/hummingbird.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "高速のひらめき",
      "軽やかな多才",
      "繊細な生命力"
    ],
    "summary": "目にも留まらぬ軽やかさで次々と新しい花の蜜を味わい、世界に彩りと活力をもたらす小さな天才を持つハチドリ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。陽光きらめく花園に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「高速のひらめき」を軸に、目にも留まらぬ軽やかさで次々と新しい花の蜜を味わい、世界に彩りと活力をもたらす小さな天才を自然と体現できる魅力",
      "「軽やかな多才」によって、周囲に独自の価値や安心感をもたらす力",
      "「繊細な生命力」を活かした、ハチドリならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "マメで表情豊か。たくさんの小さな「好き」とサプライズで毎日をきらめかせる。ハチドリらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "マルチクリエイター・企画・短尺表現・トレンド開拓などスピードと感性が交差する場。自分らしいリズムと「高速のひらめき」が活きる舞台で大きく花開きます。",
    "secretCharm": "いつも元気いっぱいに飛び回っているぶん、ふと羽を休める静かな時間も大切にしているところ。",
    "vector": {
      "O": 92,
      "C": 42,
      "E": 82,
      "A": 78,
      "N": 66
    },
    "artPromptSubject": "iridescent emerald-and-ruby Hummingbird hovering beside vibrant fuchsia blossoms and nectar buds"
  },
  {
    "id": "emperor-penguin",
    "plateNumber": "Plate No. 43",
    "realm": "sky",
    "name": "コウテイペンギン",
    "englishName": "Emperor Penguin",
    "latinName": "Aptenodytes Fides",
    "epithet": "極寒を耐え抜く献身者",
    "catchphrase": "どんな厳しい環境でも仲間と肩を寄せ合い、守るべき命と約束を最後まで温め抜く献身の象徴。雪の結晶と氷のシダの気配を纏う「極寒を耐え抜く献身者」",
    "botanicalPair": "雪の結晶と氷のシダ",
    "habitat": "オーロラ揺らぐ白銀の氷原",
    "accentColor": "#3A536B",
    "softTint": "#E9EFF4",
    "imagePath": "./assets/animals/emperor-penguin.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "揺るがぬ献身",
      "仲間との結束",
      "静かな誇り"
    ],
    "summary": "どんな厳しい環境でも仲間と肩を寄せ合い、守るべき命と約束を最後まで温め抜く献身の象徴を持つコウテイペンギン。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。オーロラ揺らぐ白銀の氷原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「揺るがぬ献身」を軸に、どんな厳しい環境でも仲間と肩を寄せ合い、守るべき命と約束を最後まで温め抜く献身の象徴を自然と体現できる魅力",
      "「仲間との結束」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな誇り」を活かした、コウテイペンギンならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "一度結んだ家族や恋人への愛は海よりも深く、困難な時期ほど揺るがない支えになる。コウテイペンギンらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "インフラ・医療・チーム運営・長期育成など粘り強い責任感が全員を救う現場。自分らしいリズムと「揺るがぬ献身」が活きる舞台で大きく花開きます。",
    "secretCharm": "礼儀正しく堂々としているのに、ときどき氷の上を滑るような無邪気なユーモアを見せるところ。",
    "vector": {
      "O": 33,
      "C": 92,
      "E": 45,
      "A": 89,
      "N": 41
    },
    "artPromptSubject": "dignified Emperor Penguin with golden cheek glow framed by frost ferns and delicate winter botanicals"
  },
  {
    "id": "robin",
    "plateNumber": "Plate No. 44",
    "realm": "sky",
    "name": "コマドリ",
    "englishName": "Japanese Robin",
    "latinName": "Larvivora Cantus",
    "epithet": "朝露の歌い手",
    "catchphrase": "春の訪れを告げる澄んださえずりのように、さりげない優しさと明るい言葉で人の心を温める存在。山桜と野ばらの気配を纏う「朝露の歌い手」",
    "botanicalPair": "山桜と野ばら",
    "habitat": "朝霧晴れる渓谷の林",
    "accentColor": "#C46A42",
    "softTint": "#FAF0E9",
    "imagePath": "./assets/animals/robin.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "澄んだ感受性",
      "温かな励まし",
      "小さな勇気"
    ],
    "summary": "春の訪れを告げる澄んださえずりのように、さりげない優しさと明るい言葉で人の心を温める存在を持つコマドリ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。朝霧晴れる渓谷の林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「澄んだ感受性」を軸に、春の訪れを告げる澄んださえずりのように、さりげない優しさと明るい言葉で人の心を温める存在を自然と体現できる魅力",
      "「温かな励まし」によって、周囲に独自の価値や安心感をもたらす力",
      "「小さな勇気」を活かした、コマドリならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "思いやりにあふれ、相手の小さな頑張りを見逃さず真っ先に褒めてくれる癒やしの恋人。コマドリらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "教育・音楽・編集・カウンセリングなど心に響く言葉や音を届けるフィールド。自分らしいリズムと「澄んだ感受性」が活きる舞台で大きく花開きます。",
    "secretCharm": "小柄で可憐な印象なのに、自分の縄張りや大切な信念を守るときは凛と声を張る芯の強さ。",
    "vector": {
      "O": 71,
      "C": 59,
      "E": 56,
      "A": 85,
      "N": 69
    },
    "artPromptSubject": "sweet orange-breasted Robin perched on a wild rose branch with delicate mountain sakura petals"
  },
  {
    "id": "barn-swallow",
    "plateNumber": "Plate No. 45",
    "realm": "sky",
    "name": "ツバメ",
    "englishName": "Barn Swallow",
    "latinName": "Hirundo Iter",
    "epithet": "海を越える旅の使者",
    "catchphrase": "広い世界へ軽やかに飛び立ちながらも、大切な人の待つ場所へ必ず帰ってくる幸運の旅人。柳の新芽とシロツメクサの気配を纏う「海を越える旅の使者」",
    "botanicalPair": "柳の新芽とシロツメクサ",
    "habitat": "春風わたる軒先と空",
    "accentColor": "#3D5878",
    "softTint": "#E9EEF4",
    "imagePath": "./assets/animals/barn-swallow.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "軽快な行動力",
      "縁を運ぶ才",
      "帰る場所への愛"
    ],
    "summary": "広い世界へ軽やかに飛び立ちながらも、大切な人の待つ場所へ必ず帰ってくる幸運の旅人を持つツバメ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。春風わたる軒先と空に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「軽快な行動力」を軸に、広い世界へ軽やかに飛び立ちながらも、大切な人の待つ場所へ必ず帰ってくる幸運の旅人を自然と体現できる魅力",
      "「縁を運ぶ才」によって、周囲に独自の価値や安心感をもたらす力",
      "「帰る場所への愛」を活かした、ツバメならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "フットワーク軽く一緒に旅を楽しみつつ、ふたりだけの「安心できる巣」も丁寧に作る。ツバメらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "グローバル業務・営業・イベント・地域連携など人脈と行動力で縁をつなぐ仕事。自分らしいリズムと「軽快な行動力」が活きる舞台で大きく花開きます。",
    "secretCharm": "どこへでも飛んでいけそうな自由さの中に宿る、古い友人や故郷を忘れない義理堅さ。",
    "vector": {
      "O": 74,
      "C": 66,
      "E": 82,
      "A": 72,
      "N": 26
    },
    "artPromptSubject": "graceful navy-and-russet Barn Swallow in flight framed by fresh willow shoots and white clover blossoms"
  },
  {
    "id": "peacock",
    "plateNumber": "Plate No. 46",
    "realm": "sky",
    "name": "クジャク",
    "englishName": "Indian Peafowl",
    "latinName": "Pavo Splendor",
    "epithet": "星羽を広げる美の演出家",
    "catchphrase": "自分の才能と美意識に誇りを持ち、ここぞという舞台で息を呑むほど鮮やかな世界を披露する演出家。ダリアと孔雀草の気配を纏う「星羽を広げる美の演出家」",
    "botanicalPair": "ダリアと孔雀草",
    "habitat": "黄金の陽が差す庭園",
    "accentColor": "#2A6B6E",
    "softTint": "#E5F2F2",
    "imagePath": "./assets/animals/peacock.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "圧倒的な華やぎ",
      "美への妥協なき誇り",
      "堂々たる表現"
    ],
    "summary": "自分の才能と美意識に誇りを持ち、ここぞという舞台で息を呑むほど鮮やかな世界を披露する演出家を持つクジャク。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。黄金の陽が差す庭園に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「圧倒的な華やぎ」を軸に、自分の才能と美意識に誇りを持ち、ここぞという舞台で息を呑むほど鮮やかな世界を披露する演出家を自然と体現できる魅力",
      "「美への妥協なき誇り」によって、周囲に独自の価値や安心感をもたらす力",
      "「堂々たる表現」を活かした、クジャクならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "ロマンチックで情熱的。自分を心から賞賛し、ともに華やかな人生を楽しめる相手に惹かれる。クジャクらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "舞台・アート・高級ブランド・クリエイティブディレクションなど美と存在感が武器になる場。自分らしいリズムと「圧倒的な華やぎ」が活きる舞台で大きく花開きます。",
    "secretCharm": "自信たっぷりに見えて、実はその羽の美しさを保つために人知れず細部まで磨き上げている努力家。",
    "vector": {
      "O": 88,
      "C": 64,
      "E": 88,
      "A": 36,
      "N": 46
    },
    "artPromptSubject": "magnificent emerald-and-sapphire Peacock displaying ornate feathers framed by rich botanical dahlias"
  },
  {
    "id": "toucan",
    "plateNumber": "Plate No. 47",
    "realm": "sky",
    "name": "オオハシ",
    "englishName": "Toco Toucan",
    "latinName": "Ramphastos Chroma",
    "epithet": "彩りの語り部",
    "catchphrase": "鮮やかな色彩と軽快なトークで、どんな退屈な空気も一瞬で楽しい南国の祭りに変える語り部。極楽鳥花と熱帯の葉の気配を纏う「彩りの語り部」",
    "botanicalPair": "極楽鳥花と熱帯の葉",
    "habitat": "太陽きらめく森の梢",
    "accentColor": "#C97A2B",
    "softTint": "#FAF1E4",
    "imagePath": "./assets/animals/toucan.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "陽気なユーモア",
      "鮮やかな個性",
      "みんなを笑わせる才"
    ],
    "summary": "鮮やかな色彩と軽快なトークで、どんな退屈な空気も一瞬で楽しい南国の祭りに変える語り部を持つオオハシ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。太陽きらめく森の梢に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「陽気なユーモア」を軸に、鮮やかな色彩と軽快なトークで、どんな退屈な空気も一瞬で楽しい南国の祭りに変える語り部を自然と体現できる魅力",
      "「鮮やかな個性」によって、周囲に独自の価値や安心感をもたらす力",
      "「みんなを笑わせる才」を活かした、オオハシならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "笑いの絶えない明るい恋が理想。飾らない笑顔とユニークな発想で相手を飽きさせない。オオハシらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "企画・メディア・MC・エンタメ制作など明るさと独自キャラが輝くフィールド。自分らしいリズムと「陽気なユーモア」が活きる舞台で大きく花開きます。",
    "secretCharm": "お調子者に見えて、実は仲間が落ち込んでいるときに一番自然な冗談で救ってくれる優しさ。",
    "vector": {
      "O": 81,
      "C": 28,
      "E": 91,
      "A": 67,
      "N": 21
    },
    "artPromptSubject": "vibrant Toco Toucan with sunlit orange bill perched amidst tropical foliage and bird-of-paradise flowers"
  },
  {
    "id": "long-tailed-tit",
    "plateNumber": "Plate No. 48",
    "realm": "sky",
    "name": "シマエナガ",
    "englishName": "Long-Tailed Tit",
    "latinName": "Aegithalos Nix",
    "epithet": "雪の妖精のむすび手",
    "catchphrase": "まるで雪の綿毛のように周囲の心を和ませ、小さな仲間たちとぎゅっと寄り添って冬を越す愛の結晶。ナナカマドの赤い実と雪枝の気配を纏う「雪の妖精のむすび手」",
    "botanicalPair": "ナナカマドの赤い実と雪枝",
    "habitat": "冬の朝陽さす白樺林",
    "accentColor": "#758592",
    "softTint": "#EEF1F4",
    "imagePath": "./assets/animals/long-tailed-tit.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "愛される可憐さ",
      "温かな団結力",
      "澄んだ優しさ"
    ],
    "summary": "まるで雪の綿毛のように周囲の心を和ませ、小さな仲間たちとぎゅっと寄り添って冬を越す愛の結晶を持つシマエナガ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。冬の朝陽さす白樺林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「愛される可憐さ」を軸に、まるで雪の綿毛のように周囲の心を和ませ、小さな仲間たちとぎゅっと寄り添って冬を越す愛の結晶を自然と体現できる魅力",
      "「温かな団結力」によって、周囲に独自の価値や安心感をもたらす力",
      "「澄んだ優しさ」を活かした、シマエナガならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "甘く穏やかな愛情で相手を包み、何気ない日常を「ずっと一緒にいたい宝物」に変える。シマエナガらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "チームサポート・保育・デザイン・癒やし系ブランドなど優しさと協調性が花開く場。自分らしいリズムと「愛される可憐さ」が活きる舞台で大きく花開きます。",
    "secretCharm": "ふわふわと守ってあげたくなる雰囲気なのに、実は寒い冬を元気に飛び回る芯のタフさ。",
    "vector": {
      "O": 56,
      "C": 48,
      "E": 68,
      "A": 92,
      "N": 57
    },
    "artPromptSubject": "fluffy round snowy-white Shima-Enaga bird perched on a frosted branch with bright red rowan berries"
  },
  {
    "id": "osprey",
    "plateNumber": "Plate No. 49",
    "realm": "sky",
    "name": "ミサゴ",
    "englishName": "Osprey",
    "latinName": "Pandion Clarus",
    "epithet": "澄み渡る海の狙撃手",
    "catchphrase": "高い空から水面の一点を見定め、無駄な動きを一切省いて確実に結果を持ち帰るストイックな達人。海松と浜菊の気配を纏う「澄み渡る海の狙撃手」",
    "botanicalPair": "海松と浜菊",
    "habitat": "潮風澄み渡る断崖と入江",
    "accentColor": "#4C6A78",
    "softTint": "#EAF0F2",
    "imagePath": "./assets/animals/osprey.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "迷いなき集中",
      "確かな専門性",
      "孤高の精度"
    ],
    "summary": "高い空から水面の一点を見定め、無駄な動きを一切省いて確実に結果を持ち帰るストイックな達人を持つミサゴ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。潮風澄み渡る断崖と入江に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「迷いなき集中」を軸に、高い空から水面の一点を見定め、無駄な動きを一切省いて確実に結果を持ち帰るストイックな達人を自然と体現できる魅力",
      "「確かな専門性」によって、周囲に独自の価値や安心感をもたらす力",
      "「孤高の精度」を活かした、ミサゴならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "多くを語らず誠実に行動で示すタイプ。自立したパートナーと静かで揺るぎない絆を結ぶ。ミサゴらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "専門技術・外科・データ分析・職人仕事など一点の精度がすべてを決めるプロ領域。自分らしいリズムと「迷いなき集中」が活きる舞台で大きく花開きます。",
    "secretCharm": "ストイックな仕事人の顔と、ひとたびオフになると海や風を眺めて寛ぐ穏やかな素顔のギャップ。",
    "vector": {
      "O": 60,
      "C": 87,
      "E": 34,
      "A": 35,
      "N": 22
    },
    "artPromptSubject": "sharp-eyed Osprey poised calmly above coastal cliff grasses and white seaside chrysanthemums"
  },
  {
    "id": "peregrine-falcon",
    "plateNumber": "Plate No. 50",
    "realm": "sky",
    "name": "ハヤブサ",
    "englishName": "Peregrine Falcon",
    "latinName": "Falco Fulmen",
    "epithet": "蒼穹の稲妻",
    "catchphrase": "誰より速く状況の本質を捉え、ためらいなく急降下して課題を鮮やかに仕留めるスピードと知性の象徴。イブキと高山の小花の気配を纏う「蒼穹の稲妻」",
    "botanicalPair": "イブキと高山の小花",
    "habitat": "雲突き抜ける峻険な崖",
    "accentColor": "#465569",
    "softTint": "#EAEFF4",
    "imagePath": "./assets/animals/peregrine-falcon.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "最速の決断力",
      "研ぎ澄まされた知性",
      "恐れぬ挑戦"
    ],
    "summary": "誰より速く状況の本質を捉え、ためらいなく急降下して課題を鮮やかに仕留めるスピードと知性の象徴を持つハヤブサ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。雲突き抜ける峻険な崖に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「最速の決断力」を軸に、誰より速く状況の本質を捉え、ためらいなく急降下して課題を鮮やかに仕留めるスピードと知性の象徴を自然と体現できる魅力",
      "「研ぎ澄まされた知性」によって、周囲に独自の価値や安心感をもたらす力",
      "「恐れぬ挑戦」を活かした、ハヤブサならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "曖昧な関係は好まず潔くストレート。知性とスピード感で刺激し合える相手に強く惹かれる。ハヤブサらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "危機対応・トレード・経営企画・競技など瞬時の判断力が勝敗を分ける最前線。自分らしいリズムと「最速の決断力」が活きる舞台で大きく花開きます。",
    "secretCharm": "シャープでクールな印象の裏側で、信頼した相手にはまっすぐな敬意を払い続ける潔さ。",
    "vector": {
      "O": 70,
      "C": 78,
      "E": 63,
      "A": 13,
      "N": 22
    },
    "artPromptSubject": "sleek Peregrine Falcon in sharp profile framed by windswept mountain juniper and slate-blue blossoms"
  },
  {
    "id": "albatross",
    "plateNumber": "Plate No. 51",
    "realm": "sky",
    "name": "アホウドリ",
    "englishName": "Albatross",
    "latinName": "Diomedea Infinitum",
    "epithet": "果てなき水平線の旅人",
    "catchphrase": "目先の波に一喜一憂せず、大きな上昇気流を味方につけて人生という長い海原を悠々と渡る大器。海ラベンダーと白い羽の気配を纏う「果てなき水平線の旅人」",
    "botanicalPair": "海ラベンダーと白い羽",
    "habitat": "どこまでも続く蒼い外洋",
    "accentColor": "#5A768C",
    "softTint": "#EBF0F5",
    "imagePath": "./assets/animals/albatross.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "壮大なスケール",
      "風を読む余白",
      "生涯の誠実"
    ],
    "summary": "目先の波に一喜一憂せず、大きな上昇気流を味方につけて人生という長い海原を悠々と渡る大器を持つアホウドリ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。どこまでも続く蒼い外洋に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「壮大なスケール」を軸に、目先の波に一喜一憂せず、大きな上昇気流を味方につけて人生という長い海原を悠々と渡る大器を自然と体現できる魅力",
      "「風を読む余白」によって、周囲に独自の価値や安心感をもたらす力",
      "「生涯の誠実」を活かした、アホウドリならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "離れている時間があっても揺らがない、海のように広くて一途な大人の愛情を持つ。アホウドリらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "長期ビジョン・海外展開・研究・文筆など大きな時間軸と視野が求められる仕事。自分らしいリズムと「壮大なスケール」が活きる舞台で大きく花開きます。",
    "secretCharm": "壮大な夢を語りながら、実は陸に降りると少し不器用で愛嬌たっぷりなギャップ。",
    "vector": {
      "O": 89,
      "C": 55,
      "E": 39,
      "A": 61,
      "N": 13
    },
    "artPromptSubject": "majestic wide-winged Albatross gliding over soft ocean mist framed by sea lavender blossoms"
  },
  {
    "id": "otter",
    "plateNumber": "Plate No. 52",
    "realm": "waters",
    "name": "カワウソ",
    "englishName": "River Otter",
    "latinName": "Lutra Ludens",
    "epithet": "清流の冒険家",
    "catchphrase": "きらめく好奇心を抱いて流れに飛び込み、誰の壁もすっと溶かして世界に笑顔を運ぶ自由人。睡蓮と勿忘草の気配を纏う「清流の冒険家」",
    "botanicalPair": "睡蓮と勿忘草",
    "habitat": "陽光きらめく森の清流",
    "accentColor": "#3F7C85",
    "softTint": "#E6F2F4",
    "imagePath": "./assets/animals/otter.jpg",
    "artKind": "ai-watercolor",
    "keywords": [
      "尽きない好奇心",
      "心をほどく魅力",
      "自由なひらめき"
    ],
    "summary": "きらめく好奇心を抱いて流れに飛び込み、誰の壁もすっと溶かして世界に笑顔を運ぶ自由人を持つカワウソ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。陽光きらめく森の清流に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「尽きない好奇心」を軸に、きらめく好奇心を抱いて流れに飛び込み、誰の壁もすっと溶かして世界に笑顔を運ぶ自由人を自然と体現できる魅力",
      "「心をほどく魅力」によって、周囲に独自の価値や安心感をもたらす力",
      "「自由なひらめき」を活かした、カワウソならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "感情表現が豊かで愛情たっぷり。一緒に新しい場所へ出かけ深夜まで夢を語り合う恋。カワウソらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "企画・クリエイティブ・広報・イベントなど自由度が高くワクワクを共有できる舞台。自分らしいリズムと「尽きない好奇心」が活きる舞台で大きく花開きます。",
    "secretCharm": "ムードメーカーなのに、大切な人の真剣な悩みには誰より静かに寄り添ってくれる誠実さ。",
    "vector": {
      "O": 90,
      "C": 32,
      "E": 86,
      "A": 84,
      "N": 39
    },
    "artPromptSubject": "joyful bright-eyed River Otter framed by pastel water lily blossoms and sky-blue forget-me-nots"
  },
  {
    "id": "dolphin",
    "plateNumber": "Plate No. 53",
    "realm": "waters",
    "name": "イルカ",
    "englishName": "Bottlenose Dolphin",
    "latinName": "Delphinus Harmonia",
    "epithet": "潮風のつなぎ手",
    "catchphrase": "軽やかな笑顔と細やかな心配りで、みんなの心を一つの温かな輪に結ぶ調和の使者。紫陽花とシーホリーの気配を纏う「潮風のつなぎ手」",
    "botanicalPair": "紫陽花とシーホリー",
    "habitat": "きらめく入江と潮風の岬",
    "accentColor": "#3D6E8E",
    "softTint": "#E7F0F6",
    "imagePath": "./assets/animals/dolphin.svg",
    "artKind": "illustrated-svg",
    "keywords": [
      "温かな社交性",
      "場を整える力",
      "寄り添う誠実"
    ],
    "summary": "軽やかな笑顔と細やかな心配りで、みんなの心を一つの温かな輪に結ぶ調和の使者を持つイルカ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。きらめく入江と潮風の岬に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「温かな社交性」を軸に、軽やかな笑顔と細やかな心配りで、みんなの心を一つの温かな輪に結ぶ調和の使者を自然と体現できる魅力",
      "「場を整える力」によって、周囲に独自の価値や安心感をもたらす力",
      "「寄り添う誠実」を活かした、イルカならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "まめな連絡や日々の「ありがとう」を大切にし、仲間や家族も含めて温かな絆を育む。イルカらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "カスタマーサクセス・広報・人事・ホスピタリティなど信頼関係が価値になる仕事。自分らしいリズムと「温かな社交性」が活きる舞台で大きく花開きます。",
    "secretCharm": "みんなの記念日や好物を驚くほど覚えていて、何気ない日にぴったりの贈り物をくれる優しさ。",
    "vector": {
      "O": 55,
      "C": 70,
      "E": 92,
      "A": 83,
      "N": 38
    },
    "artPromptSubject": "graceful leaping Bottlenose Dolphin surrounded by soft blue hydrangea clusters and sea holly botanicals"
  },
  {
    "id": "humpback-whale",
    "plateNumber": "Plate No. 54",
    "realm": "waters",
    "name": "ザトウクジラ",
    "englishName": "Humpback Whale",
    "latinName": "Megaptera Cantata",
    "epithet": "深海の詩を詠む巨人",
    "catchphrase": "海の奥から響く歌のように、深い共感と大きな器の優しさで周囲の心を静かに包み込む存在。海藻リボンと真珠星の気配を纏う「深海の詩を詠む巨人」",
    "botanicalPair": "海藻リボンと真珠星",
    "habitat": "光の筋が降りそそぐ蒼海",
    "accentColor": "#34597A",
    "softTint": "#E6EEF5",
    "imagePath": "./assets/animals/humpback-whale.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "海のような包容力",
      "深い詩情",
      "静かな威厳"
    ],
    "summary": "海の奥から響く歌のように、深い共感と大きな器の優しさで周囲の心を静かに包み込む存在を持つザトウクジラ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。光の筋が降りそそぐ蒼海に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「海のような包容力」を軸に、海の奥から響く歌のように、深い共感と大きな器の優しさで周囲の心を静かに包み込む存在を自然と体現できる魅力",
      "「深い詩情」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな威厳」を活かした、ザトウクジラならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "相手を丸ごと受け止める圧倒的な包容力。言葉が少なくても深い安心感で愛を伝える。ザトウクジラらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "アート・音楽・心理支援・社会貢献など人の魂に長く響く価値を生み出す領域。自分らしいリズムと「海のような包容力」が活きる舞台で大きく花開きます。",
    "secretCharm": "穏やかで壮大な存在感の奥に、美しいメロディや物語に人一倍感動する繊細な心。",
    "vector": {
      "O": 85,
      "C": 61,
      "E": 33,
      "A": 89,
      "N": 35
    },
    "artPromptSubject": "majestic Humpback Whale swimming serenely amidst delicate marine botanicals and antique gold stardust"
  },
  {
    "id": "orca",
    "plateNumber": "Plate No. 55",
    "realm": "waters",
    "name": "シャチ",
    "englishName": "Orca",
    "latinName": "Orcinus Imperium",
    "epithet": "蒼海の戦略的守護者",
    "catchphrase": "高い知性とチームワークを兼ね備え、大切な群れのためなら海の王者として堂々と立ち向かう戦略家。黒真珠草と海シダの気配を纏う「蒼海の戦略的守護者」",
    "botanicalPair": "黒真珠草と海シダ",
    "habitat": "群青のうねり立つ外洋",
    "accentColor": "#2F3E4E",
    "softTint": "#E8ECF0",
    "imagePath": "./assets/animals/orca.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "高度な知略",
      "仲間への絶対的忠誠",
      "圧倒的存在感"
    ],
    "summary": "高い知性とチームワークを兼ね備え、大切な群れのためなら海の王者として堂々と立ち向かう戦略家を持つシャチ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。群青のうねり立つ外洋に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「高度な知略」を軸に、高い知性とチームワークを兼ね備え、大切な群れのためなら海の王者として堂々と立ち向かう戦略家を自然と体現できる魅力",
      "「仲間への絶対的忠誠」によって、周囲に独自の価値や安心感をもたらす力",
      "「圧倒的存在感」を活かした、シャチならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "普段はスマートで頼もしく、身内やパートナーには驚くほど深い愛情と保護力を注ぐ。シャチらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "組織戦略・プロジェクト統括・コンサル・チーム競技など知略と結束で勝つ舞台。自分らしいリズムと「高度な知略」が活きる舞台で大きく花開きます。",
    "secretCharm": "強くてかっこいい印象なのに、仲間同士で遊ぶときはとても茶目っ気があるギャップ。",
    "vector": {
      "O": 70,
      "C": 82,
      "E": 74,
      "A": 48,
      "N": 22
    },
    "artPromptSubject": "powerful sleek Orca curving gracefully amidst deep-sea ferns and silver-gold watercolor foam"
  },
  {
    "id": "harbor-seal",
    "plateNumber": "Plate No. 56",
    "realm": "waters",
    "name": "ゴマフアザラシ",
    "englishName": "Spotted Seal",
    "latinName": "Phoca Mitis",
    "epithet": "陽だまり波辺の和み手",
    "catchphrase": "波にゆられながら日向ぼっこをするように、肩の力を抜いた温かさで周囲をほっとさせる癒やし手。浜昼顔と丸い小石の気配を纏う「陽だまり波辺の和み手」",
    "botanicalPair": "浜昼顔と丸い小石",
    "habitat": "穏やかな陽だまりの岩礁",
    "accentColor": "#6A7D88",
    "softTint": "#EDF1F3",
    "imagePath": "./assets/animals/harbor-seal.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "のんびりした愛嬌",
      "穏やかな適応力",
      "癒やしの存在感"
    ],
    "summary": "波にゆられながら日向ぼっこをするように、肩の力を抜いた温かさで周囲をほっとさせる癒やし手を持つゴマフアザラシ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。穏やかな陽だまりの岩礁に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「のんびりした愛嬌」を軸に、波にゆられながら日向ぼっこをするように、肩の力を抜いた温かさで周囲をほっとさせる癒やし手を自然と体現できる魅力",
      "「穏やかな適応力」によって、周囲に独自の価値や安心感をもたらす力",
      "「癒やしの存在感」を活かした、ゴマフアザラシならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "無理に背伸びせず、一緒にゴロゴロしたり美味しいものを食べたりする幸せを大切にする。ゴマフアザラシらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "接客・癒やしサービス・サポートなど穏やかな笑顔と親しみやすさが信頼を生む場。自分らしいリズムと「のんびりした愛嬌」が活きる舞台で大きく花開きます。",
    "secretCharm": "のほほんと見えて、いざ海に入れば誰よりスイスイ泳ぎこなす隠れた器用さ。",
    "vector": {
      "O": 32,
      "C": 37,
      "E": 62,
      "A": 85,
      "N": 30
    },
    "artPromptSubject": "endearing Spotted Seal resting happily amidst pink coastal morning glories and seafoam washes"
  },
  {
    "id": "sea-otter",
    "plateNumber": "Plate No. 57",
    "realm": "waters",
    "name": "ラッコ",
    "englishName": "Sea Otter",
    "latinName": "Enhydra Gemma",
    "epithet": "宝物を抱く水面の工夫家",
    "catchphrase": "大切な道具や思い出を胸に抱え、波に流されないよう大切な人とそっと手をつないで眠る優しい工夫家。昆布の葉と淡い貝殻花の気配を纏う「宝物を抱く水面の工夫家」",
    "botanicalPair": "昆布の葉と淡い貝殻花",
    "habitat": "穏やかな入江の海面",
    "accentColor": "#7B6148",
    "softTint": "#F3EEE8",
    "imagePath": "./assets/animals/sea-otter.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "お気に入りを守る愛",
      "愛らしい創意",
      "手をつなぐ絆"
    ],
    "summary": "大切な道具や思い出を胸に抱え、波に流されないよう大切な人とそっと手をつないで眠る優しい工夫家を持つラッコ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。穏やかな入江の海面に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「お気に入りを守る愛」を軸に、大切な道具や思い出を胸に抱え、波に流されないよう大切な人とそっと手をつないで眠る優しい工夫家を自然と体現できる魅力",
      "「愛らしい創意」によって、周囲に独自の価値や安心感をもたらす力",
      "「手をつなぐ絆」を活かした、ラッコならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "ささやかな日常の愛情を何より尊び、手をつないで歩くような温かな距離感を大切にする。ラッコらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "雑貨企画・クラフト・教育・暮らしを彩るデザインなど細やかな愛着が活きる仕事。自分らしいリズムと「お気に入りを守る愛」が活きる舞台で大きく花開きます。",
    "secretCharm": "お気に入りの「マイ石」のように、自分だけの小さなこだわりを大事にしまっている可愛さ。",
    "vector": {
      "O": 64,
      "C": 58,
      "E": 49,
      "A": 88,
      "N": 46
    },
    "artPromptSubject": "adorable Sea Otter floating on its back holding a small shell framed by coastal kelp and sea blossoms"
  },
  {
    "id": "manatee",
    "plateNumber": "Plate No. 58",
    "realm": "waters",
    "name": "マナティー",
    "englishName": "Manatee",
    "latinName": "Trichechus Lente",
    "epithet": "澄んだ泉の穏やかな賢者",
    "catchphrase": "競争や急ぎ足から遠く離れ、澄んだ水のように澄み切った優しさで周囲を包み込む平和の化身。水草と白い睡蓮の気配を纏う「澄んだ泉の穏やかな賢者」",
    "botanicalPair": "水草と白い睡蓮",
    "habitat": "光透き通る温かな泉",
    "accentColor": "#677C7C",
    "softTint": "#ECF1F1",
    "imagePath": "./assets/animals/manatee.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "争わぬ慈悲",
      "ゆったりした包容",
      "純粋な穏やかさ"
    ],
    "summary": "競争や急ぎ足から遠く離れ、澄んだ水のように澄み切った優しさで周囲を包み込む平和の化身を持つマナティー。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。光透き通る温かな泉に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「争わぬ慈悲」を軸に、競争や急ぎ足から遠く離れ、澄んだ水のように澄み切った優しさで周囲を包み込む平和の化身を自然と体現できる魅力",
      "「ゆったりした包容」によって、周囲に独自の価値や安心感をもたらす力",
      "「純粋な穏やかさ」を活かした、マナティーならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "相手を責めず急かさず、どんなときも穏やかな笑顔で迎え入れてくれる究極の安らぎ。マナティーらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "福祉・看護・図書館・カウンセリングなど静かな優しさと忍耐が人を支える場。自分らしいリズムと「争わぬ慈悲」が活きる舞台で大きく花開きます。",
    "secretCharm": "ゆっくりに見えて、実は自分の心地よい流れを誰よりよく知っている賢さ。",
    "vector": {
      "O": 46,
      "C": 52,
      "E": 26,
      "A": 94,
      "N": 18
    },
    "artPromptSubject": "gentle Manatee drifting peacefully amidst sunlit freshwater reeds and floating white water lilies"
  },
  {
    "id": "green-sea-turtle",
    "plateNumber": "Plate No. 59",
    "realm": "waters",
    "name": "アオウミガメ",
    "englishName": "Green Sea Turtle",
    "latinName": "Chelonia Saeculum",
    "epithet": "悠久の海図を泳ぐ旅人",
    "catchphrase": "急がず焦らず、自分の信じた海流に乗って何千キロもの目標へ確実に辿り着く大いなる持久力の持ち主。サンゴ花と海草の気配を纏う「悠久の海図を泳ぐ旅人」",
    "botanicalPair": "サンゴ花と海草",
    "habitat": "光ゆらめくサンゴ礁の海",
    "accentColor": "#3D7363",
    "softTint": "#E7F2EE",
    "imagePath": "./assets/animals/green-sea-turtle.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "ブレない持久力",
      "長い時間軸",
      "静かな帰巣心"
    ],
    "summary": "急がず焦らず、自分の信じた海流に乗って何千キロもの目標へ確実に辿り着く大いなる持久力の持ち主を持つアオウミガメ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。光ゆらめくサンゴ礁の海に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「ブレない持久力」を軸に、急がず焦らず、自分の信じた海流に乗って何千キロもの目標へ確実に辿り着く大いなる持久力の持ち主を自然と体現できる魅力",
      "「長い時間軸」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな帰巣心」を活かした、アオウミガメならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "一時の熱狂より、10年後も変わらず隣で微笑み合える穏やかで揺るぎない愛を育む。アオウミガメらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "研究・資産形成・インフラ構築・長期プロジェクトなど時間を味方につける領域。自分らしいリズムと「ブレない持久力」が活きる舞台で大きく花開きます。",
    "secretCharm": "いつも落ち着いていて、周囲が慌てる場面でふっと安心の錨を下ろしてくれる頼もしさ。",
    "vector": {
      "O": 49,
      "C": 85,
      "E": 25,
      "A": 75,
      "N": 13
    },
    "artPromptSubject": "serene Green Sea Turtle gliding calmly amidst botanical coral fans and emerald sea grasses"
  },
  {
    "id": "flapjack-octopus",
    "plateNumber": "Plate No. 60",
    "realm": "waters",
    "name": "メンダコ",
    "englishName": "Flapjack Octopus",
    "latinName": "Opisthoteuthis Velum",
    "epithet": "深海の恥ずかしがり夢想家",
    "catchphrase": "まぶしい喧騒から離れた静かな場所で、独自の繊細な感性と愛らしい世界観をそっと育む希少な魂。淡紅の海綿と星粒の気配を纏う「深海の恥ずかしがり夢想家」",
    "botanicalPair": "淡紅の海綿と星粒",
    "habitat": "静寂に包まれた深い青",
    "accentColor": "#C9756B",
    "softTint": "#FAECEB",
    "imagePath": "./assets/animals/flapjack-octopus.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "繊細な感受性",
      "唯一無二の可愛さ",
      "静かな内面世界"
    ],
    "summary": "まぶしい喧騒から離れた静かな場所で、独自の繊細な感性と愛らしい世界観をそっと育む希少な魂を持つメンダコ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。静寂に包まれた深い青に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「繊細な感受性」を軸に、まぶしい喧騒から離れた静かな場所で、独自の繊細な感性と愛らしい世界観をそっと育む希少な魂を自然と体現できる魅力",
      "「唯一無二の可愛さ」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな内面世界」を活かした、メンダコならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "人見知りで慎重だけれど、安心できる空間では驚くほど甘えん坊で一途な優しさを見せる。メンダコらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "デジタルアート・作曲・執筆・個人開発など静かな環境で個性を咲かせる創作分野。自分らしいリズムと「繊細な感受性」が活きる舞台で大きく花開きます。",
    "secretCharm": "そっと隠れたがる恥ずかしがり屋なのに、ひとたび姿を見せると全員を虜にする不思議な魅力。",
    "vector": {
      "O": 76,
      "C": 28,
      "E": 12,
      "A": 70,
      "N": 84
    },
    "artPromptSubject": "whimsical rosy-peach Flapjack Octopus floating delicately amidst pale deep-sea botanicals and gold motes"
  },
  {
    "id": "moon-jellyfish",
    "plateNumber": "Plate No. 61",
    "realm": "waters",
    "name": "ミズクラゲ",
    "englishName": "Moon Jellyfish",
    "latinName": "Aurelia Translucent",
    "epithet": "月光を透かす漂いの詩人",
    "catchphrase": "力んで流れに逆らうことなく、透き通る感性で時代の風や美しさをふわりと映し出す幻想的な詩人。海月の光粒と銀の藻の気配を纏う「月光を透かす漂いの詩人」",
    "botanicalPair": "海月の光粒と銀の藻",
    "habitat": "月明かり差し込む夜の海",
    "accentColor": "#6B7FA3",
    "softTint": "#EDF0F7",
    "imagePath": "./assets/animals/moon-jellyfish.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "透明な感性",
      "抗わぬしなやかさ",
      "幻想的な余白"
    ],
    "summary": "力んで流れに逆らうことなく、透き通る感性で時代の風や美しさをふわりと映し出す幻想的な詩人を持つミズクラゲ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。月明かり差し込む夜の海に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「透明な感性」を軸に、力んで流れに逆らうことなく、透き通る感性で時代の風や美しさをふわりと映し出す幻想的な詩人を自然と体現できる魅力",
      "「抗わぬしなやかさ」によって、周囲に独自の価値や安心感をもたらす力",
      "「幻想的な余白」を活かした、ミズクラゲならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "束縛や重苦しさが苦手。月夜を一緒に眺めるような静かでロマンチックな距離感を好む。ミズクラゲらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "映像・音楽・詩・アート・空間演出など言葉を超えた情緒や余白を表現する場。自分らしいリズムと「透明な感性」が活きる舞台で大きく花開きます。",
    "secretCharm": "掴みどころがなく不思議なのに、そばにいるとこちらの心まで洗われるような透明感。",
    "vector": {
      "O": 90,
      "C": 16,
      "E": 22,
      "A": 68,
      "N": 66
    },
    "artPromptSubject": "ethereal translucent Moon Jellyfish glowing softly amidst silvery marine ribbons and crescent stardust"
  },
  {
    "id": "clownfish",
    "plateNumber": "Plate No. 62",
    "realm": "waters",
    "name": "カクレクマノミ",
    "englishName": "Clownfish",
    "latinName": "Amphiprion Domus",
    "epithet": "サンゴの家の明るい守り主",
    "catchphrase": "自分の大切なホームと仲間を心から愛し、鮮やかな明るさと気配りで身近な世界を照らす守り主。イソギンチャクと珊瑚花の気配を纏う「サンゴの家の明るい守り主」",
    "botanicalPair": "イソギンチャクと珊瑚花",
    "habitat": "陽光ゆらめくサンゴの庭",
    "accentColor": "#D06B38",
    "softTint": "#FBEFE6",
    "imagePath": "./assets/animals/clownfish.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "愛らしい社交性",
      "居場所への愛着",
      "身近な勇気"
    ],
    "summary": "自分の大切なホームと仲間を心から愛し、鮮やかな明るさと気配りで身近な世界を照らす守り主を持つカクレクマノミ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。陽光ゆらめくサンゴの庭に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「愛らしい社交性」を軸に、自分の大切なホームと仲間を心から愛し、鮮やかな明るさと気配りで身近な世界を照らす守り主を自然と体現できる魅力",
      "「居場所への愛着」によって、周囲に独自の価値や安心感をもたらす力",
      "「身近な勇気」を活かした、カクレクマノミならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "家庭やふたりの居場所を大切にし、日々の小さなイベントを明るく楽しむ温かいパートナー。カクレクマノミらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "地域密着サービス・店舗運営・チームサポートなど身近な笑顔を増やす仕事。自分らしいリズムと「愛らしい社交性」が活きる舞台で大きく花開きます。",
    "secretCharm": "可愛らしく甘え上手に見えて、自分の大切な居場所を守るときは一歩も引かない勇敢さ。",
    "vector": {
      "O": 43,
      "C": 59,
      "E": 77,
      "A": 75,
      "N": 48
    },
    "artPromptSubject": "bright orange-and-white Clownfish nestled playfully amidst soft pastel sea anemone tendrils"
  },
  {
    "id": "manta-ray",
    "plateNumber": "Plate No. 63",
    "realm": "waters",
    "name": "マンタ",
    "englishName": "Manta Ray",
    "latinName": "Mobula Aether",
    "epithet": "蒼い海を舞う優雅な翼",
    "catchphrase": "翼のようなヒレで海を優雅に滑空するように、小さなこだわりを超えて大きな自由を体現するエレガントな旅人。海ユリと光の波紋の気配を纏う「蒼い海を舞う優雅な翼」",
    "botanicalPair": "海ユリと光の波紋",
    "habitat": "陽光きらめく外洋の蒼",
    "accentColor": "#38647D",
    "softTint": "#E6EFF4",
    "imagePath": "./assets/animals/manta-ray.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "雄大な自由",
      "静かなカリスマ",
      "優雅な視野"
    ],
    "summary": "翼のようなヒレで海を優雅に滑空するように、小さなこだわりを超えて大きな自由を体現するエレガントな旅人を持つマンタ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。陽光きらめく外洋の蒼に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「雄大な自由」を軸に、翼のようなヒレで海を優雅に滑空するように、小さなこだわりを超えて大きな自由を体現するエレガントな旅人を自然と体現できる魅力",
      "「静かなカリスマ」によって、周囲に独自の価値や安心感をもたらす力",
      "「優雅な視野」を活かした、マンタならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "相手を縛らず、自分も縛られず。広々とした信頼の中で一緒に世界を旅するような恋。マンタらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "クリエイティブディレクション・建築・起業・旅や文化に関わる壮大なプロジェクト。自分らしいリズムと「雄大な自由」が活きる舞台で大きく花開きます。",
    "secretCharm": "黙っていても目を奪われる優雅さと、近づくと驚くほどフレンドリーで優しいギャップ。",
    "vector": {
      "O": 81,
      "C": 43,
      "E": 59,
      "A": 69,
      "N": 21
    },
    "artPromptSubject": "graceful Manta Ray soaring effortlessly through sunlit turquoise water washes and botanical sea lilies"
  },
  {
    "id": "seahorse",
    "plateNumber": "Plate No. 64",
    "realm": "waters",
    "name": "タツノオトシゴ",
    "englishName": "Seahorse",
    "latinName": "Hippocampus Curva",
    "epithet": "海藻に寄り添う一途な職人",
    "catchphrase": "小さな体の中に驚くほど繊細な美しさと一途な責任感を宿し、大切な絆を丁寧に守り抜く海辺の紳士・淑女。海藻のレースと真珠草の気配を纏う「海藻に寄り添う一途な職人」",
    "botanicalPair": "海藻のレースと真珠草",
    "habitat": "穏やかなアマモの海中林",
    "accentColor": "#B58542",
    "softTint": "#F8F1E5",
    "imagePath": "./assets/animals/seahorse.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "細やかな一途さ",
      "繊細な美意識",
      "静かな責任感"
    ],
    "summary": "小さな体の中に驚くほど繊細な美しさと一途な責任感を宿し、大切な絆を丁寧に守り抜く海辺の紳士・淑女を持つタツノオトシゴ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。穏やかなアマモの海中林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「細やかな一途さ」を軸に、小さな体の中に驚くほど繊細な美しさと一途な責任感を宿し、大切な絆を丁寧に守り抜く海辺の紳士・淑女を自然と体現できる魅力",
      "「繊細な美意識」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな責任感」を活かした、タツノオトシゴならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "浮気とは無縁の深い一途さ。朝の挨拶や小さな記念日をいつまでも大切に抱きしめる。タツノオトシゴらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "精密クラフト・編集・育児や教育支援・デザインなど丁寧な愛着が光る仕事。自分らしいリズムと「細やかな一途さ」が活きる舞台で大きく花開きます。",
    "secretCharm": "控えめで不思議な姿の奥に、大切なものを自分の手で育て上げる強い優しさを秘めている。",
    "vector": {
      "O": 64,
      "C": 84,
      "E": 19,
      "A": 86,
      "N": 63
    },
    "artPromptSubject": "delicate golden Seahorse curling its tail around lace-like seagrass fronds and tiny pearl blossoms"
  },
  {
    "id": "narwhal",
    "plateNumber": "Plate No. 65",
    "realm": "waters",
    "name": "イッカク",
    "englishName": "Narwhal",
    "latinName": "Monodon Stella",
    "epithet": "氷海の角をもつ夢想家",
    "catchphrase": "まるで神話から抜け出したような唯一無二の視点と発想を持ち、誰も見たことのない海図を描く孤高の夢想家。氷星花と銀藻の気配を纏う「氷海の角をもつ夢想家」",
    "botanicalPair": "氷星花と銀藻",
    "habitat": "オーロラ映す極北の海",
    "accentColor": "#4F6B88",
    "softTint": "#EBF0F5",
    "imagePath": "./assets/animals/narwhal.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "神話的な独創",
      "静かな探究心",
      "誇り高き個性"
    ],
    "summary": "まるで神話から抜け出したような唯一無二の視点と発想を持ち、誰も見たことのない海図を描く孤高の夢想家を持つイッカク。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。オーロラ映す極北の海に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「神話的な独創」を軸に、まるで神話から抜け出したような唯一無二の視点と発想を持ち、誰も見たことのない海図を描く孤高の夢想家を自然と体現できる魅力",
      "「静かな探究心」によって、周囲に独自の価値や安心感をもたらす力",
      "「誇り高き個性」を活かした、イッカクならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "普通じゃない感性を面白がってくれる相手と、世界にふたりだけの物語を紡ぐ恋。イッカクらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "先端研究・SFやファンタジー創作・独自ブランド・コンセプト設計で唯一無二の輝き。自分らしいリズムと「神話的な独創」が活きる舞台で大きく花開きます。",
    "secretCharm": "ミステリアスに見えて、仲間と群れるときは意外と穏やかで親しみやすい一面。",
    "vector": {
      "O": 91,
      "C": 51,
      "E": 26,
      "A": 50,
      "N": 45
    },
    "artPromptSubject": "mystical Narwhal with spiraled ivory tusk swimming gently amidst silver frost stars and Arctic sea flora"
  },
  {
    "id": "beluga",
    "plateNumber": "Plate No. 66",
    "realm": "waters",
    "name": "ベルーガ",
    "englishName": "Beluga Whale",
    "latinName": "Delphinapterus Alba",
    "epithet": "氷海の優しい歌い手",
    "catchphrase": "「海のカナリア」のように豊かな表現力と温かな笑顔で、冷たい空気さえ優しく溶かしてしまう調和の歌い手。白い氷花と淡青の波の気配を纏う「氷海の優しい歌い手」",
    "botanicalPair": "白い氷花と淡青の波",
    "habitat": "光透ける白銀の入江",
    "accentColor": "#6C8AA0",
    "softTint": "#EEF3F7",
    "imagePath": "./assets/animals/beluga.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "澄んだ共感力",
      "温かなユーモア",
      "柔らかい社交"
    ],
    "summary": "「海のカナリア」のように豊かな表現力と温かな笑顔で、冷たい空気さえ優しく溶かしてしまう調和の歌い手を持つベルーガ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。光透ける白銀の入江に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「澄んだ共感力」を軸に、「海のカナリア」のように豊かな表現力と温かな笑顔で、冷たい空気さえ優しく溶かしてしまう調和の歌い手を自然と体現できる魅力",
      "「温かなユーモア」によって、周囲に独自の価値や安心感をもたらす力",
      "「柔らかい社交」を活かした、ベルーガならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "相手を笑顔にするのが大好き。言葉でも仕草でもたっぷりの優しさを届けてくれる。ベルーガらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "対話支援・音楽・広報・教育など人の心に寄り添い場を明るくするフィールド。自分らしいリズムと「澄んだ共感力」が活きる舞台で大きく花開きます。",
    "secretCharm": "いつもニコニコ優しいのに、相手の心の奥の悲しみをそっと見抜いてくれる繊細さ。",
    "vector": {
      "O": 71,
      "C": 52,
      "E": 79,
      "A": 92,
      "N": 37
    },
    "artPromptSubject": "smiling snowy-white Beluga Whale surrounded by pale frost blossoms and translucent turquoise watercolor waves"
  },
  {
    "id": "beaver",
    "plateNumber": "Plate No. 67",
    "realm": "waters",
    "name": "ビーバー",
    "englishName": "Beaver",
    "latinName": "Castor Architecta",
    "epithet": "清流の堅実な建築家",
    "catchphrase": "小さな枝を一本ずつ積み上げて立派なダムを築くように、地道な努力と工夫で確かな仕組みを創り上げる建築家。白樺の小枝と河原の葦の気配を纏う「清流の堅実な建築家」",
    "botanicalPair": "白樺の小枝と河原の葦",
    "habitat": "澄んだ森のせせらぎ",
    "accentColor": "#7D5B3E",
    "softTint": "#F4EDE6",
    "imagePath": "./assets/animals/beaver.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "確かな設計力",
      "コツコツ築く才能",
      "暮らしを守る力"
    ],
    "summary": "小さな枝を一本ずつ積み上げて立派なダムを築くように、地道な努力と工夫で確かな仕組みを創り上げる建築家を持つビーバー。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。澄んだ森のせせらぎに息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「確かな設計力」を軸に、小さな枝を一本ずつ積み上げて立派なダムを築くように、地道な努力と工夫で確かな仕組みを創り上げる建築家を自然と体現できる魅力",
      "「コツコツ築く才能」によって、周囲に独自の価値や安心感をもたらす力",
      "「暮らしを守る力」を活かした、ビーバーならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "言葉より行動で安心を築くタイプ。暮らしやすさと将来の安心を一緒に丁寧に整えてくれる。ビーバーらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "システム設計・建築・業務改善・プロジェクト構築などゼロから堅牢な基盤を作る仕事。自分らしいリズムと「確かな設計力」が活きる舞台で大きく花開きます。",
    "secretCharm": "働き者で実直なのに、完成した居場所で家族と寛ぐときに一番幸せそうな顔を見せるところ。",
    "vector": {
      "O": 44,
      "C": 92,
      "E": 44,
      "A": 64,
      "N": 29
    },
    "artPromptSubject": "industrious warm-eyed Beaver beside birch twigs, river reeds, and woodland buttercups"
  },
  {
    "id": "snow-leopard",
    "plateNumber": "Plate No. 68",
    "realm": "alpine",
    "name": "ユキヒョウ",
    "englishName": "Snow Leopard",
    "latinName": "Panthera Nivis",
    "epithet": "白銀の嶺の静かな貴公子",
    "catchphrase": "誰にも媚びず、澄んだ高山の空気の中で自分だけの美学としなやかな実力を磨き続ける気高き孤高の豹。エーデルワイスと銀松の気配を纏う「白銀の嶺の静かな貴公子」",
    "botanicalPair": "エーデルワイスと銀松",
    "habitat": "雲上の雪嶺と岩稜",
    "accentColor": "#5B6E75",
    "softTint": "#ECF0F2",
    "imagePath": "./assets/animals/snow-leopard.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "気高い孤高",
      "しなやかな強さ",
      "凛とした美意識"
    ],
    "summary": "誰にも媚びず、澄んだ高山の空気の中で自分だけの美学としなやかな実力を磨き続ける気高き孤高の豹を持つユキヒョウ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。雲上の雪嶺と岩稜に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「気高い孤高」を軸に、誰にも媚びず、澄んだ高山の空気の中で自分だけの美学としなやかな実力を磨き続ける気高き孤高の豹を自然と体現できる魅力",
      "「しなやかな強さ」によって、周囲に独自の価値や安心感をもたらす力",
      "「凛とした美意識」を活かした、ユキヒョウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "安易に心を開かないが、ひとたび認め合った相手には静かで深い誇りある愛を捧げる。ユキヒョウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "高度な専門職・アート・建築・独立研究など静かな集中と洗練が求められる領域。自分らしいリズムと「気高い孤高」が活きる舞台で大きく花開きます。",
    "secretCharm": "クールで神秘的なのに、ふとした瞬間に長い尻尾をくわえるような無邪気な愛嬌を覗かせるところ。",
    "vector": {
      "O": 75,
      "C": 67,
      "E": 10,
      "A": 35,
      "N": 26
    },
    "artPromptSubject": "graceful Snow Leopard with silver-spotted coat and pale blue-grey eyes framed by white edelweiss blossoms"
  },
  {
    "id": "arctic-fox",
    "plateNumber": "Plate No. 69",
    "realm": "alpine",
    "name": "ホッキョクギツネ",
    "englishName": "Arctic Fox",
    "latinName": "Vulpes Lagopus",
    "epithet": "銀世界のしなやかな知恵者",
    "catchphrase": "季節に合わせて毛色を変えるように、どんな環境の変化にもしなやかな知恵と愛嬌で適応する雪原の賢者。雪割草と銀葉苔の気配を纏う「銀世界のしなやかな知恵者」",
    "botanicalPair": "雪割草と銀葉苔",
    "habitat": "オーロラ揺らぐ白銀の丘",
    "accentColor": "#6C828C",
    "softTint": "#EEF2F4",
    "imagePath": "./assets/animals/arctic-fox.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "鮮やかな適応力",
      "澄んだ機転",
      "愛らしい芯"
    ],
    "summary": "季節に合わせて毛色を変えるように、どんな環境の変化にもしなやかな知恵と愛嬌で適応する雪原の賢者を持つホッキョクギツネ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。オーロラ揺らぐ白銀の丘に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「鮮やかな適応力」を軸に、季節に合わせて毛色を変えるように、どんな環境の変化にもしなやかな知恵と愛嬌で適応する雪原の賢者を自然と体現できる魅力",
      "「澄んだ機転」によって、周囲に独自の価値や安心感をもたらす力",
      "「愛らしい芯」を活かした、ホッキョクギツネならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "さっぱりした知性と可愛らしさのバランスが絶妙。自然体で支え合える関係に惹かれる。ホッキョクギツネらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "リサーチ・企画・UI/UX・柔軟な問題解決など変化を読み解くスピード感が活きる場。自分らしいリズムと「鮮やかな適応力」が活きる舞台で大きく花開きます。",
    "secretCharm": "凛として賢そうなのに、雪の中にぴょんと飛び込むようなお茶目な一面があるところ。",
    "vector": {
      "O": 77,
      "C": 58,
      "E": 45,
      "A": 55,
      "N": 47
    },
    "artPromptSubject": "fluffy snowy-white Arctic Fox curled gently amidst pale winter hepatica flowers and silver lichen"
  },
  {
    "id": "polar-bear",
    "plateNumber": "Plate No. 70",
    "realm": "alpine",
    "name": "ホッキョクグマ",
    "englishName": "Polar Bear",
    "latinName": "Ursus Polaris",
    "epithet": "氷原の静かなる王者",
    "catchphrase": "白い雪原にどっしりと佇み、長い冬を耐え抜く圧倒的な忍耐力と静かな威厳を備えた氷原の王者。北極ポピーと氷晶の気配を纏う「氷原の静かなる王者」",
    "botanicalPair": "北極ポピーと氷晶",
    "habitat": "果てなき白銀の氷原",
    "accentColor": "#5B7482",
    "softTint": "#ECF1F4",
    "imagePath": "./assets/animals/polar-bear.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "静かな大器",
      "圧倒的持久力",
      "秘めた情熱"
    ],
    "summary": "白い雪原にどっしりと佇み、長い冬を耐え抜く圧倒的な忍耐力と静かな威厳を備えた氷原の王者を持つホッキョクグマ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。果てなき白銀の氷原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「静かな大器」を軸に、白い雪原にどっしりと佇み、長い冬を耐え抜く圧倒的な忍耐力と静かな威厳を備えた氷原の王者を自然と体現できる魅力",
      "「圧倒的持久力」によって、周囲に独自の価値や安心感をもたらす力",
      "「秘めた情熱」を活かした、ホッキョクグマならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "口数は少なくても、一度愛した人をどんな寒風からも守り抜く圧倒的な頼もしさ。ホッキョクグマらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "大規模開発・経営基盤・研究・専門技術など長期戦でブレない胆力が試される場。自分らしいリズムと「静かな大器」が活きる舞台で大きく花開きます。",
    "secretCharm": "大きく堂々としているのに、丸い耳や穏やかな寝顔のようにふっと緩む可愛らしい素顔。",
    "vector": {
      "O": 41,
      "C": 71,
      "E": 23,
      "A": 37,
      "N": 15
    },
    "artPromptSubject": "majestic Polar Bear in serene portrait framed by pale golden Arctic poppies and frost crystals"
  },
  {
    "id": "timber-wolf",
    "plateNumber": "Plate No. 71",
    "realm": "alpine",
    "name": "シンリンオオカミ",
    "englishName": "Timber Wolf",
    "latinName": "Canis Lupus",
    "epithet": "月夜に連帯する誇り高き導き手",
    "catchphrase": "一匹狼の自立心と、仲間への揺るぎない忠誠心を併せ持つ、誇り高く義理堅い森のリーダー。銀トウヒと月夜のアネモネの気配を纏う「月夜に連帯する誇り高き導き手」",
    "botanicalPair": "銀トウヒと月夜のアネモネ",
    "habitat": "月明かり照らす針葉樹の嶺",
    "accentColor": "#465863",
    "softTint": "#EAEFF2",
    "imagePath": "./assets/animals/timber-wolf.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "深い忠誠心",
      "研ぎ澄まされた直観",
      "群れを守る誇り"
    ],
    "summary": "一匹狼の自立心と、仲間への揺るぎない忠誠心を併せ持つ、誇り高く義理堅い森のリーダーを持つシンリンオオカミ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。月明かり照らす針葉樹の嶺に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「深い忠誠心」を軸に、一匹狼の自立心と、仲間への揺るぎない忠誠心を併せ持つ、誇り高く義理堅い森のリーダーを自然と体現できる魅力",
      "「研ぎ澄まされた直観」によって、周囲に独自の価値や安心感をもたらす力",
      "「群れを守る誇り」を活かした、シンリンオオカミならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "軽薄な関係を好まず、魂の深い部分で信頼し合える「一生の相棒」のような愛を貫く。シンリンオオカミらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "チームリーダー・危機管理・専門組織・スポーツなど信頼と連携で頂点を目指す場。自分らしいリズムと「深い忠誠心」が活きる舞台で大きく花開きます。",
    "secretCharm": "孤高で厳しそうに見えて、自分が認めた仲間や家族には驚くほど温かく献身的なところ。",
    "vector": {
      "O": 67,
      "C": 81,
      "E": 49,
      "A": 53,
      "N": 41
    },
    "artPromptSubject": "noble silver-grey Timber Wolf portrait framed by spruce boughs, white anemones, and a crescent moon"
  },
  {
    "id": "reindeer",
    "plateNumber": "Plate No. 72",
    "realm": "alpine",
    "name": "トナカイ",
    "englishName": "Reindeer",
    "latinName": "Rangifer Borealis",
    "epithet": "星夜を駆ける頼れる案内人",
    "catchphrase": "どんな雪道でも仲間と歩調を合わせ、大切な贈り物と希望を目的地まで確実に届ける誠実な案内人。ヒイラギとヤドリギの気配を纏う「星夜を駆ける頼れる案内人」",
    "botanicalPair": "ヒイラギとヤドリギ",
    "habitat": "星屑きらめく北の森",
    "accentColor": "#7D5C43",
    "softTint": "#F4EDE7",
    "imagePath": "./assets/animals/reindeer.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "誠実な伴走力",
      "長距離の粘り強さ",
      "温かな奉仕心"
    ],
    "summary": "どんな雪道でも仲間と歩調を合わせ、大切な贈り物と希望を目的地まで確実に届ける誠実な案内人を持つトナカイ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。星屑きらめく北の森に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「誠実な伴走力」を軸に、どんな雪道でも仲間と歩調を合わせ、大切な贈り物と希望を目的地まで確実に届ける誠実な案内人を自然と体現できる魅力",
      "「長距離の粘り強さ」によって、周囲に独自の価値や安心感をもたらす力",
      "「温かな奉仕心」を活かした、トナカイならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "派手な駆け引きより、記念日や日常の約束をコツコツ積み上げる温かな愛情を注ぐ。トナカイらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "物流・プロジェクト推進・カスタマーサポート・イベント運営など誰かの笑顔を届ける仕事。自分らしいリズムと「誠実な伴走力」が活きる舞台で大きく花開きます。",
    "secretCharm": "いつもみんなの先頭で頑張っているけれど、ひと声「ありがとう」と言われるだけで疲れが吹き飛ぶ純粋さ。",
    "vector": {
      "O": 44,
      "C": 84,
      "E": 63,
      "A": 79,
      "N": 36
    },
    "artPromptSubject": "noble Reindeer with velvet antlers framed by holly berries, mistletoe sprigs, and golden winter stars"
  },
  {
    "id": "arctic-hare",
    "plateNumber": "Plate No. 73",
    "realm": "alpine",
    "name": "ホッキョクウサギ",
    "englishName": "Arctic Hare",
    "latinName": "Lepus Arcticus",
    "epithet": "雪原を駆ける純白の瞬発力",
    "catchphrase": "普段は雪に溶け込むように静かで繊細なのに、ここぞの瞬間には誰より速く駆け抜ける純白のランナー。スノードロップと白い苔の気配を纏う「雪原を駆ける純白の瞬発力」",
    "botanicalPair": "スノードロップと白い苔",
    "habitat": "朝日きらめく白銀の原野",
    "accentColor": "#7A8994",
    "softTint": "#EFF2F5",
    "imagePath": "./assets/animals/arctic-hare.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "繊細な警戒眼",
      "驚きの瞬発力",
      "純粋な軽やかさ"
    ],
    "summary": "普段は雪に溶け込むように静かで繊細なのに、ここぞの瞬間には誰より速く駆け抜ける純白のランナーを持つホッキョクウサギ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。朝日きらめく白銀の原野に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「繊細な警戒眼」を軸に、普段は雪に溶け込むように静かで繊細なのに、ここぞの瞬間には誰より速く駆け抜ける純白のランナーを自然と体現できる魅力",
      "「驚きの瞬発力」によって、周囲に独自の価値や安心感をもたらす力",
      "「純粋な軽やかさ」を活かした、ホッキョクウサギならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "少しずつ心の距離を縮めたい慎重派。安心できると素直で可憐な優しさが花開く。ホッキョクウサギらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "編集・校閲・細やかな分析・素早い実務など繊細な気づきと瞬発力が活きる場。自分らしいリズムと「繊細な警戒眼」が活きる舞台で大きく花開きます。",
    "secretCharm": "おとなしく見えて、実はいざというときの身のこなしと判断の速さに周囲が驚かされるところ。",
    "vector": {
      "O": 55,
      "C": 49,
      "E": 33,
      "A": 73,
      "N": 75
    },
    "artPromptSubject": "pure-white Arctic Hare with black-tipped ears framed by nodding snowdrop flowers and silver frost moss"
  },
  {
    "id": "yak",
    "plateNumber": "Plate No. 74",
    "realm": "alpine",
    "name": "ヤク",
    "englishName": "Alpine Yak",
    "latinName": "Bos Grunniens",
    "epithet": "高山を支える不屈の大地",
    "catchphrase": "空気の薄い高地でも黙々と重い荷を運び続けるように、逆境ほど真価を発揮する不屈の縁の下の力持ち。高山リンドウと乾燥草の気配を纏う「高山を支える不屈の大地」",
    "botanicalPair": "高山リンドウと乾燥草",
    "habitat": "雲より高いチベットの草原",
    "accentColor": "#5D4B42",
    "softTint": "#F1ECEA",
    "imagePath": "./assets/animals/yak.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "不屈のタフさ",
      "寡黙な貢献",
      "動じぬ精神"
    ],
    "summary": "空気の薄い高地でも黙々と重い荷を運び続けるように、逆境ほど真価を発揮する不屈の縁の下の力持ちを持つヤク。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。雲より高いチベットの草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「不屈のタフさ」を軸に、空気の薄い高地でも黙々と重い荷を運び続けるように、逆境ほど真価を発揮する不屈の縁の下の力持ちを自然と体現できる魅力",
      "「寡黙な貢献」によって、周囲に独自の価値や安心感をもたらす力",
      "「動じぬ精神」を活かした、ヤクならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "不器用でも嘘がない。言葉より何十年も変わらない行動と安心感でパートナーを支え続ける。ヤクらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "インフラ・農業・製造・長期プロジェクトの土台づくりなど粘り強さが尊ばれる仕事。自分らしいリズムと「不屈のタフさ」が活きる舞台で大きく花開きます。",
    "secretCharm": "無骨に見えて、実は長い毛並みの奥にとても穏やかで優しい瞳を宿しているところ。",
    "vector": {
      "O": 30,
      "C": 88,
      "E": 16,
      "A": 59,
      "N": 10
    },
    "artPromptSubject": "dignified shaggy Alpine Yak framed by deep indigo mountain gentians and golden highland grasses"
  },
  {
    "id": "alpine-marmot",
    "plateNumber": "Plate No. 75",
    "realm": "alpine",
    "name": "アルプスマーモット",
    "englishName": "Alpine Marmot",
    "latinName": "Marmota Alpina",
    "epithet": "陽だまり岩場の慎重な見守り役",
    "catchphrase": "仲間のために危険をいち早く知らせ、季節の恵みを大切に蓄える、慎重で心優しい山の暮らし手。アルプス野菊とタイムの気配を纏う「陽だまり岩場の慎重な見守り役」",
    "botanicalPair": "アルプス野菊とタイム",
    "habitat": "花咲く高山の陽だまり岩場",
    "accentColor": "#9A744C",
    "softTint": "#F5EFE7",
    "imagePath": "./assets/animals/alpine-marmot.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "丁寧なリスク察知",
      "仲間思いの温かさ",
      "暮らしの調和"
    ],
    "summary": "仲間のために危険をいち早く知らせ、季節の恵みを大切に蓄える、慎重で心優しい山の暮らし手を持つアルプスマーモット。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。花咲く高山の陽だまり岩場に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「丁寧なリスク察知」を軸に、仲間のために危険をいち早く知らせ、季節の恵みを大切に蓄える、慎重で心優しい山の暮らし手を自然と体現できる魅力",
      "「仲間思いの温かさ」によって、周囲に独自の価値や安心感をもたらす力",
      "「暮らしの調和」を活かした、アルプスマーモットならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "相手の不安を先回りして取り除いてくれる、温かくて堅実な安心感あふれるパートナー。アルプスマーモットらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "品質保証・総務・防災・丁寧な顧客対応など安心と段取りを守るポジション。自分らしいリズムと「丁寧なリスク察知」が活きる舞台で大きく花開きます。",
    "secretCharm": "しっかり備えて冬眠を楽しむように、頑張ったあとの休息を心から堪能する愛らしさ。",
    "vector": {
      "O": 33,
      "C": 76,
      "E": 53,
      "A": 81,
      "N": 64
    },
    "artPromptSubject": "charming Alpine Marmot resting on a sunlit mossy rock surrounded by alpine daisies and wild thyme"
  },
  {
    "id": "mountain-goat",
    "plateNumber": "Plate No. 76",
    "realm": "alpine",
    "name": "シロイワヤギ",
    "englishName": "Mountain Goat",
    "latinName": "Oreamnos Rupes",
    "epithet": "断崖を歩む不動の登攀者",
    "catchphrase": "誰もが足元をすくませる険しい断崖でも、確かな足取りで一歩ずつ頂へ登りつめる不動のチャレンジャー。イワカガミと高山シダの気配を纏う「断崖を歩む不動の登攀者」",
    "botanicalPair": "イワカガミと高山シダ",
    "habitat": "切り立つ白銀の岩壁",
    "accentColor": "#68787D",
    "softTint": "#EEF1F2",
    "imagePath": "./assets/animals/mountain-goat.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "驚異のバランス",
      "孤高の集中力",
      "恐れぬ一歩"
    ],
    "summary": "誰もが足元をすくませる険しい断崖でも、確かな足取りで一歩ずつ頂へ登りつめる不動のチャレンジャーを持つシロイワヤギ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。切り立つ白銀の岩壁に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「驚異のバランス」を軸に、誰もが足元をすくませる険しい断崖でも、確かな足取りで一歩ずつ頂へ登りつめる不動のチャレンジャーを自然と体現できる魅力",
      "「孤高の集中力」によって、周囲に独自の価値や安心感をもたらす力",
      "「恐れぬ一歩」を活かした、シロイワヤギならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "自立した関係を好み、お互いに自分の足で立ちながら静かに背中を預け合える愛を築く。シロイワヤギらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "高度専門職・研究・困難な課題解決・登山やフィールドワークなど確かな足腰が活きる場。自分らしいリズムと「驚異のバランス」が活きる舞台で大きく花開きます。",
    "secretCharm": "孤高でストイックに見えて、頂上から眺める景色を大切な人と分かち合いたいロマンを持つ。",
    "vector": {
      "O": 52,
      "C": 88,
      "E": 12,
      "A": 27,
      "N": 10
    },
    "artPromptSubject": "poised white Mountain Goat standing calmly on a mossy alpine ledge framed by pink rock bells and ferns"
  },
  {
    "id": "snow-monkey",
    "plateNumber": "Plate No. 77",
    "realm": "alpine",
    "name": "ニホンザル",
    "englishName": "Japanese Macaque",
    "latinName": "Macaca Calida",
    "epithet": "雪見温泉の知恵と絆",
    "catchphrase": "厳しい冬の中でも知恵を出し合って温かな居場所を見つけ、仲間と肩を寄せ合って楽しむ人間味あふれる知恵者。紅南天と湯気の松枝の気配を纏う「雪見温泉の知恵と絆」",
    "botanicalPair": "紅南天と湯気の松枝",
    "habitat": "雪舞う山あいの温泉郷",
    "accentColor": "#9E6354",
    "softTint": "#F6ECE9",
    "imagePath": "./assets/animals/snow-monkey.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "豊かな社会知",
      "仲間との深い絆",
      "機転と愛嬌"
    ],
    "summary": "厳しい冬の中でも知恵を出し合って温かな居場所を見つけ、仲間と肩を寄せ合って楽しむ人間味あふれる知恵者を持つニホンザル。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。雪舞う山あいの温泉郷に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「豊かな社会知」を軸に、厳しい冬の中でも知恵を出し合って温かな居場所を見つけ、仲間と肩を寄せ合って楽しむ人間味あふれる知恵者を自然と体現できる魅力",
      "「仲間との深い絆」によって、周囲に独自の価値や安心感をもたらす力",
      "「機転と愛嬌」を活かした、ニホンザルならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "感情豊かで面倒見がよく、一緒に季節の移ろいや美味しい時間を笑い合える温かな恋。ニホンザルらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "チームリーダー・企画・地域づくり・接客など人間関係の機微と機転が活きる仕事。自分らしいリズムと「豊かな社会知」が活きる舞台で大きく花開きます。",
    "secretCharm": "賢くてしたたかに見えて、温かいお風呂に目を細めるような素直で可愛い素顔。",
    "vector": {
      "O": 58,
      "C": 46,
      "E": 74,
      "A": 67,
      "N": 60
    },
    "artPromptSubject": "expressive Japanese Snow Monkey warming peacefully beside red nandina berries and frosted pine needles"
  },
  {
    "id": "ermine",
    "plateNumber": "Plate No. 78",
    "realm": "alpine",
    "name": "オコジョ",
    "englishName": "Stoat (Ermine)",
    "latinName": "Mustela Nivalis",
    "epithet": "雪原にきらめく小さな騎士",
    "catchphrase": "可憐で小さな姿からは想像できないほど果敢で俊敏、自分の美学と誇りを貫く小さな白銀の騎士。コケモモと白雪の枝の気配を纏う「雪原にきらめく小さな騎士」",
    "botanicalPair": "コケモモと白雪の枝",
    "habitat": "霧氷輝く高山の岩場",
    "accentColor": "#8B6E5C",
    "softTint": "#F4EFEA",
    "imagePath": "./assets/animals/ermine.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "愛嬌と果敢さ",
      "俊敏な知略",
      "誇り高き純白"
    ],
    "summary": "可憐で小さな姿からは想像できないほど果敢で俊敏、自分の美学と誇りを貫く小さな白銀の騎士を持つオコジョ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。霧氷輝く高山の岩場に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「愛嬌と果敢さ」を軸に、可憐で小さな姿からは想像できないほど果敢で俊敏、自分の美学と誇りを貫く小さな白銀の騎士を自然と体現できる魅力",
      "「俊敏な知略」によって、周囲に独自の価値や安心感をもたらす力",
      "「誇り高き純白」を活かした、オコジョならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "可愛らしさとサバサバしたカッコよさの二面性が魅力。刺激的でテンポの良い関係が好き。オコジョらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "クリエイティブ・起業・スピード交渉・デザインなど機転と度胸が光るフィールド。自分らしいリズムと「愛嬌と果敢さ」が活きる舞台で大きく花開きます。",
    "secretCharm": "凛々しく動き回っているのに、ふと立ち止まって首をかしげる仕草がたまらなく愛らしい。",
    "vector": {
      "O": 65,
      "C": 63,
      "E": 55,
      "A": 33,
      "N": 42
    },
    "artPromptSubject": "spirited white winter Ermine peeking curiously amidst red lingonberries and frosted alpine twigs"
  },
  {
    "id": "pallas-cat",
    "plateNumber": "Plate No. 79",
    "realm": "alpine",
    "name": "マヌルネコ",
    "englishName": "Pallas's Cat",
    "latinName": "Otocolobus Gravis",
    "epithet": "もふもふの哲学的な孤高者",
    "catchphrase": "群れず媚びず、豊かな毛並みとじっと見据える瞳で世の中の茶番を静かに見抜く、愛すべき孤高の哲学者。岩ツツジと乾いた草穂の気配を纏う「もふもふの哲学的な孤高者」",
    "botanicalPair": "岩ツツジと乾いた草穂",
    "habitat": "風渡る中央アジアの岩原",
    "accentColor": "#7A7368",
    "softTint": "#F2F0EC",
    "imagePath": "./assets/animals/pallas-cat.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "独自のペース",
      "鋭い本質眼",
      "愛嬌ある無表情"
    ],
    "summary": "群れず媚びず、豊かな毛並みとじっと見据える瞳で世の中の茶番を静かに見抜く、愛すべき孤高の哲学者を持つマヌルネコ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。風渡る中央アジアの岩原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「独自のペース」を軸に、群れず媚びず、豊かな毛並みとじっと見据える瞳で世の中の茶番を静かに見抜く、愛すべき孤高の哲学者を自然と体現できる魅力",
      "「鋭い本質眼」によって、周囲に独自の価値や安心感をもたらす力",
      "「愛嬌ある無表情」を活かした、マヌルネコならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "干渉されすぎるのは苦手だが、同じ空間でそっと寄り添うツンデレ気味の深い愛情を持つ。マヌルネコらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "評論・研究・エンジニアリング・個人創作など自分のペースで本質を掘る仕事。自分らしいリズムと「独自のペース」が活きる舞台で大きく花開きます。",
    "secretCharm": "ぶすっと不機嫌そうに見える顔の裏側に、実はもふもふで愛嬌たっぷりのユーモアを隠している。",
    "vector": {
      "O": 64,
      "C": 44,
      "E": 12,
      "A": 28,
      "N": 30
    },
    "artPromptSubject": "fluffy expressive Pallas's Cat with round ears and golden eyes framed by dry highland grass and alpine blooms"
  },
  {
    "id": "wolverine",
    "plateNumber": "Plate No. 80",
    "realm": "alpine",
    "name": "クズリ",
    "englishName": "Wolverine",
    "latinName": "Gulo Invictus",
    "epithet": "北の果ての不屈の開拓者",
    "catchphrase": "どれほど大きな壁が立ちはだかっても決して引き下がらず、独力で道を切り拓く不屈のサバイバー。クロマメノキと黒松の気配を纏う「北の果ての不屈の開拓者」",
    "botanicalPair": "クロマメノキと黒松",
    "habitat": "雪深いタイガの密林",
    "accentColor": "#634A3C",
    "softTint": "#F2ECE8",
    "imagePath": "./assets/animals/wolverine.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "圧倒的な粘り",
      "恐れぬ独立心",
      "逆境での強さ"
    ],
    "summary": "どれほど大きな壁が立ちはだかっても決して引き下がらず、独力で道を切り拓く不屈のサバイバーを持つクズリ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。雪深いタイガの密林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「圧倒的な粘り」を軸に、どれほど大きな壁が立ちはだかっても決して引き下がらず、独力で道を切り拓く不屈のサバイバーを自然と体現できる魅力",
      "「恐れぬ独立心」によって、周囲に独自の価値や安心感をもたらす力",
      "「逆境での強さ」を活かした、クズリならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "飾らない本音の付き合いを求め、一度味方と認めた相手はどんな困難からも守り抜く。クズリらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "ターンアラウンド・難関突破プロジェクト・独立事業など不屈の胆力が試される領域。自分らしいリズムと「圧倒的な粘り」が活きる舞台で大きく花開きます。",
    "secretCharm": "一見近寄りがたい一匹狼なのに、実は家族や自分の領域に対してとても律儀でまっすぐ。",
    "vector": {
      "O": 50,
      "C": 73,
      "E": 39,
      "A": 18,
      "N": 27
    },
    "artPromptSubject": "fierce yet noble dark-furred Wolverine framed by Arctic bilberries and deep green taiga pine boughs"
  },
  {
    "id": "atlantic-puffin",
    "plateNumber": "Plate No. 81",
    "realm": "alpine",
    "name": "ニシツノメドリ",
    "englishName": "Atlantic Puffin",
    "latinName": "Fratercula Coloris",
    "epithet": "北の断崖の愛らしい道化師",
    "catchphrase": "ちょっぴりおどけた愛らしい佇まいと、毎年同じ巣へ戻る一途な誠実さを兼ね備えた北の海辺の人気者。海ピンクの花と苔岩の気配を纏う「北の断崖の愛らしい道化師」",
    "botanicalPair": "海ピンクの花と苔岩",
    "habitat": "潮風吹く北大西洋の断崖",
    "accentColor": "#C4623E",
    "softTint": "#FAF0EB",
    "imagePath": "./assets/animals/atlantic-puffin.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "愛嬌ある誠実",
      "彩りある個性",
      "一途な家庭愛"
    ],
    "summary": "ちょっぴりおどけた愛らしい佇まいと、毎年同じ巣へ戻る一途な誠実さを兼ね備えた北の海辺の人気者を持つニシツノメドリ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。潮風吹く北大西洋の断崖に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「愛嬌ある誠実」を軸に、ちょっぴりおどけた愛らしい佇まいと、毎年同じ巣へ戻る一途な誠実さを兼ね備えた北の海辺の人気者を自然と体現できる魅力",
      "「彩りある個性」によって、周囲に独自の価値や安心感をもたらす力",
      "「一途な家庭愛」を活かした、ニシツノメドリならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "ユーモアたっぷりで優しいのに、芯の部分はとても一途。二人だけの温かな巣を大切にする。ニシツノメドリらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "イラスト・広報・教育・コミュニティなど親しみやすさと堅実さが同時に活きる仕事。自分らしいリズムと「愛嬌ある誠実」が活きる舞台で大きく花開きます。",
    "secretCharm": "おっちょこちょいに見える愛嬌の裏で、実は荒海を潜り抜ける抜群の生活力を持つところ。",
    "vector": {
      "O": 66,
      "C": 69,
      "E": 70,
      "A": 79,
      "N": 45
    },
    "artPromptSubject": "charming Atlantic Puffin with colorful striped bill perched amidst pink sea thrift blossoms on mossy cliffs"
  },
  {
    "id": "muskox",
    "plateNumber": "Plate No. 82",
    "realm": "alpine",
    "name": "ジャコウウシ",
    "englishName": "Muskox",
    "latinName": "Ovibos Circulus",
    "epithet": "円陣を組む不動の守護壁",
    "catchphrase": "嵐が来れば仲間と背中を合わせて円陣を組み、大切な存在を最後まで守り抜く不動の守護者。北極ヤナギと地衣類の気配を纏う「円陣を組む不動の守護壁」",
    "botanicalPair": "北極ヤナギと地衣類",
    "habitat": "吹雪吹き抜けるツンドラの丘",
    "accentColor": "#5E5248",
    "softTint": "#F1EEEB",
    "imagePath": "./assets/animals/muskox.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "仲間を守る円陣",
      "泰然たる忍耐",
      "揺るがぬ信頼"
    ],
    "summary": "嵐が来れば仲間と背中を合わせて円陣を組み、大切な存在を最後まで守り抜く不動の守護者を持つジャコウウシ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。吹雪吹き抜けるツンドラの丘に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「仲間を守る円陣」を軸に、嵐が来れば仲間と背中を合わせて円陣を組み、大切な存在を最後まで守り抜く不動の守護者を自然と体現できる魅力",
      "「泰然たる忍耐」によって、周囲に独自の価値や安心感をもたらす力",
      "「揺るがぬ信頼」を活かした、ジャコウウシならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "派手なロマンスより、人生の嵐を一緒に乗り越えられる揺るぎない信頼と誠実さを重んじる。ジャコウウシらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "セキュリティ・防災・組織の守り・長期管理など絶対に崩れてはならない基盤を支える仕事。自分らしいリズムと「仲間を守る円陣」が活きる舞台で大きく花開きます。",
    "secretCharm": "厳めしい角の奥に宿る、弱いものを中央に守ってあげる驚くほど優しい気遣い。",
    "vector": {
      "O": 26,
      "C": 90,
      "E": 34,
      "A": 76,
      "N": 18
    },
    "artPromptSubject": "steadfast long-haired Muskox framed by hardy Arctic willow catkins and soft golden tundra lichen"
  },
  {
    "id": "rock-ptarmigan",
    "plateNumber": "Plate No. 83",
    "realm": "alpine",
    "name": "ライチョウ",
    "englishName": "Rock Ptarmigan",
    "latinName": "Lagopus Mutabilis",
    "epithet": "霧峰に寄り添う季節の守り鳥",
    "catchphrase": "季節とともに羽の色を移ろわせ、厳しい山の天候に逆らわず穏やかに寄り添い続ける優しい自然児。チングルマと高山苔の気配を纏う「霧峰に寄り添う季節の守り鳥」",
    "botanicalPair": "チングルマと高山苔",
    "habitat": "雲霧たなびく高山のお花畑",
    "accentColor": "#7C796E",
    "softTint": "#F3F2EE",
    "imagePath": "./assets/animals/rock-ptarmigan.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "自然体の調和",
      "繊細な順応",
      "静かな母性・優しさ"
    ],
    "summary": "季節とともに羽の色を移ろわせ、厳しい山の天候に逆らわず穏やかに寄り添い続ける優しい自然児を持つライチョウ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。雲霧たなびく高山のお花畑に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「自然体の調和」を軸に、季節とともに羽の色を移ろわせ、厳しい山の天候に逆らわず穏やかに寄り添い続ける優しい自然児を自然と体現できる魅力",
      "「繊細な順応」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな母性・優しさ」を活かした、ライチョウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "相手を無理に変えようとせず、季節の移ろいのように自然体で寄り添い合う温かな愛。ライチョウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "自然・教育・ケア・丁寧な運営など周囲と溶け合いながら安心を育むフィールド。自分らしいリズムと「自然体の調和」が活きる舞台で大きく花開きます。",
    "secretCharm": "普段はおっとり穏やかなのに、大切な存在を守るときは驚くほど堂々と前に立つ強さ。",
    "vector": {
      "O": 50,
      "C": 67,
      "E": 32,
      "A": 88,
      "N": 54
    },
    "artPromptSubject": "gentle white-and-speckled Rock Ptarmigan nestled amidst delicate alpine avens flowers and highland moss"
  },
  {
    "id": "serval",
    "plateNumber": "Plate No. 84",
    "realm": "mystic",
    "name": "サーバル",
    "englishName": "Serval",
    "latinName": "Leptailurus Saltus",
    "epithet": "黄昏草原のしなやかな跳躍者",
    "catchphrase": "背の高い草むらから空へしなやかに跳び上がるように、研ぎ澄まされた勘とスマートな機転で目標を掴む。黄金のグラスと野百合の気配を纏う「黄昏草原のしなやかな跳躍者」",
    "botanicalPair": "黄金のグラスと野百合",
    "habitat": "夕陽きらめく背高い草原",
    "accentColor": "#C48A3B",
    "softTint": "#FAF3E6",
    "imagePath": "./assets/animals/serval.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "抜群の跳躍感",
      "鋭敏な感覚",
      "優雅な俊敏さ"
    ],
    "summary": "背の高い草むらから空へしなやかに跳び上がるように、研ぎ澄まされた勘とスマートな機転で目標を掴むを持つサーバル。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。夕陽きらめく背高い草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「抜群の跳躍感」を軸に、背の高い草むらから空へしなやかに跳び上がるように、研ぎ澄まされた勘とスマートな機転で目標を掴むを自然と体現できる魅力",
      "「鋭敏な感覚」によって、周囲に独自の価値や安心感をもたらす力",
      "「優雅な俊敏さ」を活かした、サーバルならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "洗練された距離感と刺激のあるデートが好き。お互いの魅力を磨き合える関係にときめく。サーバルらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "ファッション・デザイン・スピード企画・スポーツなどセンスと瞬発力が光る領域。自分らしいリズムと「抜群の跳躍感」が活きる舞台で大きく花開きます。",
    "secretCharm": "モデルのようにスタイリッシュなのに、面白い音や動きにぴょんと反応してしまう無邪気さ。",
    "vector": {
      "O": 66,
      "C": 35,
      "E": 76,
      "A": 34,
      "N": 48
    },
    "artPromptSubject": "slender graceful Serval with tall ears and golden spotted coat framed by wild meadow lilies"
  },
  {
    "id": "jaguar",
    "plateNumber": "Plate No. 85",
    "realm": "mystic",
    "name": "ジャガー",
    "englishName": "Jaguar",
    "latinName": "Panthera Nox",
    "epithet": "密林の星を纏う孤高の王者",
    "catchphrase": "森も水も自在に支配する圧倒的な実力と静かな威厳を秘め、ここぞの場面で迷わず勝負を決める王者。パッションフラワーと暗緑の葉の気配を纏う「密林の星を纏う孤高の王者」",
    "botanicalPair": "パッションフラワーと暗緑の葉",
    "habitat": "月光差し込む深い密林",
    "accentColor": "#9A6732",
    "softTint": "#F6EFE5",
    "imagePath": "./assets/animals/jaguar.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "圧倒的カリスマ",
      "静かな決断力",
      "深遠な自信"
    ],
    "summary": "森も水も自在に支配する圧倒的な実力と静かな威厳を秘め、ここぞの場面で迷わず勝負を決める王者を持つジャガー。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。月光差し込む深い密林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「圧倒的カリスマ」を軸に、森も水も自在に支配する圧倒的な実力と静かな威厳を秘め、ここぞの場面で迷わず勝負を決める王者を自然と体現できる魅力",
      "「静かな決断力」によって、周囲に独自の価値や安心感をもたらす力",
      "「深遠な自信」を活かした、ジャガーならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "情熱的で一途。多くを語らずとも深い眼差しと行動力で相手を虜にする大人の魅力。ジャガーらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "経営・クリエイティブ統括・専門プロフェッショナルなど独自の実力で道を拓く場。自分らしいリズムと「圧倒的カリスマ」が活きる舞台で大きく花開きます。",
    "secretCharm": "圧倒的に強そうに見えて、実は静かな水辺でゆったり泳ぐような穏やかな一面を持つ。",
    "vector": {
      "O": 64,
      "C": 67,
      "E": 48,
      "A": 26,
      "N": 11
    },
    "artPromptSubject": "powerful golden-rosette Jaguar peering through lush emerald foliage and exotic passionflower blossoms"
  },
  {
    "id": "clouded-leopard",
    "plateNumber": "Plate No. 86",
    "realm": "mystic",
    "name": "ウンピョウ",
    "englishName": "Clouded Leopard",
    "latinName": "Neofelis Nebula",
    "epithet": "雲模様を纏う樹上の神秘",
    "catchphrase": "霧の樹冠を音もなく歩くように、人とは違う独自の視点とミステリアスな美意識を宿す孤高のアーティスト。白蘭と霧のシダの気配を纏う「雲模様を纏う樹上の神秘」",
    "botanicalPair": "白蘭と霧のシダ",
    "habitat": "雲霧たなびく熱帯の山林",
    "accentColor": "#756B5E",
    "softTint": "#F2F0EC",
    "imagePath": "./assets/animals/clouded-leopard.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "神秘的な美意識",
      "自在なバランス",
      "静かな独創"
    ],
    "summary": "霧の樹冠を音もなく歩くように、人とは違う独自の視点とミステリアスな美意識を宿す孤高のアーティストを持つウンピョウ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。雲霧たなびく熱帯の山林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「神秘的な美意識」を軸に、霧の樹冠を音もなく歩くように、人とは違う独自の視点とミステリアスな美意識を宿す孤高のアーティストを自然と体現できる魅力",
      "「自在なバランス」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな独創」を活かした、ウンピョウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "言葉少なでも空気感で通じ合える相手と、静かで濃密なふたりだけの世界を育む。ウンピョウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "写真・建築・ファッション・コンセプトアートなど余白と神秘性を操るクリエイティブ。自分らしいリズムと「神秘的な美意識」が活きる舞台で大きく花開きます。",
    "secretCharm": "ミステリアスで近寄りがたく見えて、実は繊細で美しいものに誰より心を揺さぶられる素顔。",
    "vector": {
      "O": 83,
      "C": 59,
      "E": 11,
      "A": 43,
      "N": 61
    },
    "artPromptSubject": "ethereal Clouded Leopard with cloud-patterned coat resting on a mossy branch with delicate white orchids"
  },
  {
    "id": "bengal-tiger",
    "plateNumber": "Plate No. 87",
    "realm": "mystic",
    "name": "ベンガルトラ",
    "englishName": "Bengal Tiger",
    "latinName": "Panthera Tigris",
    "epithet": "焔の縞を纏う情熱の開拓者",
    "catchphrase": "鮮烈な情熱と揺るぎない誇りを胸に秘め、自らの信念で時代を切り拓いていくカリスマ的チャレンジャー。ダリアと黄金竹の気配を纏う「焔の縞を纏う情熱の開拓者」",
    "botanicalPair": "ダリアと黄金竹",
    "habitat": "朝焼け差し込む竹林の奥",
    "accentColor": "#C25E2E",
    "softTint": "#FAF0E9",
    "imagePath": "./assets/animals/bengal-tiger.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "燃える情熱",
      "堂々たる信念",
      "鮮烈な突破力"
    ],
    "summary": "鮮烈な情熱と揺るぎない誇りを胸に秘め、自らの信念で時代を切り拓いていくカリスマ的チャレンジャーを持つベンガルトラ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。人との響き合いから温かな活力を生み出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。朝焼け差し込む竹林の奥に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「燃える情熱」を軸に、鮮烈な情熱と揺るぎない誇りを胸に秘め、自らの信念で時代を切り拓いていくカリスマ的チャレンジャーを自然と体現できる魅力",
      "「堂々たる信念」によって、周囲に独自の価値や安心感をもたらす力",
      "「鮮烈な突破力」を活かした、ベンガルトラならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "愛するときはとことん真っ直ぐでドラマチック。大切な人のために全力で世界を動かす。ベンガルトラらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "起業・プロデュース・舞台・リーダーシップなど強い意志と華が求められる舞台。自分らしいリズムと「燃える情熱」が活きる舞台で大きく花開きます。",
    "secretCharm": "燃えるような闘志の裏側に、心を許した相手の前でだけ見せる大きな猫のような甘え顔。",
    "vector": {
      "O": 62,
      "C": 74,
      "E": 78,
      "A": 26,
      "N": 34
    },
    "artPromptSubject": "magnificent Bengal Tiger framed by golden bamboo stalks and fiery botanical dahlia blossoms"
  },
  {
    "id": "giant-panda",
    "plateNumber": "Plate No. 88",
    "realm": "mystic",
    "name": "ジャイアントパンダ",
    "englishName": "Giant Panda",
    "latinName": "Ailuropoda Bambusa",
    "epithet": "竹林の愛されマイペース哲人",
    "catchphrase": "世界中の視線を集めながらも一切気負わず、お気に入りの竹をマイペースに味わう愛すべき平和の達人。青竹と白い椿の気配を纏う「竹林の愛されマイペース哲人」",
    "botanicalPair": "青竹と白い椿",
    "habitat": "霧静かな高山の竹林",
    "accentColor": "#3B4A42",
    "softTint": "#EBF0ED",
    "imagePath": "./assets/animals/giant-panda.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "憎めない愛嬌",
      "ブレないマイペース",
      "平和な存在感"
    ],
    "summary": "世界中の視線を集めながらも一切気負わず、お気に入りの竹をマイペースに味わう愛すべき平和の達人を持つジャイアントパンダ。確かな実感と地に足の着いた視点で物事を見極め、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。霧静かな高山の竹林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「憎めない愛嬌」を軸に、世界中の視線を集めながらも一切気負わず、お気に入りの竹をマイペースに味わう愛すべき平和の達人を自然と体現できる魅力",
      "「ブレないマイペース」によって、周囲に独自の価値や安心感をもたらす力",
      "「平和な存在感」を活かした、ジャイアントパンダならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "飾らない自然体の関係が一番。一緒に食べて笑って昼寝するだけで満ち足りる幸せをくれる。ジャイアントパンダらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "ブランドアンバサダー・広報・癒やし系クリエイティブなど存在そのものが場を和ませる役割。自分らしいリズムと「憎めない愛嬌」が活きる舞台で大きく花開きます。",
    "secretCharm": "のんびり丸い愛嬌の中に、実は好きなことへの揺るぎない頑固さを秘めている可愛さ。",
    "vector": {
      "O": 50,
      "C": 30,
      "E": 44,
      "A": 84,
      "N": 23
    },
    "artPromptSubject": "adorable Giant Panda sitting peacefully amidst fresh green bamboo shoots and white camellia blossoms"
  },
  {
    "id": "pangolin",
    "plateNumber": "Plate No. 89",
    "realm": "mystic",
    "name": "センザンコウ",
    "englishName": "Pangolin",
    "latinName": "Manis Squama",
    "epithet": "繊細な鱗の守り人",
    "catchphrase": "繊細な心を守るため最初はそっと丸くなるけれど、信頼した相手にはとびきり優しく誠実な奥ゆかしい魂。月見草と森のシダの気配を纏う「繊細な鱗の守り人」",
    "botanicalPair": "月見草と森のシダ",
    "habitat": "静かな夜の熱帯林",
    "accentColor": "#7A6552",
    "softTint": "#F3EFEA",
    "imagePath": "./assets/animals/pangolin.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "慎重な自己防衛",
      "奥ゆかしい優しさ",
      "静かな誠実"
    ],
    "summary": "繊細な心を守るため最初はそっと丸くなるけれど、信頼した相手にはとびきり優しく誠実な奥ゆかしい魂を持つセンザンコウ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。静かな夜の熱帯林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「慎重な自己防衛」を軸に、繊細な心を守るため最初はそっと丸くなるけれど、信頼した相手にはとびきり優しく誠実な奥ゆかしい魂を自然と体現できる魅力",
      "「奥ゆかしい優しさ」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな誠実」を活かした、センザンコウならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "急かされず大切に扱われることで少しずつ心を開き、かけがえのない深い絆を育む。センザンコウらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "セキュリティ・品質管理・丁寧な研究・手仕事など繊細な注意力が価値を生む領域。自分らしいリズムと「慎重な自己防衛」が活きる舞台で大きく花開きます。",
    "secretCharm": "控えめでシャイに見えて、実は自分の大切な世界を誰より丁寧に守り抜く芯の強さ。",
    "vector": {
      "O": 51,
      "C": 73,
      "E": 12,
      "A": 75,
      "N": 78
    },
    "artPromptSubject": "gentle scaled Pangolin curled gracefully beside pale evening primrose blossoms and woodland ferns"
  },
  {
    "id": "malayan-tapir",
    "plateNumber": "Plate No. 90",
    "realm": "mystic",
    "name": "マレーバク",
    "englishName": "Malayan Tapir",
    "latinName": "Tapirus Somnium",
    "epithet": "夢を食む白黒の夢想家",
    "catchphrase": "「悪い夢を食べてくれる」伝説のように、豊かな空想力と穏やかな包容力で人の心の重荷をそっと軽くする存在。月下美人と水辺のシダの気配を纏う「夢を食む白黒の夢想家」",
    "botanicalPair": "月下美人と水辺のシダ",
    "habitat": "星霧ただよう夜の森の泉",
    "accentColor": "#4A525A",
    "softTint": "#ECEEF0",
    "imagePath": "./assets/animals/malayan-tapir.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "幻想的な想像力",
      "争わぬ優しさ",
      "静かな癒やし"
    ],
    "summary": "「悪い夢を食べてくれる」伝説のように、豊かな空想力と穏やかな包容力で人の心の重荷をそっと軽くする存在を持つマレーバク。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。星霧ただよう夜の森の泉に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「幻想的な想像力」を軸に、「悪い夢を食べてくれる」伝説のように、豊かな空想力と穏やかな包容力で人の心の重荷をそっと軽くする存在を自然と体現できる魅力",
      "「争わぬ優しさ」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな癒やし」を活かした、マレーバクならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "派手さはないけれど、疲れた夜に隣にいるだけでホッと涙が出るような優しい安らぎ。マレーバクらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "物語創作・心理ケア・イラスト・音楽など人の心をそっと癒やす表現の世界。自分らしいリズムと「幻想的な想像力」が活きる舞台で大きく花開きます。",
    "secretCharm": "夢見がちでおっとりしているのに、ときどき驚くほど深い真理をさらりと語るところ。",
    "vector": {
      "O": 91,
      "C": 41,
      "E": 15,
      "A": 89,
      "N": 55
    },
    "artPromptSubject": "serene black-and-white Malayan Tapir standing beside blooming moonflowers and misty forest ferns"
  },
  {
    "id": "chameleon",
    "plateNumber": "Plate No. 91",
    "realm": "mystic",
    "name": "カメレオン",
    "englishName": "Chameleon",
    "latinName": "Chamaeleo Prisma",
    "epithet": "色を自在に纏う観察の魔術師",
    "catchphrase": "場の空気や相手の波長を瞬時に読み取り、七色の表現でどんな環境にも鮮やかに溶け込む観察の魔術師。極彩の蘭と蔓草の気配を纏う「色を自在に纏う観察の魔術師」",
    "botanicalPair": "極彩の蘭と蔓草",
    "habitat": "光と影が織りなす熱帯の枝",
    "accentColor": "#4C825E",
    "softTint": "#E9F3EC",
    "imagePath": "./assets/animals/chameleon.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "自在な適応力",
      "360度の観察眼",
      "変幻自在の表現"
    ],
    "summary": "場の空気や相手の波長を瞬時に読み取り、七色の表現でどんな環境にも鮮やかに溶け込む観察の魔術師を持つカメレオン。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。光と影が織りなす熱帯の枝に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「自在な適応力」を軸に、場の空気や相手の波長を瞬時に読み取り、七色の表現でどんな環境にも鮮やかに溶け込む観察の魔術師を自然と体現できる魅力",
      "「360度の観察眼」によって、周囲に独自の価値や安心感をもたらす力",
      "「変幻自在の表現」を活かした、カメレオンならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "相手の好みに寄り添うのが上手。けれど本当の素顔を見せてくれる瞬間が何より愛おしい。カメレオンらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "演技・デザイン・企画・UX・外交など多角的な視点と変幻自在な対応力が活きる仕事。自分らしいリズムと「自在な適応力」が活きる舞台で大きく花開きます。",
    "secretCharm": "器用に何でもこなしている裏側で、実は「本当の自分色」を大切にしてくれる人を待っている。",
    "vector": {
      "O": 90,
      "C": 50,
      "E": 48,
      "A": 64,
      "N": 64
    },
    "artPromptSubject": "artistic jewel-toned Chameleon perched on a curving botanical vine with delicate orchids"
  },
  {
    "id": "kinkajou",
    "plateNumber": "Plate No. 92",
    "realm": "mystic",
    "name": "キンカジュー",
    "englishName": "Kinkajou",
    "latinName": "Potos Mellis",
    "epithet": "蜜を探す夜更けの遊び人",
    "catchphrase": "美味しい蜜や楽しい気配を嗅ぎつける天才。夜更けにこそ目が冴えて遊び心あふれる発想を飛ばす自由人。夜咲くジャスミンと蜂蜜花の気配を纏う「蜜を探す夜更けの遊び人」",
    "botanicalPair": "夜咲くジャスミンと蜂蜜花",
    "habitat": "甘い香り漂う夜の樹冠",
    "accentColor": "#B8843C",
    "softTint": "#F8F1E4",
    "imagePath": "./assets/animals/kinkajou.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "甘い好奇心",
      "夜型のひらめき",
      "愛らしい自由"
    ],
    "summary": "美味しい蜜や楽しい気配を嗅ぎつける天才。夜更けにこそ目が冴えて遊び心あふれる発想を飛ばす自由人を持つキンカジュー。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。甘い香り漂う夜の樹冠に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「甘い好奇心」を軸に、美味しい蜜や楽しい気配を嗅ぎつける天才。夜更けにこそ目が冴えて遊び心あふれる発想を飛ばす自由人を自然と体現できる魅力",
      "「夜型のひらめき」によって、周囲に独自の価値や安心感をもたらす力",
      "「愛らしい自由」を活かした、キンカジューならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "甘え上手で距離感が近く、一緒に夜カフェや映画を楽しむような心地よい親密さを愛する。キンカジューらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "エンタメ・飲食企画・クリエイティブ・深夜ラジオ的な発信など遊び心が輝く場。自分らしいリズムと「甘い好奇心」が活きる舞台で大きく花開きます。",
    "secretCharm": "自由奔放に見えて、好きな人のためなら甘い差し入れを欠かさない可愛らしい気遣い。",
    "vector": {
      "O": 80,
      "C": 20,
      "E": 70,
      "A": 73,
      "N": 32
    },
    "artPromptSubject": "adorable honey-golden Kinkajou perched amidst fragrant night-blooming jasmine blossoms"
  },
  {
    "id": "bushbaby",
    "plateNumber": "Plate No. 93",
    "realm": "mystic",
    "name": "ショウガラゴ",
    "englishName": "Bushbaby",
    "latinName": "Galago Oculus",
    "epithet": "星を映す大きな瞳の感性家",
    "catchphrase": "満天の星を映すような大きな瞳で、世界のささやかな驚きと人の心の繊細な揺らぎをまっすぐ受け止める存在。星ジャスミンと銀の蔦の気配を纏う「星を映す大きな瞳の感性家」",
    "botanicalPair": "星ジャスミンと銀の蔦",
    "habitat": "星明かり揺れる夜の枝",
    "accentColor": "#6D687A",
    "softTint": "#EFEFF3",
    "imagePath": "./assets/animals/bushbaby.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "澄んだ驚きの目",
      "繊細な共感",
      "軽やかな直観"
    ],
    "summary": "満天の星を映すような大きな瞳で、世界のささやかな驚きと人の心の繊細な揺らぎをまっすぐ受け止める存在を持つショウガラゴ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。星明かり揺れる夜の枝に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「澄んだ驚きの目」を軸に、満天の星を映すような大きな瞳で、世界のささやかな驚きと人の心の繊細な揺らぎをまっすぐ受け止める存在を自然と体現できる魅力",
      "「繊細な共感」によって、周囲に独自の価値や安心感をもたらす力",
      "「軽やかな直観」を活かした、ショウガラゴならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "感受性が豊かで少し臆病な面もあるけれど、優しく包み込んでくれる相手に全幅の信頼を寄せる。ショウガラゴらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "詩・イラスト・保育・感性マーケティングなど純粋な驚きと共感が武器になる場。自分らしいリズムと「澄んだ驚きの目」が活きる舞台で大きく花開きます。",
    "secretCharm": "驚いたように丸い瞳で見つめてくる素直さと、信頼した瞬間に見せる飛びきりの笑顔。",
    "vector": {
      "O": 75,
      "C": 42,
      "E": 57,
      "A": 75,
      "N": 90
    },
    "artPromptSubject": "wide-eyed adorable Bushbaby clinging gently to a vine of white star jasmine under golden star motes"
  },
  {
    "id": "fruit-bat",
    "plateNumber": "Plate No. 94",
    "realm": "mystic",
    "name": "オオコウモリ",
    "englishName": "Flying Fox",
    "latinName": "Pteropus Vesper",
    "epithet": "黄昏を舞う果実の音楽家",
    "catchphrase": "昼の世界とは逆さまの視点から物事を眺め、夕暮れどきに豊かな感性とユニークな発想を羽ばたかせる個性派。イチジクと夕暮れの蘭の気配を纏う「黄昏を舞う果実の音楽家」",
    "botanicalPair": "イチジクと夕暮れの蘭",
    "habitat": "紫に染まる夕暮れの果樹林",
    "accentColor": "#5F4A5C",
    "softTint": "#F1ECF0",
    "imagePath": "./assets/animals/fruit-bat.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "逆転の発想",
      "仲間との温かな語らい",
      "夜の美意識"
    ],
    "summary": "昼の世界とは逆さまの視点から物事を眺め、夕暮れどきに豊かな感性とユニークな発想を羽ばたかせる個性派を持つオオコウモリ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。人との響き合いから温かな活力を生み出し、周囲の心をほっと緩める調和を大切にします。紫に染まる夕暮れの果樹林に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「逆転の発想」を軸に、昼の世界とは逆さまの視点から物事を眺め、夕暮れどきに豊かな感性とユニークな発想を羽ばたかせる個性派を自然と体現できる魅力",
      "「仲間との温かな語らい」によって、周囲に独自の価値や安心感をもたらす力",
      "「夜の美意識」を活かした、オオコウモリならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "少しミステリアスな雰囲気が魅力。夜更けにゆっくり語り合える相手と深い恋に落ちる。オオコウモリらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "音楽・ナイトカルチャー・企画・アートなど人と違う時間帯や視点が活きるフィールド。自分らしいリズムと「逆転の発想」が活きる舞台で大きく花開きます。",
    "secretCharm": "クールで謎めいて見えるのに、実は仲間と身を寄せ合って甘い果実を楽しむ温かな素顔。",
    "vector": {
      "O": 86,
      "C": 36,
      "E": 62,
      "A": 64,
      "N": 46
    },
    "artPromptSubject": "gentle expressive Fruit Bat with velvety wings framed by ripe figs and twilight orchid blossoms"
  },
  {
    "id": "aardvark",
    "plateNumber": "Plate No. 95",
    "realm": "mystic",
    "name": "ツチブタ",
    "englishName": "Aardvark",
    "latinName": "Orycteropus Profundus",
    "epithet": "静夜を掘るマイペース職人",
    "catchphrase": "人の流行には目もくれず、自分だけの興味の鉱脈を静かな夜にコツコツ掘り進める愛すべきマニアック職人。夜の野草と小さな根花の気配を纏う「静夜を掘るマイペース職人」",
    "botanicalPair": "夜の野草と小さな根花",
    "habitat": "星明かりの静かな草原",
    "accentColor": "#8B6E68",
    "softTint": "#F4EFEF",
    "imagePath": "./assets/animals/aardvark.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "独自の掘り下げ力",
      "干渉しない優しさ",
      "静かな実直"
    ],
    "summary": "人の流行には目もくれず、自分だけの興味の鉱脈を静かな夜にコツコツ掘り進める愛すべきマニアック職人を持つツチブタ。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。星明かりの静かな草原に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「独自の掘り下げ力」を軸に、人の流行には目もくれず、自分だけの興味の鉱脈を静かな夜にコツコツ掘り進める愛すべきマニアック職人を自然と体現できる魅力",
      "「干渉しない優しさ」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな実直」を活かした、ツチブタならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "干渉しすぎない穏やかな関係が心地よく、相手の個性や趣味も丸ごと面白がってくれる。ツチブタらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "データ発掘・専門アーカイブ・プログラミング・研究など一点を深く掘る仕事で輝く。自分らしいリズムと「独自の掘り下げ力」が活きる舞台で大きく花開きます。",
    "secretCharm": "ちょっと不思議でマイペースなのに、自分の専門分野になると頼もしいほど深い知識を授けてくれる。",
    "vector": {
      "O": 53,
      "C": 68,
      "E": 21,
      "A": 64,
      "N": 42
    },
    "artPromptSubject": "unique gentle Aardvark framed by nocturnal meadow botanicals, roots, and tiny starflowers"
  },
  {
    "id": "kiwi",
    "plateNumber": "Plate No. 96",
    "realm": "mystic",
    "name": "キーウィ",
    "englishName": "Kiwi",
    "latinName": "Apteryx Terra",
    "epithet": "大地を嗅ぐ小さな探究者",
    "catchphrase": "空を飛ばずとも確かな足取りと鋭い嗅覚で、地面の下に隠れた本当の宝物を見つけ出す愛らしい探究者。銀シダとマヌカの花の気配を纏う「大地を嗅ぐ小さな探究者」",
    "botanicalPair": "銀シダとマヌカの花",
    "habitat": "苔むす南の深い森",
    "accentColor": "#786048",
    "softTint": "#F3EFE9",
    "imagePath": "./assets/animals/kiwi.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "地に足の着いた直観",
      "愛らしい不器用さ",
      "一途なこだわり"
    ],
    "summary": "空を飛ばずとも確かな足取りと鋭い嗅覚で、地面の下に隠れた本当の宝物を見つけ出す愛らしい探究者を持つキーウィ。豊かな想像力と美意識で新しい景色を切り拓き、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。苔むす南の深い森に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「地に足の着いた直観」を軸に、空を飛ばずとも確かな足取りと鋭い嗅覚で、地面の下に隠れた本当の宝物を見つけ出す愛らしい探究者を自然と体現できる魅力",
      "「愛らしい不器用さ」によって、周囲に独自の価値や安心感をもたらす力",
      "「一途なこだわり」を活かした、キーウィならではのしなやかな存在感"
    ],
    "blindSpots": [
      "細やかな感受性ゆえに周囲の空気を背負い込みやすく、意識的なひとりの休息が大切",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "不器用だけれど驚くほど誠実で一途。派手な言葉より、そばに寄り添い続ける温もりを大切にする。キーウィらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "地道なリサーチ・手仕事・編集・品質追求など表に見えない本質を掘り当てる仕事。自分らしいリズムと「地に足の着いた直観」が活きる舞台で大きく花開きます。",
    "secretCharm": "まんまるの愛らしいシルエットの中に、自分の道をコツコツ歩き抜く強い芯を宿している。",
    "vector": {
      "O": 63,
      "C": 60,
      "E": 18,
      "A": 74,
      "N": 61
    },
    "artPromptSubject": "charming round Kiwi bird nestled amidst New Zealand silver fern fronds and pale manuka blossoms"
  },
  {
    "id": "platypus",
    "plateNumber": "Plate No. 97",
    "realm": "mystic",
    "name": "カモノハシ",
    "englishName": "Platypus",
    "latinName": "Ornithorhynchus Mirabilis",
    "epithet": "分類を超えた奇跡の発明家",
    "catchphrase": "「どれにも当てはまらない」を誇りに変え、異分野の才能を自在に掛け合わせる森で一番ユニークな奇跡の存在。水辺のユーカリとシダの気配を纏う「分類を超えた奇跡の発明家」",
    "botanicalPair": "水辺のユーカリとシダ",
    "habitat": "朝霧ゆらぐ清らかな渓流",
    "accentColor": "#596D68",
    "softTint": "#ECF0EF",
    "imagePath": "./assets/animals/platypus.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "唯一無二のハイブリッド",
      "常識を超える発想",
      "静かな遊び心"
    ],
    "summary": "「どれにも当てはまらない」を誇りに変え、異分野の才能を自在に掛け合わせる森で一番ユニークな奇跡の存在を持つカモノハシ。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。朝霧ゆらぐ清らかな渓流に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「唯一無二のハイブリッド」を軸に、「どれにも当てはまらない」を誇りに変え、異分野の才能を自在に掛け合わせる森で一番ユニークな奇跡の存在を自然と体現できる魅力",
      "「常識を超える発想」によって、周囲に独自の価値や安心感をもたらす力",
      "「静かな遊び心」を活かした、カモノハシならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "型にはまらない自由な発想を面白がってくれる相手と、誰にも真似できない楽しい関係を築く。カモノハシらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "学際研究・新規プロダクト・独自アート・越境クリエイターなど枠を超えた領域で無双。自分らしいリズムと「唯一無二のハイブリッド」が活きる舞台で大きく花開きます。",
    "secretCharm": "ちょっと不思議な個性の持ち主なのに、話してみると驚くほど穏やかで知的な優しさがある。",
    "vector": {
      "O": 92,
      "C": 37,
      "E": 39,
      "A": 61,
      "N": 35
    },
    "artPromptSubject": "whimsical Platypus swimming gently amidst riverside ferns, eucalyptus leaves, and golden ripples"
  },
  {
    "id": "komodo-dragon",
    "plateNumber": "Plate No. 98",
    "realm": "mystic",
    "name": "コモドドラゴン",
    "englishName": "Komodo Dragon",
    "latinName": "Varanus Antiquus",
    "epithet": "太古の知恵を宿す不動の覇者",
    "catchphrase": "時代の流行に一切揺らぐことなく、太古から続く不動の胆力と冷静な戦略で確かな結果を制する孤高の覇者。ドライヤシと赤い山花の気配を纏う「太古の知恵を宿す不動の覇者」",
    "botanicalPair": "ドライヤシと赤い山花",
    "habitat": "太陽照りつける秘境の岩島",
    "accentColor": "#636B4E",
    "softTint": "#EFF1EA",
    "imagePath": "./assets/animals/komodo-dragon.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "太古の胆力",
      "揺るがぬ存在感",
      "冷静な戦略眼"
    ],
    "summary": "時代の流行に一切揺らぐことなく、太古から続く不動の胆力と冷静な戦略で確かな結果を制する孤高の覇者を持つコモドドラゴン。確かな実感と地に足の着いた視点で物事を見極め、丁寧な段取りと粘り強さで信頼を積み上げます。静かな内省の時間から研ぎ澄まされた答えを導き出し、自分の美学と筋道をまっすぐ貫く凛とした芯を持っています。太陽照りつける秘境の岩島に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「太古の胆力」を軸に、時代の流行に一切揺らぐことなく、太古から続く不動の胆力と冷静な戦略で確かな結果を制する孤高の覇者を自然と体現できる魅力",
      "「揺るがぬ存在感」によって、周囲に独自の価値や安心感をもたらす力",
      "「冷静な戦略眼」を活かした、コモドドラゴンならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "丁寧さと基準の高さから完璧を求めすぎやすいので、7割の軽やかさも味方にするとさらに輝く"
    ],
    "loveStyle": "迎合や甘やかしはしないが、一度認めたパートナーには揺るぎない敬意と絶対的な守護を与える。コモドドラゴンらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "危機経営・交渉・ハードウェア設計・長期戦略など圧倒的な重厚感が求められる舞台。自分らしいリズムと「太古の胆力」が活きる舞台で大きく花開きます。",
    "secretCharm": "迫力あふれる佇まいの奥に、実は太陽の光を浴びて静かに時を待つ穏やかな一面を秘めている。",
    "vector": {
      "O": 41,
      "C": 82,
      "E": 28,
      "A": 10,
      "N": 10
    },
    "artPromptSubject": "dignified Komodo Dragon poised calmly amidst dry tropical palms and terracotta island blossoms"
  },
  {
    "id": "axolotl",
    "plateNumber": "Plate No. 99",
    "realm": "mystic",
    "name": "アホロートル",
    "englishName": "Axolotl",
    "latinName": "Ambystoma Perennis",
    "epithet": "永遠の子ども心を宿す再生の精霊",
    "catchphrase": "いくつになってもみずみずしい好奇心と柔らかな再生力を失わず、見る人の心をほっとほどく水辺の精霊。淡紅の水草と蓮の蕾の気配を纏う「永遠の子ども心を宿す再生の精霊」",
    "botanicalPair": "淡紅の水草と蓮の蕾",
    "habitat": "光透き通る澄んだ泉",
    "accentColor": "#C87D8C",
    "softTint": "#FAEFF1",
    "imagePath": "./assets/animals/axolotl.svg",
    "artKind": "botanical-monograph",
    "keywords": [
      "瑞々しい再生力",
      "永遠の純真",
      "やわらかな癒やし"
    ],
    "summary": "いくつになってもみずみずしい好奇心と柔らかな再生力を失わず、見る人の心をほっとほどく水辺の精霊を持つアホロートル。豊かな想像力と美意識で新しい景色を切り拓き、余白を活かした柔軟な発想で軽やかに流れを掴みます。静かな内省の時間から研ぎ澄まされた答えを導き出し、周囲の心をほっと緩める調和を大切にします。光透き通る澄んだ泉に息づくこの標本のように、あなたならではの歩幅で周囲に確かな彩りをもたらす存在です。",
    "strengths": [
      "「瑞々しい再生力」を軸に、いくつになってもみずみずしい好奇心と柔らかな再生力を失わず、見る人の心をほっとほどく水辺の精霊を自然と体現できる魅力",
      "「永遠の純真」によって、周囲に独自の価値や安心感をもたらす力",
      "「やわらかな癒やし」を活かした、アホロートルならではのしなやかな存在感"
    ],
    "blindSpots": [
      "落ち着きやマイペースさが強みであるぶん、ときどき言葉で想いを添えると誤解が防げる",
      "好奇心や自由さゆえに選択肢を広げすぎやすいので、大切な一歩を一つ決めると一気に実を結ぶ"
    ],
    "loveStyle": "素直で愛らしく、相手をありのまま受け入れる優しさに満ちている。喧嘩してもすぐ仲直りできる。アホロートルらしい誠実さと温度感で、かけがえのない絆を育んでいきます。",
    "workStyle": "キャラクター・イラスト・癒やし・教育・自由な発想が活きるクリエイティブ分野。自分らしいリズムと「瑞々しい再生力」が活きる舞台で大きく花開きます。",
    "secretCharm": "いつもニコッと微笑んでいるような癒やし系なのに、傷ついても何度でも立ち直る不思議な強さ。",
    "vector": {
      "O": 82,
      "C": 24,
      "E": 54,
      "A": 88,
      "N": 52
    },
    "artPromptSubject": "adorable pale-pink Axolotl with feathery gills smiling gently amidst pastel water plants and lotus buds"
  }
];

export const ANIMAL_BY_ID: Record<AnimalId, AnimalProfile> = ANIMALS.reduce(
  (acc, animal) => {
    acc[animal.id] = animal;
    return acc;
  },
  {} as Record<AnimalId, AnimalProfile>,
);

export function isValidAnimalId(value: string | null): value is AnimalId {
  return value !== null && Object.prototype.hasOwnProperty.call(ANIMAL_BY_ID, value);
}
