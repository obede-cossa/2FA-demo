"use client"

import { useState } from "react"
import { LoginForm } from "@/components/login-form"
import { OTPForm } from "@/components/otp-form"
import { AcademicContent } from "@/components/academic-content"
import { Shield } from "lucide-react"

type AuthStep = "login" | "otp" | "success"

export default function Home() {
  const [step, setStep] = useState<AuthStep>("login")
  const [email, setEmail] = useState("")
  const [userId, setUserId] = useState("")
  const [userName, setUserName] = useState("")

  const handleLoginSuccess = (userEmail: string, uid: string) => {
    setEmail(userEmail)
    setUserId(uid)
    setStep("otp")
  }

  const handleOTPSuccess = (name: string) => {
    setUserName(name)
    setStep("success")
  }

  const handleLogout = () => {
    setStep("login")
    setEmail("")
    setUserId("")
    setUserName("")
  }

  const handleBack = () => {
    setStep("login")
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
      {step === "success" ? (
        <AcademicContent userName={userName} onLogout={handleLogout} />
      ) : (
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-primary p-3">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">2FA Demo</h1>
            <p className="text-muted-foreground">Autenticação de Dois Fatores</p>
          </div>

          {step === "login" && <LoginForm onSuccess={handleLoginSuccess} />}
          {step === "otp" && <OTPForm email={email} userId={userId} onSuccess={handleOTPSuccess} onBack={handleBack} />}

          <div className="text-center text-xs text-muted-foreground">
            <p>Demonstração de fluxo de autenticação 2FA com Supabase e Resend</p>
          </div>
        </div>
      )}
    </main>
  )
}
