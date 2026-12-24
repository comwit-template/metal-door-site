import { cva } from 'class-variance-authority'

/**
 * 링크와 버튼이 함께 쓰는 단추. 오른쪽 끝에 문틈의 빛이 한 줄 있고,
 * 가리키면 문이 열리듯 빛이 단추를 채운다.
 */
export const slitButton = cva(
  'relative isolate inline-flex h-[3.3em] items-center justify-center gap-[0.5em] overflow-hidden rounded-[3px] pr-[1.55em] pl-[1.35em] text-[clamp(16px,1.2vw,20px)] font-bold tracking-[-0.03em] whitespace-nowrap transition-colors duration-300 outline-none before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-[0.035] before:bg-(--slit) before:transition-transform before:duration-400 before:ease-[cubic-bezier(0.3,0,0.1,1)] hover:before:scale-x-100 focus-visible:ring-[3px] focus-visible:ring-(--slit) focus-visible:ring-offset-3 [&_svg]:size-[1.15em]',
  {
    variants: {
      tone: {
        door: 'bg-field text-white [--slit:var(--light)] hover:text-ink',
        light: 'bg-light text-ink [--slit:var(--ink)] hover:text-white',
        line: 'text-white shadow-[inset_0_0_0_1.5px_#ffffff8c] [--slit:var(--light)] hover:text-ink',
        paper: 'bg-white text-ink shadow-[inset_0_0_0_1px_#0a2c322e] [--slit:var(--light)]',
      },
    },
    defaultVariants: { tone: 'door' },
  },
)
