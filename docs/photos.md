# 사진과 그림 기록

사진과 그림은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 실제 현장이나 업체, 사람이 아닙니다.

## 현장 사진

파일은 `public/site/{장소}-{before,during,after}.webp`와 `public/site/work-{일}.webp`(1120×1400)이고, `-s`가 붙은 것은 목록에 쓰는 작은 파일(720×540)입니다. 원본을 `{장소}/{before,during,after}.png`로 두고 `node scripts/photos.mjs <원본 폴더>`를 실행하면 두 크기가 함께 만들어집니다.

- 한 곳의 사진은 한 대화에서 만듭니다. 뒤의 장은 "앞 사진을 고친 것"이라고 말해야 벽, 바닥, 계단이 같은 자리에 남고 전후 비교가 맞습니다.
- 새것처럼 반짝이는 곳, 영화 같은 빛은 피합니다. 작업 기록은 평범한 곳을 기록용으로 찍은 느낌이어야 합니다. 만드는 것(`editorial`)만 낮은 빛 하나로 찍은 화보입니다.
- 읽히는 글자가 없는지, 손 모양이 자연스러운지, 경첩과 손잡이가 서로 반대쪽에 있는지 열어 보고 확인합니다.

## 문의 부속과 철판

문 그림은 `src/lib/components/door/`가 그리고, 손잡이, 경첩, 도어클로저, 철판의 결, 유리만 사진을 씁니다. 파일은 `public/site/door/`에 있습니다.

- 배경 없는 부속은 자홍색 배경으로 만든 뒤 `node scripts/cutout.mjs <그림.png> <왼쪽부터 이름,이름> [긴 변]`을 실행하면 배경을 빼고 하나씩 나눕니다.
- 손잡이는 정면에서 본 모습이고 레버가 왼쪽을 향해야 합니다. 경첩이 왼쪽인 문에 달린 모습이고, 오른쪽이면 화면이 뒤집어 그립니다.
- 손잡이를 더하려면 그림을 만들고 `src/lib/sample-site/content.ts`의 `door.handles`에 실제 크기(mm)를 적습니다. 연결한 뒤에는 관리자의 문 선택지에서 넣습니다.
- 철판, 유리, 벽, 문 안쪽은 `node scripts/surface.mjs <원본 폴더>`로 만듭니다. 벽 사진은 넓은 것과 세로로 만든 것(`tall/wall-m.png`) 모두 아래 18%가 바닥이어야 첫 화면의 문이 바닥선에 섭니다.

## 문의 부속 (`parts`)

**레버, 둥근 손잡이, 도어락**

