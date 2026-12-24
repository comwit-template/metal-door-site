/** 살짝 열린 문. 문틀 안에서 문짝이 비스듬히 열려 있다. 탭 아이콘과 공유 이미지도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 36" aria-hidden="true" className={className}>
      <path d="M0 36V0h30v36h-4.5V4.5h-21V36Z" fill="currentColor" />
      {/* 문짝은 바탕색 그대로 두고 문틈의 빛만 칠한다. */}
      <path d="M4.5 4.5h21V36H18V8.2Z" fill="var(--light, #ffcf86)" />
      <path d="M13.6 20.2h1.9v4.4h-1.9Z" fill="var(--light, #ffcf86)" />
    </svg>
  )
}
