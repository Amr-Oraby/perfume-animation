const fs = require('fs');
const lines = fs.readFileSync('C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/.system_generated/logs/transcript_full.jsonl', 'utf8').split('\n');
for (let l of lines) {
  if (!l) continue;
  const j = JSON.parse(l);
  if (j.step_index === 236) {
    const raw = j.tool_calls[0].args.Content;
    const idx = raw.indexOf('return (');
    fs.writeFileSync('e:/animtion/scratch/original_jsx.txt', raw.substring(idx));
    console.log('Saved un-truncated original JSX to scratch/original_jsx.txt, length:', raw.length - idx);
    break;
  }
}

