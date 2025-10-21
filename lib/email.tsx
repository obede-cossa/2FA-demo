import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

interface SendOTPEmailParams {
  to: string
  otpCode: string
}

export async function sendOTPEmail({ to, otpCode }: SendOTPEmailParams) {
  try {
    const { data, error } = await resend.emails.send({
      from: "2FA App <onboarding@resend.dev>",
      to: [to],
      subject: "Seu código de verificação 2FA",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">🔐 Código de Verificação</h1>
            </div>
            
            <div style="background: #f9f9f9; padding: 40px; border-radius: 0 0 10px 10px; border: 1px solid #e0e0e0; border-top: none;">
              <p style="font-size: 16px; margin-bottom: 20px;">Olá!</p>
              
              <p style="font-size: 16px; margin-bottom: 30px;">Use o código abaixo para completar sua autenticação de dois fatores:</p>
              
              <div style="background: white; border: 2px dashed #667eea; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0;">
                <div style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #667eea; font-family: 'Courier New', monospace;">
                  ${otpCode}
                </div>
              </div>
              
              <p style="font-size: 14px; color: #666; margin-top: 30px;">
                ⏱️ Este código expira em <strong>5 minutos</strong>.
              </p>
              
              <p style="font-size: 14px; color: #666; margin-top: 20px;">
                Se você não solicitou este código, por favor ignore este email.
              </p>
              
              <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
              
              <p style="font-size: 12px; color: #999; text-align: center; margin: 0;">
                Este é um email automático da aplicação 2FA Demo. Por favor, não responda.
              </p>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error("Erro ao enviar email:", error)
      throw error
    }

    console.log("Email enviado com sucesso:", data)
    return { success: true, data }
  } catch (error) {
    console.error("Erro ao enviar email OTP:", error)
    throw error
  }
}
