import Link from "next/link";

import { slitButton } from "@/services/app/_components/slit-button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-start justify-center gap-6 bg-field px-[8vw] text-white">
      <h1 className="type-title">페이지를 찾을 수 없습니다.</h1>
      <p className="type-body">입력한 주소를 확인해 주세요.</p>
      <Link href="/" className={slitButton({ tone: "light" })}>
        홈으로 가기
      </Link>
    </main>
  );
}
