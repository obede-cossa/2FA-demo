import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { email, code, userId } = await request.json()

    if (!code || !userId) {
      return NextResponse.json({ error: "Código OTP e ID do usuário são obrigatórios" }, { status: 400 })
    }

    const supabase = await createClient()

    // Buscar código OTP do banco
    const { data: otpRecord, error: otpError } = await supabase
      .from("otp_codes")
      .select("*")
      .eq("user_id", userId)
      .eq("code", code)
      .eq("verified", false)
      .single()

    if (otpError || !otpRecord) {
      return NextResponse.json({ error: "Código OTP inválido" }, { status: 401 })
    }

    // Verificar se o código expirou
    const expiresAt = new Date(otpRecord.expires_at)
    if (expiresAt < new Date()) {
      return NextResponse.json({ error: "Código OTP expirado" }, { status: 401 })
    }

    // Marcar código como verificado
    await supabase.from("otp_codes").update({ verified: true }).eq("id", otpRecord.id)

    // Buscar informações do usuário
    const { data: userData, error: userError } = await supabase.auth.getUser()

    if (userError || !userData.user) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      user: {
        id: userData.user.id,
        email: userData.user.email,
        name: userData.user.email?.split("@")[0] || "Usuário",
      },
    })
  } catch (error) {
    console.error("Erro na verificação OTP:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
