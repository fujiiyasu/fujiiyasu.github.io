import { asset } from '../site';

export const photos = {
  portrait: asset('photos/portrait.png'),
  biwako8: asset('photos/biwako-8.jpg'),
  biwako8Extended: asset('photos/biwako-8-extended.jpg'),
  biwakoX: asset('photos/biwako-x.jpg'),
  lake: asset('photos/lake-biwa.jpg'),
  biwakoSP: asset('photos/biwako-sp.jpg'),
  biwakoY: asset('photos/biwako-y.jpg'),
  prototypeOctagonal: asset('photos/prototype-octagonal.jpg'),
  prototypeDisc: asset('photos/prototype-disc.jpg'),
  biwakoSPLake: asset('photos/biwako-sp-lake.jpg'),
};

const biwakoSP = { anchor: 'biwako-sp', name: 'BIWAKO-SP', nameEn: 'BIWAKO-SP' };
const biwako8 = { anchor: 'biwako-8', name: 'BIWAKO-8', nameEn: 'BIWAKO-8' };
const biwakoX = { anchor: 'biwako-x', name: 'BIWAKO-X', nameEn: 'BIWAKO-X' };
const earlyPrototypes = { anchor: 'prototypes', name: '試作機', nameEn: 'Prototypes' };

// 全テーマで同じ項目を埋める。papersのidは業績データのidに対応する。
export const topics = [
  {
    id: 'solar',
    title: '太陽光発電による長期自律観測',
    titleEn: 'Long-term autonomous monitoring with solar power',
    detail: 'バッテリ容量に限りのある水上ロボットが充電のための回収なしに観測を続けるには、発電量と消費電力の収支を管理しながら行動する必要があります。太陽光発電機構を搭載したBIWAKO-SPを開発し、エネルギー収支に応じて行動戦略を切り替える方法を検討しています。',
    detailEn: 'A surface robot with limited battery capacity must balance energy harvested and energy consumed to keep monitoring without being retrieved for charging. I am developing BIWAKO-SP, a robot with a solar power system, and studying how it can switch behavior strategies based on its energy budget.',
    image: photos.biwakoSP,
    alt: '天面に太陽光パネルを載せ、水面に浮かぶBIWAKO-SP',
    altEn: 'BIWAKO-SP on the water with a solar panel on top',
    robots: [biwakoSP],
    papers: [{ id: 'ur2026', label: 'UR2026' }, { id: 'si2026', label: 'SI2026' }],
  },
  {
    id: 'transformable',
    title: '変形型移動機構',
    titleEn: 'Shape-changing mobility mechanism',
    detail: '定点維持と直進移動では、効率的に推力を出せる機体形状が異なります。BIWAKO-8では移動機構の形状を切り替え、観測地点間の移動と現地での定点維持を一台で担う方法を検討しています。',
    detailEn: 'The most efficient arrangement of thrusters depends on whether the robot is holding position or traveling in a straight line. BIWAKO-8 changes its shape to perform both tasks with one platform.',
    image: photos.biwako8Extended,
    alt: 'アームを展開したBIWAKO-8',
    altEn: 'BIWAKO-8 with its arms extended',
    robots: [biwako8],
    papers: [{ id: 'sii2026', label: 'SII2026' }, { id: 'icra2025', label: 'ICRA 2025 Workshop' }],
  },
  {
    id: 'patrol',
    title: '多地点の巡回観測',
    titleEn: 'Multi-site monitoring',
    detail: '一台のロボットで複数の観測地点を回るとき、移動や待機にかかる電力をどう抑えられるかを調べています。BIWAKO-XとBIWAKO-8の開発をつなぐ研究として、観測間隔や移動戦略をシミュレーションと実環境実験で評価してきました。',
    detailEn: 'I study how a single robot can visit multiple sampling locations while using less energy for travel and waiting. This work connects the development of BIWAKO-X and BIWAKO-8, and evaluates sampling intervals and patrol strategies in simulation and field experiments.',
    image: photos.lake,
    alt: '琵琶湖の水面で行うロボットの実験',
    altEn: 'A robot undergoing a field test on Lake Biwa',
    robots: [biwakoX, biwako8],
    papers: [{ id: 'sii2024', label: 'SII2024' }, { id: 'robomech2023', label: 'ROBOMECH2023' }],
  },
  {
    id: 'station-keeping',
    title: '外乱下での定点維持',
    titleEn: 'Station-keeping in wind and waves',
    detail: '風や波がある水面で観測地点を保ち続けるには、位置を推定し、必要な方向へ推力を出す制御が求められます。全方位に移動できるBIWAKO-Xを用いて複数の定点維持戦略を比較し、適した戦略が環境条件と観測の目的によって変わることを示しました。',
    detailEn: 'Holding a sampling position in wind and waves requires the robot to estimate its position and apply thrust in the right direction. Using the omnidirectional BIWAKO-X, I compared several station-keeping strategies and showed that the best choice depends on environmental conditions and the monitoring task.',
    image: photos.biwakoX,
    alt: '水面に浮かぶ黄色のフロートを備えたBIWAKO-X',
    altEn: 'BIWAKO-X on the water with its four yellow floats',
    robots: [biwakoX],
    papers: [{ id: 'iros2022', label: 'IROS 2022' }, { id: 'advanced-robotics-2022', label: 'Advanced Robotics 2022' }, { id: 'rsj2021', label: 'RSJ2021' }],
  },
  {
    id: 'sensing-device',
    title: '水上センシングデバイスの開発',
    titleEn: 'Surface sensing devices',
    detail: '長期定点観測に向け、水中モータで位置を保つ小型の観測装置を開発してきました。試作機を用い、屋外プールや琵琶湖で位置推定と自律移動を評価しました。',
    detailEn: 'For long-term monitoring at a fixed site, I developed small sensing devices that use submerged motors to maintain position. I tested localization and autonomous navigation in an outdoor pool and on Lake Biwa.',
    image: photos.prototypeOctagonal,
    alt: '八角形のアルミフレームに透明な容器を載せた水上センシングデバイスの試作機',
    altEn: 'A prototype sensing device with a clear container on an octagonal aluminum frame',
    robots: [earlyPrototypes],
    papers: [{ id: 'ur2020', label: 'UR2020' }, { id: 'sii2019', label: 'SII2019' }],
  },
];

