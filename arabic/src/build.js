const fs = require('fs'), path = require('path');
const days = [...require('./days1-5'), ...require('./days6-10'), ...require('./days11-15'), ...require('./days16-20')];
const ex = require('./extra');
const teacher = require('./teacher');
const videos = require('./videos');
const D = {days, letters: ex.letters, nonJoin: ex.nonJoin, groups: ex.groups, soundGroups: ex.soundGroups, extraSigns: ex.extraSigns,
  nums: ex.nums, test: ex.test, plan: ex.plan, music: ex.music, gulf: ex.gulfIntro, help: ex.help, alif: ex.alif, alifQ: ex.alifQ, alifPairs: ex.alifPairs, topics: ex.topics, teacher, videos};
const json = JSON.stringify(D).replace(/</g, '\\u003c');
const tpl = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
fs.writeFileSync(path.join(__dirname, '..', 'index.html'), tpl.replace('__DATA__', () => json));
console.log('days', days.length, 'words', days.reduce((a, d) => a + d.vocab.length, 0), 'bytes', json.length);
