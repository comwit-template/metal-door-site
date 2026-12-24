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
    // 파일 이름이 장소로 시작하면 되풀이하지 않는다: work/work-office.png → work-office
    const { name } = parse(file)
    const out = `public/site/${name.startsWith(place) ? name : `${place}-${name}`}`
    const photo = sharp(join(source, place, file)).rotate().resize(1448, 1086, { fit: 'cover' })
    await photo.clone().webp({ quality: 78 }).toFile(`${out}.webp`)
    await photo.clone().resize(720).webp({ quality: 74 }).toFile(`${out}-s.webp`)
    console.log(out)
  }