export const prototypes = [
  { image: photos.prototypeOctagonal, caption: '八角形フレームの試作機', captionEn: 'Prototype with an octagonal frame', alt: '八角形のアルミフレームに透明な容器を載せた試作機', altEn: 'A prototype with a clear container on an octagonal aluminum frame' },
  { image: photos.prototypeDisc, caption: '円盤型フロートの試作機', captionEn: 'Prototype with a disc-shaped float', alt: '青い円盤型フロートの中央に制御ボックスを収めた試作機', altEn: 'A prototype with a control box in the center of a blue disc-shaped float' },
  { image: photos.biwakoY, caption: 'BIWAKO-Y（回収用ロボット）', captionEn: 'BIWAKO-Y (recovery robot)', alt: '水面でBIWAKO-Xを先端に受けて運ぶBIWAKO-Y', altEn: 'BIWAKO-Y carrying BIWAKO-X at its bow on the water' },
];

export const robots = [
  { id: 'biwako-sp', name: 'BIWAKO-SP', type: '太陽光発電型水上ロボット', typeEn: 'Solar-powered surface robot', description: '太陽光発電機構を搭載した小型の自律移動型水上ロボットです。発電量と消費電力の収支に応じて行動を切り替え、充電のための回収なしに長期間の観測を続けることを目指しています。', descriptionEn: 'BIWAKO-SP is a small autonomous surface robot with a solar power system. It is designed to adapt its behavior to the balance of energy harvested and consumed, so that it can keep monitoring for long periods without being retrieved for charging.', image: photos.biwakoSP, alt: '天面に太陽光パネルを載せ、4つの黄色いフロートで水面に浮かぶBIWAKO-SP', altEn: 'BIWAKO-SP on the water, with a solar panel on top and four yellow floats', video: undefined as string | undefined, topic: 'solar' },
  { id: 'biwako-8', name: 'BIWAKO-8', type: '変形型水上ロボット', typeEn: 'Shape-changing surface robot', description: 'アームの配置を変え、直進移動と定点維持を状況に応じて切り替える機体です。複数の地点を巡って観測するために開発しました。', descriptionEn: 'BIWAKO-8 changes the arrangement of its arms to switch between straight-line travel and station-keeping. It was built to monitor several sites on a single trip.', image: photos.biwako8, alt: 'プールに浮かぶ黄色のフロートを備えたBIWAKO-8', altEn: 'BIWAKO-8 in a test pool with yellow floats', video: '07EZc6Xyueo', topic: 'transformable' },
  { id: 'biwako-x', name: 'BIWAKO-X', type: '全方位移動型水上ロボット', typeEn: 'Omnidirectional surface robot', description: '風や波を受けながら観測地点に留まれるよう、全方位に移動できる機構を備えた水上センシングロボットです。', descriptionEn: 'BIWAKO-X can move in any direction on the water to hold its sampling position in wind and waves.', image: photos.biwakoX, alt: '水面に浮かぶBIWAKO-Xの4本の支持アーム', altEn: 'The four support arms of BIWAKO-X on the water', video: '71I6rv-j9vI', topic: 'station-keeping' },
];

export const fieldVideos = [
  { title: 'BIWAKO-Yの回収デモ', titleEn: 'BIWAKO-Y recovery demonstration', note: '動作不能になったBIWAKO-Xを、Y字型の先端で押して運ぶ回収用ロボット。', noteEn: 'The Y-shaped bow of BIWAKO-Y pushes a disabled BIWAKO-X to recover it.', id: '1D6RmGF1uGLKUphyr3ZSzBKaYE7iSgwOi' },
  { title: 'プロトタイプ5・琵琶湖', titleEn: 'Prototype 5 at Lake Biwa', note: '実環境で4つのウェイポイントを巡る自律移動実験。', noteEn: 'An outdoor trial of autonomous navigation through four waypoints.', id: '18jDAyMCRddvEkv_ACpRxWMrIZaAvLsXa' },
  { title: 'プロトタイプ4・屋外プール', titleEn: 'Prototype 4 in an outdoor pool', note: '目標地点への自律移動と到着後の定点維持を確認した実験。', noteEn: 'The robot travels to a target and holds position after arrival.', id: '1GBgzEfWc0Z-GeiNSeK1sHhuVhuhPfCw7' },
  { title: 'プロトタイプ4・琵琶湖', titleEn: 'Prototype 4 at Lake Biwa', note: '波のある琵琶湖での移動実験。', noteEn: 'A trial of surface navigation in waves on Lake Biwa.', id: '1vlc4hs3OS5qrlPeAlh3v0fLvBJ9GeZ_0' },
];
