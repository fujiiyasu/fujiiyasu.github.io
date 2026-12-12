import { asset } from '../site';

export const photos = {
  biwako8: asset('photos/biwako-8.jpg'),
  biwako8Extended: asset('photos/biwako-8-extended.jpg'),
  biwakoX: asset('photos/biwako-x.jpg'),
  lake: asset('photos/lake-biwa.jpg'),
  biwakoSP: asset('photos/biwako-sp.jpg'),
  biwakoSPLake: asset('photos/biwako-sp-lake.jpg'),
};

export const topics = [
  { id: 'solar', title: '太陽光発電による長期自律観測', detail: 'バッテリ容量に限りのある水上ロボットが充電のための回収なしに観測を続けるには、発電量と消費電力の収支を管理しながら行動する必要があります。太陽光発電機構を搭載したBIWAKO-SPを開発し、エネルギー収支に応じて行動戦略を切り替える方法を検討しています。あわせて、屋外での長期運用に向けて、RCサーボモータのコネクタなど水にさらされる部品の防水手法も評価しています。', image: photos.biwakoSPLake, alt: '湖面を航行するBIWAKO-SP', robot: 'biwako-sp', robotName: 'BIWAKO-SP' },
  { id: 'transformable', title: '変形型移動機構', detail: '定点維持と直進移動では、効率的に推力を出せる機体形状が異なります。BIWAKO-8では移動機構の形状を切り替え、観測地点間の移動と現地での定点維持を一台で担う方法を検討しています。', image: photos.biwako8Extended, alt: 'アームを展開した水上ロボット', robot: 'biwako-8', robotName: 'BIWAKO-8' },
  { id: 'patrol', title: '多地点の巡回観測', detail: '一台のロボットで複数の観測地点を回るとき、移動や待機にかかる電力をどう抑えられるかを調べています。観測間隔や移動戦略をシミュレーションと実環境実験で評価してきました。', image: photos.lake, alt: '琵琶湖の水面で行うロボットの実験', robot: 'prototypes', robotName: '実環境実験の記録' },
  { id: 'station-keeping', title: '外乱下での定点維持', detail: '風や波がある水面で観測地点を保ち続けるには、位置を推定し、必要な方向へ推力を出す制御が求められます。全方位に移動できるBIWAKO-Xを用い、外乱に対する位置保持と消費電力の関係を調べています。', image: photos.biwakoX, alt: '水面に浮かぶ黄色のフロートを備えたBIWAKO-X', robot: 'biwako-x', robotName: 'BIWAKO-X' },
] as const;

export const topicsEnglish = {
  solar: { title: 'Long-term autonomous monitoring with solar power', detail: 'A surface robot with limited battery capacity must balance energy harvested and energy consumed to keep monitoring without being retrieved for charging. I am developing BIWAKO-SP, a robot with a solar power system, and studying how it can switch behaviour strategies based on its energy budget. For long-term outdoor operation, I also evaluate waterproofing methods for exposed components such as RC servo motor connectors.', alt: 'BIWAKO-SP travelling on a lake', robotName: 'BIWAKO-SP' },
  transformable: { title: 'Shape-changing mobility mechanism', detail: 'The most efficient arrangement of thrusters depends on whether the robot is holding position or travelling in a straight line. BIWAKO-8 changes its shape to perform both tasks with one platform.', alt: 'The surface robot with its arms extended', robotName: 'BIWAKO-8' },
  patrol: { title: 'Multi-site monitoring', detail: 'I study how a single robot can visit multiple sampling locations while using less energy for travel and waiting. I evaluate sampling intervals and patrol strategies in simulation and field experiments.', alt: 'A robot undergoing a field test on Lake Biwa', robotName: 'Field experiments' },
  'station-keeping': { title: 'Station-keeping in wind and waves', detail: 'Holding a sampling position in wind and waves requires the robot to estimate its position and apply thrust in the right direction. With the omnidirectional BIWAKO-X, I study how disturbances affect position accuracy and power consumption.', alt: 'BIWAKO-X on the water with its four yellow floats', robotName: 'BIWAKO-X' },
} as const;