> Studio product photograph, crisp focus, soft even daylight from the upper left, realistic brushed stainless steel with subtle believable reflections. Camera is EXACTLY straight-on (orthographic front elevation), no perspective, no tilt. Background is one perfectly flat, uniform pure magenta (#FF00FF) filling the whole frame, with NO wall, NO door, NO cast shadow, NO reflection of the surroundings, NO gradient and no magenta tint on the metal. No text, letters, numbers, logos. Landscape image containing exactly 3 separate door hardware pieces in one row, left to right, far apart, none touching: (1) a door lever handle on a small round rose, the rose at the RIGHT end and the straight lever bar pointing horizontally to the LEFT, with a separate small round keyhole escutcheon directly below the rose connected by a slim vertical backplate so it is one piece; (2) a classic round door knob on a round rose with a small keyhole in its center, seen from the front; (3) a slim modern Korean digital door lock: a tall narrow matte-black glass panel, completely blank and dark with no digits, with a brushed steel lever at its lower part pointing to the LEFT.

**긴 손잡이, 밀대**

> Studio product photograph, crisp focus, soft even daylight from the upper left, realistic brushed stainless steel with subtle believable reflections. Camera is EXACTLY straight-on (orthographic front elevation), no perspective, no tilt. Background is one perfectly flat, uniform pure magenta (#FF00FF) filling the whole frame, with NO wall, NO door, NO cast shadow, NO reflection of the surroundings, NO gradient and no magenta tint on the metal. No text, letters, numbers, logos. Landscape image containing exactly 2 separate door hardware pieces side by side, far apart, not touching: (1) on the left, one tall slim vertical tubular pull bar handle, standing upright, very tall and narrow, with two short mounting posts; (2) on the right, one long horizontal commercial push bar (panic exit bar) for a door, wide and low, brushed steel housing with a dark end cap at each end.

**도어클로저, 경첩**

> Studio product photograph, crisp focus, soft even daylight from the upper left, realistic brushed stainless steel with subtle believable reflections. Camera is EXACTLY straight-on (orthographic front elevation), no perspective, no tilt. Background is one perfectly flat, uniform pure magenta (#FF00FF) filling the whole frame, with NO wall, NO door, NO cast shadow, NO reflection of the surroundings, NO gradient and no magenta tint on the metal. No text, letters, numbers, logos. Landscape image containing exactly 2 separate door hardware pieces side by side, far apart, not touching: (1) on the left, one surface-mounted overhead door closer in silver: a wide low rectangular body with a folded two-piece arm above it, front elevation; (2) on the right, one steel butt hinge knuckle seen from the front when the door is closed: only the narrow vertical cylindrical barrel with five knuckles, very tall and narrow.

## 철판, 유리, 첫 화면 (`surface`)

**철판의 결**

> Square image. Straight-on flat material scan, perfectly even lighting, no vignette, no objects, no edges, no text, no logos, fills the entire frame. Neutral mid-grey (#8c8c8c) powder-coated steel door sheet with extremely fine satin orange-peel grain, very subtle vertical brushed variation and hardly visible waviness. Clean, new, no scratches, no rust.

**유리창**

> Portrait 3:4 image. Straight-on flat material scan, perfectly even lighting, no vignette, no objects, no edges, no text, no logos, fills the entire frame. A pane of lightly frosted safety glass seen from a dark hallway, with soft warm amber evening light glowing behind it: smooth out-of-focus gradient from pale warm yellow in the middle to deeper amber at the borders. No frame, no window bars, no wire mesh.

**벽과 바닥**

> Wide landscape 16:9 architectural photograph, perfectly frontal and symmetrical, camera at eye level: an empty, very dim, quiet hall. One seamless matte wall in very dark petrol green-blue mineral plaster (#0f2a2d), extremely subtle hand-trowelled texture, no seams, no panels, falling off to near black at the left and right edges, a barely lighter area in the middle. It meets a dark honed stone floor in a straight horizontal line exactly at 82 percent of the image height; the floor fills the bottom 18 percent, matte with a faint soft reflection. Refined, expensive, calm. No door, no opening, no baseboard, no objects, no lamps, no people, no text.

**문 안쪽**

> Portrait 3:4 photo, perfectly frontal and symmetrical one-point perspective, camera at eye level in the middle: the inside of a small Korean building hall just before sunset, flooded with warm golden light. Pale warm plaster walls, light terrazzo floor running straight toward the viewer, at the far end a tall steel-framed window with soft blown-out golden sunlight, on the right side a slim dark steel staircase with a simple vertical-bar handrail going up, one leafy potted olive tree on the left at the far end. Long soft window light on the floor. Inviting, calm, bright. No people, no text.

## 계단실 방화문 (`stairwell`)

**작업 전**

> Landscape 4:3 photo. Honest documentary snapshot taken on an Android phone by a small Korean metalwork and door company for its work records: eye-level, handheld, 26mm lens, deep focus, clear natural light, true-to-life clean colors, no cinematic grading, no HDR glow. Ordinary Korean neighbourhood building, not a stylish interior. No readable text, letters, numbers, logos, signs or watermarks anywhere. No people. The stairwell landing of an old Korean commercial building: in the middle one old single grey-painted steel fire door in a steel frame, dented, rust stains along the bottom, peeling paint, worn round knob, a tired door closer; terrazzo floor, cream lower wall paint, concrete stairs with a handrail on the left side.

**작업 중**

> The same place from the EXACT same camera position and framing, in the middle of the work: the old door is gone, the bare steel frame opening is being leveled; One adult Korean metalworker in a plain dark-teal work jacket, charcoal trousers and leather work gloves, face turned away or hidden, natural correct hands, correct tools. is kneeling and checking the new frame with a long spirit level, a cordless drill on the floor on a cloth. No readable text or logos.

**작업 후**

> Edit of the first photo of this same place: EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid. Walls, floor, ceiling and surroundings stay at the same pixel positions with the same material and color. Only this changed: the old door and frame are replaced with a new smooth deep-teal powder-coated steel door and matching frame, stainless lever handle, new silver door closer, straight even gaps. The area is swept clean. Nothing else is renovated or repainted. No people.

## 빌라 현관문 (`villa`)

**작업 전**

> Landscape 4:3 photo. Honest documentary snapshot taken on an Android phone by a small Korean metalwork and door company for its work records: eye-level, handheld, 26mm lens, deep focus, clear natural light, true-to-life clean colors, no cinematic grading, no HDR glow. Ordinary Korean neighbourhood building, not a stylish interior. No readable text, letters, numbers, logos, signs or watermarks anywhere. No people. The narrow shared corridor of an old Korean low-rise villa apartment: one worn brown steel apartment front door with faded film peeling at the edges, scratches around an old lock, a small mail slot, small gap of light under the door; white painted wall, grey tile floor, a small window on the right side.

**작업 후**

> Edit of the first photo of this same place: EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid. Walls, floor, ceiling and surroundings stay at the same pixel positions with the same material and color. Only this changed: the door and frame are replaced with a new plain warm-ivory steel front door with a slim blank black digital lock with lever, tight rubber seal, clean silicone line around the frame. The area is swept clean. Nothing else is renovated or repainted. No people.

## 옥상 난간 (`rooftop`)

**작업 전**

> Landscape 4:3 photo. Honest documentary snapshot taken on an Android phone by a small Korean metalwork and door company for its work records: eye-level, handheld, 26mm lens, deep focus, clear natural light, true-to-life clean colors, no cinematic grading, no HDR glow. Ordinary Korean neighbourhood building, not a stylish interior. No readable text, letters, numbers, logos, signs or watermarks anywhere. No people. The flat rooftop of a four-storey Korean building with green waterproof paint on the floor: a low old parapet with a rusty, bent thin pipe railing, some bars missing, orange rust streaks on the concrete; low-rise brick houses and a clear sky behind.

**작업 중**

> The same place from the EXACT same camera position and framing, in the middle of the work: the rusty railing is removed, new dark steel posts are bolted to the parapet at even spacing, two finished railing sections lie on a blanket on the floor; One adult Korean metalworker in a plain dark-teal work jacket, charcoal trousers and leather work gloves, face turned away or hidden, natural correct hands, correct tools. is tightening a base plate bolt with a wrench. No readable text or logos.

**작업 후**

> Edit of the first photo of this same place: EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid. Walls, floor, ceiling and surroundings stay at the same pixel positions with the same material and color. Only this changed: the old railing is replaced with a new taller straight dark-charcoal steel railing with even vertical bars and a flat top rail, neat base plates. The area is swept clean. Nothing else is renovated or repainted. No people.

## 바깥 계단 (`stairs`)

**작업 전**

> Landscape 4:3 photo. Honest documentary snapshot taken on an Android phone by a small Korean metalwork and door company for its work records: eye-level, handheld, 26mm lens, deep focus, clear natural light, true-to-life clean colors, no cinematic grading, no HDR glow. Ordinary Korean neighbourhood building, not a stylish interior. No readable text, letters, numbers, logos, signs or watermarks anywhere. No people. The outside wall of a two-storey Korean red-brick house with an old exterior steel staircase going up from left to right to the second-floor door: flaking paint, heavy rust, a worn-through tread, wobbly thin handrail; small concrete yard, a plastic planter.

**작업 후**

> Edit of the first photo of this same place: EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid. Walls, floor, ceiling and surroundings stay at the same pixel positions with the same material and color. Only this changed: the staircase is replaced with a new sturdy steel staircase in the same position and slope, dark charcoal paint, anti-slip checker-plate treads, solid handrail with vertical bars. The area is swept clean. Nothing else is renovated or repainted. No people.

## 가게 앞면 (`shop`)

**작업 전**

> Landscape 4:3 photo. Honest documentary snapshot taken on an Android phone by a small Korean metalwork and door company for its work records: eye-level, handheld, 26mm lens, deep focus, clear natural light, true-to-life clean colors, no cinematic grading, no HDR glow. Ordinary Korean neighbourhood building, not a stylish interior. No readable text, letters, numbers, logos, signs or watermarks anywhere. No people. The front of a small empty ground-floor shop in a Korean side street: old dull aluminium window frames with cracked sealant, a sagging glass door, a yellowed film on the glass, plain tiled wall around it, blank fascia with no sign.

**작업 후**

> Edit of the first photo of this same place: EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid. Walls, floor, ceiling and surroundings stay at the same pixel positions with the same material and color. Only this changed: the old frames are replaced with slim black steel-framed windows and a slim black steel glass door with a long vertical pull handle, clear clean glass, warm lights on inside an empty bright room. The area is swept clean. Nothing else is renovated or repainted. No people.

## 창고 문 수리 (`repair`)

**작업 전**

> Landscape 4:3 photo. Honest documentary snapshot taken on an Android phone by a small Korean metalwork and door company for its work records: eye-level, handheld, 26mm lens, deep focus, clear natural light, true-to-life clean colors, no cinematic grading, no HDR glow. Ordinary Korean neighbourhood building, not a stylish interior. No readable text, letters, numbers, logos, signs or watermarks anywhere. No people. A closer view of a white steel door to an office storage room that no longer shuts: the leaf sags on its hinges and scrapes the vinyl floor with a curved scratch mark, the gap at the top is slanted, the overhead door closer leaks and its arm hangs loose, the lever droops.

**작업 후**

> Edit of the first photo of this same place: EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid. Walls, floor, ceiling and surroundings stay at the same pixel positions with the same material and color. Only this changed: the same white door now hangs perfectly straight and is fully closed with even gaps on all sides, a new silver door closer is mounted, a new straight stainless lever, new hinges. The door itself is the same one, wiped clean. The area is swept clean. Nothing else is renovated or repainted. No people.

## 만드는 것과 연락처 (화보) (`editorial`)

**방화문**

> Portrait 4:5 photograph. Architecture magazine photography, medium format, natural light only, restrained palette of deep petrol green, warm grey, pale stone and brushed steel, rich soft shadows, one low warm light source, fine real material texture, very quiet composition with generous empty space, expensive and understated. No readable text, letters, numbers, logos or watermarks. All six photographs of this series look like one campaign shot on one day in one building. A single tall flush steel door in deep petrol green stands a hand-width open in a dark plaster wall; a blade of warm light falls through the gap onto the stone floor and grazes the brushed steel lever. No people.

**철제 현관문**

> Portrait 4:5 photograph. Architecture magazine photography, medium format, natural light only, restrained palette of deep petrol green, warm grey, pale stone and brushed steel, rich soft shadows, one low warm light source, fine real material texture, very quiet composition with generous empty space, expensive and understated. No readable text, letters, numbers, logos or watermarks. All six photographs of this series look like one campaign shot on one day in one building. The quiet entry of a Korean home seen from inside: a tall plain steel front door in warm grey half open, late sun entering low across a pale stone floor and one wooden bench, a slim blank black digital lock on the door. No people.

**난간**

> Portrait 4:5 photograph. Architecture magazine photography, medium format, natural light only, restrained palette of deep petrol green, warm grey, pale stone and brushed steel, rich soft shadows, one low warm light source, fine real material texture, very quiet composition with generous empty space, expensive and understated. No readable text, letters, numbers, logos or watermarks. All six photographs of this series look like one campaign shot on one day in one building. A slim dark steel railing with even vertical bars on a terrace, late sun throwing long regular shadows of the bars across a pale plaster wall and floor. No people.

**철제 계단**

> Portrait 4:5 photograph. Architecture magazine photography, medium format, natural light only, restrained palette of deep petrol green, warm grey, pale stone and brushed steel, rich soft shadows, one low warm light source, fine real material texture, very quiet composition with generous empty space, expensive and understated. No readable text, letters, numbers, logos or watermarks. All six photographs of this series look like one campaign shot on one day in one building. A minimal folded-steel staircase with a thin handrail rising along a pale plaster wall, one shaft of warm light crossing the treads, deep soft shadow below. No people.

**금속 창호**

> Portrait 4:5 photograph. Architecture magazine photography, medium format, natural light only, restrained palette of deep petrol green, warm grey, pale stone and brushed steel, rich soft shadows, one low warm light source, fine real material texture, very quiet composition with generous empty space, expensive and understated. No readable text, letters, numbers, logos or watermarks. All six photographs of this series look like one campaign shot on one day in one building. A tall slim black steel-framed glass partition and door in an empty calm room, low sun casting the grid as a long soft shadow over a pale stone floor. No people.

**문 수리**

> Portrait 4:5 photograph. Architecture magazine photography, medium format, natural light only, restrained palette of deep petrol green, warm grey, pale stone and brushed steel, rich soft shadows, one low warm light source, fine real material texture, very quiet composition with generous empty space, expensive and understated. No readable text, letters, numbers, logos or watermarks. All six photographs of this series look like one campaign shot on one day in one building. Close view of the edge of a petrol green steel door with a finely machined brushed steel hinge; the gloved hand of one adult craftsman holds a screwdriver to one screw, face out of frame, natural correct fingers, a soft warm rim of light through the gap of the door.

**맨 아래 연락처**

> Wide landscape 16:9 photograph. Architecture magazine photography, medium format, natural light only, restrained palette of deep petrol green, warm grey, pale stone and brushed steel, rich soft shadows, one low warm light source, fine real material texture, very quiet composition with generous empty space, expensive and understated. No readable text, letters, numbers, logos or watermarks. A completely dark empty room; in the right third one tall door stands slightly open and a single narrow blade of warm light comes through the gap, runs diagonally over the dark stone floor toward the lower left and climbs softly up the wall. Two thirds of the frame stay almost black and empty. No people.

## 휴대폰용 세로 사진 (`tall`)

**첫 화면의 벽 (넓은 벽 사진을 참고로)**

> Edit of reference image 1 (the empty dark petrol wall and stone floor) recomposed as a tall PORTRAIT 9:16 photograph for a phone screen: the SAME wall material, colour, trowel texture, light falloff and the same dark honed stone floor, perfectly frontal and symmetrical. The straight horizontal line where wall meets floor is exactly at 82 percent of the image height; the floor fills the bottom 18 percent. The upper middle is very slightly lighter, edges fall off to near black. No door, no opening, no baseboard, no objects, no people, no text.

**맨 아래 연락처 (넓은 사진을 참고로)**

> Edit of reference image 2 (the dark room with one door slightly open) recomposed as a PORTRAIT 4:5 photograph for a phone screen: the SAME room, the same deep petrol door with the same brushed lever, the same single narrow blade of warm light and colours. The whole door stands fully visible in the right half of the frame, its top at about 14 percent and its bottom at about 60 percent of the image height; the blade of light runs diagonally over the dark stone floor toward the lower left. The lower third and the left side stay calm and dark so small text can sit there. No people, no text.
