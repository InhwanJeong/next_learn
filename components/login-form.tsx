"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { PasswordInput } from "./ui/password-input";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="ml-6">
        <img src="/icons/logo.svg" width={320} height={57} />
      </div>
      <Card>
        <CardHeader className="text-center text-2xl font-semibold mb-4 mt-2">
          <CardTitle>로그인</CardTitle>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="me@example.com"
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">비밀번호</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline mr-4"
                  >
                    비밀번호를 잊으셨나요?
                  </a>
                </div>
                <PasswordInput
                  id="password"
                  type="password"
                  placeholder="************"
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Input id="remember" type="checkbox" className="h-4 w-4" />
                  <Label htmlFor="remember">로그인 상태 유지</Label>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Link href="/dashboard">
                  <Button type="submit" className="w-full">
                    로그인
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-4 text-xs text-gray-500">
              - 아직 계정이 없으신가요? &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <a href="/auth/sign-in" className="underline underline-offset-4">
                회원가입하기
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-xs text-gray-500 ml-4">
        * 로그인을 하시면{" "}
        <Link className="underline underline-offset-4" href="/terms">
          이용약관
        </Link>{" "}
        과 &nbsp;
        <Link className="underline underline-offset-4" href="/privacy-policy">
          개인정보 처리방침
        </Link>{" "}
        에 동의하게 됩니다.
      </div>
    </div>
  );
}
