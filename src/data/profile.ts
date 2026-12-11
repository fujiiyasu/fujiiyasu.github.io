const legacy = 'https://sites.google.com/view/fujii-aislab';
const legacyPages = `${legacy}/%E3%83%9B%E3%83%BC%E3%83%A0`;

export const profile = {
  name: '藤井 康之',
  nameEn: 'Yasuyuki Fujii',
  role: '特任助教',
  affiliation: '立命館大学 情報理工学部',
  lab: '島田研究室',
  summary: '水質や生態の変化を長期的に捉えるため、琵琶湖をフィールドに、自律移動する小型水上ロボットを開発しています。風や波の中で位置を保つ制御から、複数の観測地点を省電力で巡る移動機構まで、設計と実環境での評価に取り組んでいます。',
  education: [
    { period: '2019年4月 – 2023年3月', periodEn: 'Apr 2019 – Mar 2023', program: '立命館大学大学院 情報理工学研究科 博士後期課程修了', programEn: 'Doctoral program completed, Graduate School of Information Science and Engineering, Ritsumeikan University' },
    { period: '2017年4月 – 2019年3月', periodEn: 'Apr 2017 – Mar 2019', program: '立命館大学大学院 情報理工学研究科 博士前期課程修了', programEn: 'Master’s program completed, Graduate School of Information Science and Engineering, Ritsumeikan University' },
    { period: '2013年4月 – 2017年3月', periodEn: 'Apr 2013 – Mar 2017', program: '立命館大学 情報理工学部卒業', programEn: 'Graduated from the College of Information Science and Engineering, Ritsumeikan University' },
    { period: '2010年4月 – 2013年3月', periodEn: 'Apr 2010 – Mar 2013', program: '国立大学法人京都教育大学附属高等学校（普通科）卒業', programEn: 'Graduated from the Senior High School affiliated with Kyoto University of Education (General Course)' },
  ],
  links: [
    { label: 'researchmap', url: 'https://researchmap.jp/fujiyasu' },
    { label: '立命館大学 教員データベース', url: 'https://research-db.ritsumei.ac.jp/rithp/KgApp/k03/resid/S002645' },
    { label: 'インタラクション研究室', url: 'https://i.ci.ritsumei.ac.jp/wp/' },
    { label: 'Advanced Intelligent System研究室', url: 'https://aislab.org/' },
    { label: 'ORCID', url: 'https://orcid.org/0000-0001-8958-7124' },
  ],
  legacy,
  legacyVideos: `${legacyPages}/video`,
};

export const funding = [
  { period: '2025.10–2026.09', title: '工学研究奨励援助金', body: '服部報公会' },
  { period: '2024.04–2026.03', title: '第39回 マツダ研究助成', body: 'マツダ財団' },
  { period: '2022.04–2023.02', title: '笹川科学研究助成', body: '日本科学協会' },
  { period: '2021.11–2022.03', title: '次世代研究者挑戦的研究プログラム', body: 'JST・RARA学生フェロー' },
];

export const awards = [
  { period: '2025', title: 'ベストプレゼンテーション表彰', body: 'ROBOMECH 2025' },
  { period: '2024', title: '優秀講演表彰', body: 'SI2024' },
  { period: '2023', title: '優秀講演表彰', body: 'SI2023' },
  { period: '2022年度', title: '優秀研究賞', body: '立命館大学 情報理工学研究科' },
  { period: 'RSJ2021', title: '若手講演賞', body: '日本ロボット学会' },
];

export const legacyAwards = `${legacyPages}/grantscholarshipaward`;
