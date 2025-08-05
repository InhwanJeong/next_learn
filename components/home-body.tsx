import Link from "next/link";
import { Button } from "./ui/button";

export function HomeBody() {
  return (
    <Link href="/auth/dashboard">
      <Button>로그인</Button>
    </Link>
  );
}
