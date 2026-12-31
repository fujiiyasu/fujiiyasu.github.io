import { publications } from './publications';

export const categoriesEnglish = {
  journal: 'Journal article',
  international: 'International conference',
  domestic: 'Domestic conference',
  article: 'Review and commentary',
  preprint: 'Preprint',
  thesis: 'Dissertation',
};

const fujii = 'Yasuyuki Fujii';
const tran = `${fujii}, Dinh Tuan Tran, Joo-Ho Lee`;
const yamazoe = `${fujii}, H. Yamazoe, Joo-Ho Lee`;

type EnglishCitation = [title: string, authors: string, venue: string];
const citations: Record<string, EnglishCitation> = {
  'robomech2025-thermal': ['Study on Thermal Image Generation from Visible Images Using Machine Learning Models', `Itsuki Kawahara, ${tran}`, 'ROBOMECH 2025, Yamagata, 2A1-I05'],
  'robomech2025-mobile-interaction': ['An Interaction System Using Mobile Devices in an Intelligent Space', `Jiashuai Chen, ${tran}`, 'ROBOMECH 2025, Yamagata, 2A1-I06'],
  'robomech2025-mobile-module': ['Modification of Locomotion Mechanism for Enhanced Motion Stability of Mobile Module in Reconfigurable Intelligent Space', `Fumihiro Shimizu, Sho Sakurai, ${tran}`, 'ROBOMECH 2025, Yamagata, 2A1-I09'],
  'robomech2025-ispace': ['Development of “iSpace Coding”: A System for Flexible User-Defined Intelligent Space Functions (Part 4) — Natural Language-Based Spatial Function Definition with a Large Language Model', `Shu Yoshida, ${tran}`, 'ROBOMECH 2025, Yamagata, 2A1-I10'],
  'robomech2025-ros2-tracking': ['Improvement of Human Tracking Method Utilizing Distributed Processing in a ROS2 Environment within an Intelligent Space', `Kakeru Minesaki, ${tran}`, 'ROBOMECH 2025, Yamagata, 2A1-J08'],
  'robomech2025-object-logging': ['Detection and Logging of Moving Objects in Intelligent Spaces', `Kaito Kawai, ${tran}`, 'ROBOMECH 2025, Yamagata, 2A1-J09'],
  robomech2026: ['Survey and performance evaluation of waterproofing methods for RC servo motor connectors', `${fujii}, Yoshiki Mori, Joo-Ho Lee`, 'ROBOMECH 2026, Fukuoka'],
  si2026: ['Dynamic strategy switching based on battery level and power consumption evaluation for a solar-powered autonomous surface robot', `${fujii}, Joo-Ho Lee`, '27th SICE System Integration Division Annual Conference (SI2026), Osaka'],
  si2025: ['Field evaluation of the mobility of a surface robot with a shape-changing mechanism', `${fujii}, Joo-Ho Lee`, '26th SICE System Integration Division Annual Conference (SI2025), Hiroshima'],
  robomech2025: ['A humanoid device for measuring nursing care motions to support skills training', tran, 'ROBOMECH 2025, Yamagata'],
  si2024: ['Simulation-based evaluation of the mobility of a surface robot with a shape-changing mechanism', tran, '25th SICE System Integration Division Annual Conference (SI2024), Iwate'],
  rsj2024: ['Evaluation of a shape-changing mobility mechanism for efficient multi-site patrol by a surface robot', tran, '42nd Annual Conference of the Robotics Society of Japan (RSJ2024), Osaka'],
  robomech2024: ['Field evaluation of a patrol strategy for a small autonomous surface robot with a shape-changing mobility mechanism', tran, 'ROBOMECH 2024, Tochigi'],
  si2023: ['A shape-changing mobility mechanism for efficient multi-site sensing with a small autonomous surface robot', tran, '24th SICE System Integration Division Annual Conference (SI2023), Niigata'],
  haikan2023: ['An omnidirectional surface robot that holds position on the water', fujii, 'Haikan Gijutsu, Vol. 65, No. 8, pp. 52–56'],
  robomech2023: ['A multi-site patrol sensing strategy for a small autonomous surface sensing device', tran, 'ROBOMECH 2023, Aichi'],
  rsj2022: ['Evaluation of a station-keeping control strategy for a small autonomous sensing device under disturbances', `${fujii}, 鈴木大樹, Dinh Tuan Tran, Joo-Ho Lee`, '40th Annual Conference of the Robotics Society of Japan (RSJ2022), Tokyo'],
  thesis: ['Assessing the Effectiveness of Mobility Strategies for Active Aquatic Surface Sensing Devices in Long-Term Water Environment Monitoring', fujii, 'Ritsumeikan University'],
  rsj2021: ['Simulation and field evaluation of station-keeping control for a small autonomous surface sensing device', tran, '39th Annual Conference of the Robotics Society of Japan (RSJ2021), Nagano (online)'],
  robomech2021: ['A control strategy for a small autonomous surface sensing device for long-term aquatic monitoring', tran, 'ROBOMECH 2021, Osaka (online)'],
  si2020: ['Long-term aquatic monitoring in the field with a small autonomous surface sensing device', tran, '21st SICE System Integration Division Annual Conference (SI2020), Fukuoka (online)'],
  rsj2019: ['Aquatic environmental monitoring with a small autonomous surface sensing device', yamazoe, '37th Annual Conference of the Robotics Society of Japan (RSJ2019), Tokyo'],
  robomech2019: ['Surface localization for a small autonomous aquatic sensing device', yamazoe, 'ROBOMECH 2019, Hiroshima'],
  robomech2018: ['Initial evaluation of a small station-keeping surface sensing device for long-term monitoring', yamazoe, 'ROBOMECH 2018, Fukuoka'],
  si2017: ['A small station-keeping surface sensing device for long-term environmental monitoring', yamazoe, '18th SICE System Integration Division Annual Conference (SI2017), Miyagi'],
  robomech2017: ['Generating a 3D map with projection priorities to determine optimal projection locations', yamazoe, 'ROBOMECH 2017, Fukushima'],
};

const terms = new Map([
  ['口頭発表', 'Oral presentation'],
  ['ポスター発表', 'Poster presentation'],
  ['査読あり', 'Peer reviewed'],
  ['優秀講演賞', 'Outstanding Presentation Award'],
  ['優秀講演表彰', 'Outstanding Presentation Award'],
  ['ベストプレゼンテーション表彰', 'Best Presentation Award'],
  ['若手講演賞', 'Young Presenter Award'],
]);

export function citationInEnglish(item: (typeof publications)[number]) {
  const translation = citations[item.id];
  const note = item.note?.split('・').map((part) => terms.get(part) ?? part).join(' · ');
  if (!translation) return { ...item, note };
  const [title, authors, venue] = translation;
  const code = item.venue.match(/, ((?:pp\.[\d-]+ \()?\d?[A-Z0-9]+-[A-Z]?\d+\)?)$/)?.[1];
  const place = code && !venue.includes(code) ? `${venue}, ${code}` : venue;
  return { ...item, language: 'en' as const, title, authors, venue: place, note };
}