export const robots = [
  { id: 'biwako-sp', name: 'BIWAKO-SP', type: '太陽光発電型水上ロボット', typeEn: 'Solar-powered surface robot', description: '太陽光発電機構を搭載した小型の自律移動型水上ロボットです。発電量と消費電力の収支に応じて行動を切り替え、充電のための回収なしに長期間の観測を続けることを目指しています。', descriptionEn: 'BIWAKO-SP is a small autonomous surface robot with a solar power system. It is designed to adapt its behaviour to the balance of energy harvested and consumed, so that it can keep monitoring for long periods without being retrieved for charging.', image: photos.biwakoSP, alt: '天面に太陽光パネルを載せ、4つの黄色いフロートで水面に浮かぶBIWAKO-SP', altEn: 'BIWAKO-SP on the water, with a solar panel on top and four yellow floats', video: undefined as string | undefined, topic: 'solar' },
  { id: 'biwako-8', name: 'BIWAKO-8', type: '変形型水上ロボット', typeEn: 'Shape-changing surface robot', description: 'アームの配置を変え、直進移動と定点維持を状況に応じて切り替える機体です。複数の地点を巡って観測するために開発しました。', descriptionEn: 'BIWAKO-8 changes the arrangement of its arms to switch between straight-line travel and station-keeping. It was built to monitor several sites on a single trip.', image: photos.biwako8, alt: 'プールに浮かぶ黄色のフロートを備えたBIWAKO-8', altEn: 'BIWAKO-8 in a test pool with yellow floats', video: '07EZc6Xyueo', topic: 'transformable' },
  { id: 'biwako-x', name: 'BIWAKO-X', type: '全方位移動型水上ロボット', typeEn: 'Omnidirectional surface robot', description: '風や波を受けながら観測地点に留まれるよう、全方位に移動できる機構を備えた水上センシングロボットです。', descriptionEn: 'BIWAKO-X can move in any direction on the water to hold its sampling position in wind and waves.', image: photos.biwakoX, alt: '水面に浮かぶBIWAKO-Xの4本の支持アーム', altEn: 'The four support arms of BIWAKO-X on the water', video: '71I6rv-j9vI', topic: 'station-keeping' },
];

export const fieldVideos = [
  { title: 'BIWAKO-Yの回収デモ', titleEn: 'BIWAKO-Y recovery demonstration', note: '動作不能になったBIWAKO-Xを、Y字型の先端で押して運ぶ回収用ロボット。', noteEn: 'The Y-shaped bow of BIWAKO-Y pushes a disabled BIWAKO-X to recover it.', id: '1D6RmGF1uGLKUphyr3ZSzBKaYE7iSgwOi' },
  { title: 'プロトタイプ5 · 琵琶湖', titleEn: 'Prototype 5 at Lake Biwa', note: '実環境で4つのウェイポイントを巡る自律移動実験。', noteEn: 'An outdoor trial of autonomous navigation through four waypoints.', id: '18jDAyMCRddvEkv_ACpRxWMrIZaAvLsXa' },
  { title: 'プロトタイプ4 · 屋外プール', titleEn: 'Prototype 4 in an outdoor pool', note: '目標地点への自律移動と到着後の定点維持を確認した実験。', noteEn: 'The robot travels to a target and holds position after arrival.', id: '1GBgzEfWc0Z-GeiNSeK1sHhuVhuhPfCw7' },
  { title: 'プロトタイプ4 · 琵琶湖', titleEn: 'Prototype 4 at Lake Biwa', note: '波のある琵琶湖での移動実験。', noteEn: 'A trial of surface navigation in waves on Lake Biwa.', id: '1vlc4hs3OS5qrlPeAlh3v0fLvBJ9GeZ_0' },
];
