"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Leaf } from "lucide-react"
import Link from "next/link"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    // TODO: Implement login logic with Spring Boot backend
    console.log("Login attempt:", { email })
  }

  return (
    <div className="w-full max-w-sm space-y-4">
      <Card className="p-10 border border-border">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
              <Leaf className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-center">채커</h1>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="w-full space-y-3">
            <Input
              type="email"
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-secondary border-border"
              required
            />
            <Input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-secondary border-border"
              required
            />
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              로그인
            </Button>
          </form>

          {/* Divider */}
          <div className="flex w-full items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm text-muted-foreground font-medium">또는</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Forgot Password */}
          <button className="text-sm text-foreground/60 hover:text-foreground">비밀번호를 잊으셨나요?</button>
        </div>
      </Card>

      {/* Sign Up Link */}
      <Card className="p-6 text-center border border-border">
        <p className="text-sm">
          계정이 없으신가요?{" "}
          <Link href="/signup" className="font-semibold text-primary hover:text-primary/80">
            가입하기
          </Link>
        </p>
      </Card>

      {/* Download App */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-4">앱 다운로드</p>
        <div className="flex justify-center gap-2">
          <Button variant="outline" size="sm" className="text-xs bg-transparent">
            App Store
          </Button>
          <Button variant="outline" size="sm" className="text-xs bg-transparent">
            Google Play
          </Button>
        </div>
      </div>
    </div>
  )
}
