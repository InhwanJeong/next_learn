"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { PasswordInput } from "./ui/password-input";
import { Separator } from "@/components/ui/separator";

export function SignInForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex justify-center">
        <img src="/icons/logo.svg" width={320} height={57} />
      </div>
      <Card className="w-[512px]">
        <CardHeader className="text-center text-2xl font-semibold mb-4 mt-2">
          <CardTitle>회원가입</CardTitle>
          <CardDescription>
            원활한 서비스 이용을 위해 아래 정보를 입력해 주세요.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col space-y-6">
          <div className="flex flex-row-reverse">
            <div className="flex items-start gap-2">
              <div className="text-red-500 align-super text-xs">*</div>
              <CardDescription>필수 입력사항</CardDescription>
            </div>
          </div>
          <Separator />
        </CardContent>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">
                  <div className="flex items-start gap-2">
                    <div>이메일</div>
                    <div className="text-red-500 align-super text-xs">*</div>
                  </div>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="이메일을 입력해주세요"
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">
                    <div className="flex items-start gap-2">
                      <div>비밀번호</div>
                      <div className="text-red-500 align-super text-xs">*</div>
                    </div>
                  </Label>
                </div>
                <PasswordInput
                  id="password"
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">
                    <div className="flex items-start gap-2">
                      <div>비밀번호 확인</div>
                      <div className="text-red-500 align-super text-xs">*</div>
                    </div>
                  </Label>
                </div>
                <PasswordInput
                  id="password_confirm"
                  type="password"
                  placeholder="비밀번호를 다시 입력해주세요"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">
                  <div className="flex items-start gap-2">
                    <div>이름</div>
                    <div className="text-red-500 align-super text-xs">*</div>
                  </div>
                </Label>
                <Input
                  id="user_name"
                  type="email"
                  placeholder="이름을 입력해주세요"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">
                  <div className="flex items-start gap-2">
                    <div>생년월일</div>
                    <div className="text-red-500 align-super text-xs">*</div>
                  </div>
                </Label>
                <Input
                  id="birth"
                  type="email"
                  placeholder="예) 940715"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">
                  <div className="flex items-start gap-2">
                    <div>연락처</div>
                    <div className="text-red-500 align-super text-xs">*</div>
                  </div>
                </Label>
                <Input
                  id="phone"
                  type="email"
                  placeholder="연락처를 입력해주세요"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label>과목</Label>
                <Input
                  id="subject"
                  placeholder="과목을 입력해주세요"
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Input id="user" type="checkbox" className="h-4 w-4" />
                  <Label htmlFor="remember">
                    [필수] 개인정보처리방침(관리자용)에 동의합니다.
                  </Label>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Input id="use" type="checkbox" className="h-4 w-4" />
                  <Label htmlFor="remember">
                    [필수] 사이러스 플랫폼 선생님 관리자 이용약관에 동의합니다.
                  </Label>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Link href="/">
                  <Button type="submit" className="w-full">
                    회원가입
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-4 text-xs text-gray-500">
              - 이미 계정이 있으신가요? &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <a href="/" className="underline underline-offset-4">
                로그인하기
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
