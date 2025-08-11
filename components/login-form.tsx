"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { PasswordInput } from "./ui/password-input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

const formSchema = z.object({
  email: z.email("올바른 이메일 주소를 입력해주세요."),
  password: z.string().min(6, "비밀번호는 최소 6자 이상이어야 합니다."),
  remember: z.boolean().optional(),
});

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const res = await signIn("credentials", { ...values, redirect: false });

    if (res?.error === undefined && res?.ok) {
      router.push("/dashboard");
    } else {
      alert("로그인 실패: 이메일 또는 비밀번호를 확인하세요.");
    }
  }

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
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="flex flex-col gap-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="grid gap-3">
                      <FormLabel>이메일</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          id="email"
                          type="email"
                          placeholder="me@example.com"
                          required
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="grid gap-3">
                      <div className="flex items-center">
                        <FormLabel>비밀번호</FormLabel>
                        <a
                          href="#"
                          className="ml-auto inline-block text-sm underline-offset-4 hover:underline mr-4"
                        >
                          비밀번호를 잊으셨나요?
                        </a>
                      </div>
                      <FormControl>
                        <PasswordInput
                          {...field}
                          id="password"
                          type="password"
                          placeholder="************"
                          required
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="remember"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FormControl>
                          <Checkbox
                            id="remember"
                            checked={field.value ?? false}
                            onCheckedChange={(checked) =>
                              checked
                                ? field.onChange(true)
                                : field.onChange(false)
                            }
                            className="h-4 w-4"
                          />
                        </FormControl>
                        <FormLabel>로그인 상태 유지</FormLabel>
                      </div>
                    </FormItem>
                  )}
                />

                <FormControl className="flex flex-col gap-3">
                  <Button type="submit" className="w-full">
                    로그인
                  </Button>
                </FormControl>
              </div>
              <FormDescription className="mt-4 text-xs text-gray-500">
                - 아직 계정이 없으신가요? &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <a
                  href="/auth/sign-in"
                  className="underline underline-offset-4"
                >
                  회원가입하기
                </a>
              </FormDescription>
            </form>
          </Form>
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
