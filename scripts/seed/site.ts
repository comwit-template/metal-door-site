import 'server-only'
import type { ImageAsset } from '../../src/lib/image'
import type { SiteContent } from '../../src/lib/site'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository, workRepository } from '../../src/server/repository'

const { content, works } = sampleData

/** 견본이 쓰는 사진. 키는 `/site/villa-before.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const images = [
    content.hero.room,
    content.contact.image,
    content.contact.imageTall,
    ...content.door.handles.map((handle) => handle.image),
    ...content.services.map((service) => service.image),
    ...works.flatMap((work) => work.photos.map((photo) => photo.image)),
  ]
  return Object.fromEntries(images.map(({ url }) => [url, `public${url}`]))
}

/**
 * 견본 업체 정보, 화면 문구, 작업 기록를 DB로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 관리자가 고친 내용은 덮지 않고, 지운 기록를 되살리지 않는다.
 */
export async function seedSite(photos: Record<string, ImageAsset>) {
  const uploaded = <T extends { image: ImageAsset }>(item: T): T => ({
    ...item,
    image: photos[item.image.url],
  })

  // 목록은 최근 순서다. 뒤에서부터 넣어야 견본과 같은 순서로 보인다.
  const started = Date.now()
  let added = 0
  for (const [index, { id, ...work }] of works.toReversed().entries()) {
    if (await workRepository.exists(id)) continue
    await workRepository.create(
      { ...work, photos: work.photos.map(uploaded) },
      id,
      new Date(started + index),
    )
    added += 1
  }

  const siteKept = (await siteRepository.find()) !== null
  if (!siteKept)
    await siteRepository.save({
      ...content,
      hero: { ...content.hero, room: photos[content.hero.room.url] },
      door: { ...content.door, handles: content.door.handles.map(uploaded) },
      services: content.services.map(uploaded),
      contact: {
        ...uploaded(content.contact),
        imageTall: photos[content.contact.imageTall.url],
      },
    } satisfies SiteContent)
  return { added, siteKept }
}
