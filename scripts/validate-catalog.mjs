import fs from 'node:fs';

const catalog = fs.readFileSync('src/data/catalog.ts', 'utf8');
const app = fs.readFileSync('App.tsx', 'utf8');
const progress = fs.readFileSync('src/lib/progress.ts', 'utf8');
const requiredBodies = ['FPSC', 'PPSC', 'SPSC', 'KPPSC', 'BPSC', 'STS', 'NTS'];
const requiredTracks = ['CSS Competitive Examination', 'Provincial Management Service (PMS)', 'Sindh Combined Competitive Examination (CCE)'];
const errors = [];
for (const body of requiredBodies) if (!catalog.includes("name:'" + body + "'")) errors.push('Missing recruiting body: ' + body);
for (const track of requiredTracks) if (!catalog.includes(track)) errors.push('Missing exam pathway: ' + track);
for (const marker of ['changeLanguage=async', "language==='ur'", 'اردو', 'صفحہ اول']) if (!app.includes(marker)) errors.push('Missing bilingual UI marker: ' + marker);
if (!progress.includes("language?:'en'|'ur'")) errors.push('Language preference is not represented in saved progress.');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Catalog checks passed: all 7 selected recruiting bodies, CSS/PMS/Sindh CCE tracks and saved English/Urdu language preference are present.');
