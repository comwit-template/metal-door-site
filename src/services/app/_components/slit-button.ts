import { cva } from 'class-variance-authority'

/**
 * 링크와 버튼이 함께 쓰는 단추. 오른쪽 끝에 문틈의 빛이 가늘게 한 줄 있고,
 * 가리키면 문이 열리듯 빛이 단추를 채운다.
 */
export const slitButton = cva(
  'relative isolate inline-flex h-[3.2em] items-center justify-center gap-[0.6em] overflow-hidden px-[1.6em] text-[clamp(15px,1.08vw,17px)] font-medium tracking-[-0.02em] whitespace-nowrap transition-colors duration-300 outline-none before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-[0.014] before:bg-(--slit) before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.3,0,0.1,1)] hover:before:scale-x-100 focus-visible:ring-2 focus-visible:ring-(--slit) focus-visible:ring-offset-3 [&_svg]:size-[1.1em] [&_svg]:stroke-[1.5]',
  {
    variants: {
      tone: {
        door: 'bg-ink text-white [--slit:var(--light)] hover:text-ink',
        light: 'bg-light text-ink [--slit:#ffffff]',
        line: 'text-white shadow-[inset_0_0_0_1px_#ffffff59] [--slit:var(--light)] hover:text-ink',
        paper: 'text-ink shadow-[inset_0_0_0_1px_#0b1f2259] [--slit:var(--ink)] hover:text-white',
      },
    },
    defaultVariants: { tone: 'door' },
  },
)
