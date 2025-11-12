"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Leaf } from "lucide-react"
import Link from "next/link"

export function SignupForm() {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    birthday: "",
    phoneNumber: "",
  })

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Format data according to backend DTO
    const registrationData = {
      email: formData.email,
      pw: formData.password,
      username: formData.username,
      birthday: formData.birthday,
      phoneNumber: formData.phoneNumber,
    }

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registrationData),
      })

      if (response.ok) {
        console.log("Signup successful")
        // Redirect to login page
        window.location.href = "/login"
      } else {
        const error = await response.text()
        console.error("Signup failed:", error)
        alert(error)
      }
    } catch (error) {
      console.error("Network error:", error)
      alert("회원가입 중 오류가 발생했습니다.")
    }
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

          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">채커</h1>
            <p className="text-sm text-muted-foreground text-balance">
              친구들의 채식 라이프를 확인하고 <br />
              건강한 일상을 공유하세요.
            </p>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="w-full space-y-3">
            <Input
              type="email"
              placeholder="이메일"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="w-full bg-secondary border-border"
              required
            />
            <Input
              type="text"
              placeholder="사용자 이름"
              value={formData.username}
              onChange={(e) => handleChange("username", e.target.value)}
              className="w-full bg-secondary border-border"
              required
            />
            <Input
              type="password"
              placeholder="비밀번호 (8자 이상)"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="w-full bg-secondary border-border"
              minLength={8}
              required
            />
            <Input
              type="date"
              placeholder="생년월일 (YYYY-MM-DD)"
              value={formData.birthday}
              onChange={(e) => handleChange("birthday", e.target.value)}
              className="w-full bg-secondary border-border"
              required
            />
            <Input
              type="tel"
              placeholder="전화번호 (010-1234-5678)"
              value={formData.phoneNumber}
              onChange={(e) => handleChange("phoneNumber", e.target.value)}
              className="w-full bg-secondary border-border"
              pattern="[0-9]{3}-[0-9]{3,4}-[0-9]{4}"
              required
            />

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              가입하기
            </Button>
          </form>

          {/* Terms */}
          <p className="text-xs text-center text-muted-foreground text-balance">
            가입하면 채커의 <button className="font-semibold hover:underline">약관</button>,{" "}
            <button className="font-semibold hover:underline">데이터 정책</button> 및{" "}
            <button className="font-semibold hover:underline">쿠키 정책</button>에 동의하게 됩니다.
          </p>
        </div>
      </Card>

      {/* Login Link */}
      <Card className="p-6 text-center border border-border">
        <p className="text-sm">
          계정이 있으신가요?{" "}
          <Link href="/login" className="font-semibold text-primary hover:text-primary/80">
            로그인
          </Link>
        </p>
      </Card>
    </div>
  )
}
