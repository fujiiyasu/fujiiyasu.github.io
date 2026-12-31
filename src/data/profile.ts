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
  ],
  links: [
    { label: 'researchmap', url: 'https://researchmap.jp/fujiyasu' },
    { label: '立命館大学 教員データベース', url: 'https://research-db.ritsumei.ac.jp/rithp/KgApp/k03/resid/S002645' },
    { label: 'インタラクション研究室（立命館大学情報理工学部，島田研究室）', url: 'https://i.ci.ritsumei.ac.jp/wp/' },
    { label: 'Advanced Intelligent System研究室（立命館大学情報理工学部，李研究室）', url: 'https://aislab.org/' },
    { label: 'ORCID', url: 'https://orcid.org/0000-0001-8958-7124' },
  ],
  legacy,
  legacyVideos: `${legacyPages}/video`,
};

export const funding = [
  { period: '2026.01', title: '海外発表促進助成', titleEn: 'Grant for Presenting Research Overseas', body: '日本科学協会（SII2026での発表）', bodyEn: 'Japan Science Society, for a presentation at SII2026', url: 'https://www.jss.or.jp/ikusei/oversea/' },
  { period: '2025.10–2026.12', title: '工学研究奨励援助金', titleEn: 'Engineering Research Encouragement Grant', body: '服部報公会', bodyEn: 'Hattori Hokokai Foundation', url: 'https://web.archive.org/web/20260217114526/https://www.hattori-hokokai.or.jp/pdf/2025_kogaku.pdf' },
  { period: '2024.04–2026.03', title: '第39回 マツダ研究助成', titleEn: '39th Mazda Research Grant', body: 'マツダ財団', bodyEn: 'Mazda Foundation', url: 'https://mzaidan.mazda.co.jp/results/science_serach/2023.html' },
  { period: '2022.04–2023.02', title: '笹川科学研究助成', titleEn: 'Sasakawa Scientific Research Grant', body: '日本科学協会', bodyEn: 'Japan Science Society', url: 'https://www.jss.or.jp/ikusei/sasakawa/old/2022.html' },
  { period: '2021.11–2022.03', title: '次世代研究者挑戦的研究プログラム', titleEn: 'Support for Pioneering Research Initiated by the Next Generation', body: 'JST・RARA学生フェロー', bodyEn: 'JST / RARA Student Fellow', url: 'https://www.ritsumei.ac.jp/ru_gr/g-career/rara/fellows/' },
];

export const awards = [
  { period: '2025', title: 'ベストプレゼンテーション表彰', titleEn: 'Best Presentation Award', body: 'ROBOMECH 2025', bodyEn: 'ROBOMECH 2025', url: 'https://www.jsme.or.jp/rmd/awards/' },
  { period: '2024', title: '優秀講演表彰', titleEn: 'Outstanding Presentation Award', body: 'SI2024（共著）', bodyEn: 'SI2024 (as co-author)', url: 'https://sice-si.org/si2024/excellent_speaker.php' },
  { period: '2023', title: '優秀講演表彰', titleEn: 'Outstanding Presentation Award', body: 'SI2023', bodyEn: 'SI2023', url: 'https://sice-si.org/si2023/excellent_speaker.php' },
  { period: '2022', title: '優秀研究賞', titleEn: 'Outstanding Research Award', body: '立命館大学 情報理工学研究科', bodyEn: 'Graduate School of Information Science and Engineering, Ritsumeikan University', url: 'https://www.ritsumei.ac.jp/gsise/news/detail/?id=37' },
  { period: '2022', title: '若手講演賞', titleEn: 'Young Presenter Award', body: 'RSJ2021', bodyEn: 'RSJ2021', url: 'https://www.rsj.or.jp/info/awards/category/young_p_award/' },
];

export const legacyAwards = `${legacyPages}/grantscholarshipaward`;
