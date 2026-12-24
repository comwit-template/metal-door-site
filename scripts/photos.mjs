// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진(긴 변 1448)과 목록용 작은 사진(720, `-s`).
//   node scripts/photos.mjs <원본 폴더>     원본 폴더: {장소}/{before,during,after}.png
// 손잡이처럼 배경이 없는 그림은 scripts/cutout.mjs 로, 철판과 벽은 scripts/surface.mjs 로 만든다.
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
mkdirSync('public/site', { recursive: true })
const places = readdirSync(source, { withFileTypes: true }).filter(
  (entry) => entry.isDirectory() && !['parts', 'surface'].includes(entry.name),
)
for (const { name: place } of places)
  for (const file of readdirSync(join(source, place)).filter((file) => /\.(png|jpe?g|webp)$/.test(file))) {
    // 휴대폰용 벽은 surface.mjs 가 만들고, ref 는 사진을 만들 때 쓴 참고 그림이다.
    if (/^(wall-m|ref\d)/.test(file)) continue
    // 화보(editorial)는 파일 이름을 그대로 쓴다: editorial/work-fire.png → work-fire
    const { name } = parse(file)
    const out = `public/site/${['editorial', 'tall'].includes(place) ? name : `${place}-${name}`}`
    // 만드는 것은 세로로, 연락처의 어두운 방은 원래 비율로 둔다.
    const [width, height] = !['editorial', 'tall'].includes(place) ? [1448, 1086] : name === 'slit' ? [1672, 941] : [1120, 1400]
    const photo = sharp(join(source, place, file)).rotate().resize(width, height, { fit: 'cover' })
    await photo.clone().webp({ quality: name.startsWith('slit') ? 92 : 78 }).toFile(`${out}.webp`)
    await photo.clone().resize(720).webp({ quality: 74 }).toFile(`${out}-s.webp`)
    console.log(out)
  }
