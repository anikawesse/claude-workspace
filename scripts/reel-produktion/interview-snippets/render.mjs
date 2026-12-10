// Rendert Clips: node render.mjs [n,n,...]
import fs from "fs";
import { execFileSync } from "child_process";
const dir = new URL(".", import.meta.url).pathname.replace(/^\/(\w:)/, "$1");
const FF = "C:/Users/Olive/AppData/Local/CapCut/Apps/6.6.1.2640/ffmpeg.exe";
const IN = "C:/Users/Olive/Desktop/sabine_interview_v1 (1080p).mp4";
const OUT = "C:/Users/Olive/Desktop/Snippets Sabine";
fs.mkdirSync(OUT, { recursive: true });
const plan = JSON.parse(fs.readFileSync(dir + "plan.json", "utf8"));
const only = process.argv[2] ? process.argv[2].split(",").map(Number) : null;
for (const c of plan) {
  if (only && !only.includes(c.n)) continue;
  const pre = Math.max(0, c.S2 - 2);
  const len = c.E2 - pre + 1;
  const segs = c.segs.map(([a, b]) => [a - pre, b - pre]);
  let f = "";
  segs.forEach(([a, b], i) => {
    f += `[0:v]trim=${a.toFixed(3)}:${b.toFixed(3)},setpts=PTS-STARTPTS[v${i}];`;
    f += `[0:a]atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=PTS-STARTPTS[a${i}];`;
  });
  f += segs.map((_, i) => `[v${i}][a${i}]`).join("") + `concat=n=${segs.length}:v=1:a=1[cv][ca];`;
  f += `[cv]crop=806:806:640:137,split[x][y];[x]scale=1080:1920,gblur=sigma=50,setsar=1[bg];[y]scale=1080:1080,setsar=1[fg];[bg][fg]overlay=0:400[base];`;
  f += `[1:v]format=rgba[sub];[base][sub]overlay=0:0:eof_action=repeat,format=yuv420p[vout];`;
  const d = c.dur;
  f += `[ca]highpass=f=80,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,afade=t=in:d=0.08,afade=t=out:st=${(d - 0.2).toFixed(2)}:d=0.2[aout]`;
  const out = `${OUT}/Sabine ${c.file}.mp4`;
  const args = ["-hide_banner", "-v", "error", "-y", "-ss", pre.toFixed(3), "-t", len.toFixed(3), "-i", IN,
    "-f", "concat", "-safe", "0", "-i", `${dir}ov/${c.n}/list.txt`,
    "-filter_complex", f, "-map", "[vout]", "-map", "[aout]", "-t", d.toFixed(3),
    "-c:v", "h264_qsv", "-global_quality", "21", "-look_ahead", "0", "-r", "30000/1001",
    "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", out];
  const t0 = Date.now();
  try { execFileSync(FF, args, { stdio: ["ignore", "inherit", "inherit"] }); console.log(`${c.n} ok ${((Date.now() - t0) / 1000).toFixed(0)}s`); }
  catch (e) { console.log(`${c.n} FEHLER`); }
}
