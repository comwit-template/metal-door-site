// 문 그림의 철판과 유리, 첫 화면의 벽과 안쪽 사진을 홈페이지에 쓰는 크기로 만든다.
//   node scripts/surface.mjs <원본 폴더>     원본 폴더: {steel,glass,wall,room}.png
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/surface.mjs <원본 폴더>')
mkdirSync('public/site/door', { recursive: true })
const save = async (name, image, quality) => {
  const { width, height } = await image.webp({ quality }).toFile(`public/site/door/${name}.webp`)
  console.log(name, width, height)
}
// 결을 조금 또렷하게 하고 평균을 중간 회색으로 맞춘다. 색은 화면에서 섞는다.
await save('steel', sharp(`${source}/steel.png`).resize(640).grayscale().linear(1.7, 128 - 1.7 * 140), 80)
await save('glass', sharp(`${source}/glass.png`).resize(420).modulate({ saturation: 0.62, brightness: 1.12 }), 74)
await save('wall', sharp(`${source}/wall.png`), 82)
await save('wall-m', sharp(`${source}/wall.png`).resize({ height: 900 }).extract({ left: 400, top: 0, width: 800, height: 900 }), 80)
await save('room', sharp(`${source}/room.png`), 80)
await save('room-s', sharp(`${source}/room.png`).resize(480), 74)
