import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { sendOTPEmail } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email e senha são obrigatórios" }, { status: 400 })
    }

    const supabase = await createClient()

    // Autenticar com Supabase
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError || !authData.user) {
      return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 })
    }

    // Gerar código OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000) // 5 minutos

    // Deletar códigos OTP antigos do usuário
    await supabase.from("otp_codes").delete().eq("user_id", authData.user.id)

    // Criar novo código OTP no banco
    const { error: otpError } = await supabase.from("otp_codes").insert({
      user_id: authData.user.id,
      code: otpCode,
      expires_at: expiresAt.toISOString(),
      verified: false,
    })

    if (otpError) {
      console.error("Erro ao criar OTP:", otpError)
      return NextResponse.json({ error: "Erro ao gerar código OTP" }, { status: 500 })
    }

    // Enviar email com código OTP
    try {
      await sendOTPEmail({
        to: email,
        otpCode,
      })
    } catch (emailError) {
      console.error("Erro ao enviar email:", emailError)
      // Continuar mesmo se o email falhar (para desenvolvimento)
    }

    console.log(`OTP gerado para ${email}: ${otpCode}`)

    return NextResponse.json({
      success: true,
      message: "Código enviado para seu email",
      userId: authData.user.id,
    })
  } catch (error) {
    console.error("Erro no login:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
