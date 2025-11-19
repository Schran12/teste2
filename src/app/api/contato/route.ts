import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message, recaptchaToken } = body

    // Validação básica dos campos obrigatórios
    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      )
    }

    // Validação do ReCAPTCHA (se configurado)
    if (process.env.RECAPTCHA_SECRET_KEY) {
      const recaptchaResponse = await fetch(
        'https://www.google.com/recaptcha/api/siteverify',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            secret: process.env.RECAPTCHA_SECRET_KEY,
            response: recaptchaToken || '',
          }),
        }
      )

      const recaptchaData = await recaptchaResponse.json()

      if (!recaptchaData.success) {
        return NextResponse.json(
          { error: 'Falha na verificação do ReCAPTCHA' },
          { status: 400 }
        )
      }
    }

    // Aqui você pode integrar com serviços de e-mail como:
    // - SendGrid
    // - Mailgun
    // - AWS SES
    // - Nodemailer com SMTP
    
    // Exemplo de integração com SendGrid (descomente e configure se necessário):
    /*
    const sgMail = require('@sendgrid/mail')
    sgMail.setApiKey(process.env.SENDGRID_API_KEY)

    const msg = {
      to: process.env.CONTACT_EMAIL || 'contato@suaagencia.com',
      from: process.env.FROM_EMAIL || 'noreply@suaagencia.com',
      subject: `Novo contato: ${subject}`,
      html: `
        <h2>Novo contato recebido</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Telefone:</strong> ${phone}</p>
        <p><strong>Assunto:</strong> ${subject}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${message}</p>
      `,
    }

    await sgMail.send(msg)
    */

    // Exemplo de integração com Nodemailer (descomente e configure se necessário):
    /*
    const nodemailer = require('nodemailer')
    
    const transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: process.env.CONTACT_EMAIL,
      subject: `Novo contato: ${subject}`,
      html: `
        <h2>Novo contato recebido</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Telefone:</strong> ${phone}</p>
        <p><strong>Assunto:</strong> ${subject}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${message}</p>
      `,
    })
    */

    // Por enquanto, apenas logamos os dados (remova em produção)
    console.log('Novo contato recebido:', {
      name,
      email,
      phone,
      subject,
      message,
      timestamp: new Date().toISOString(),
    })

    // Resposta de sucesso
    return NextResponse.json(
      { 
        success: true, 
        message: 'Mensagem enviada com sucesso!' 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Erro ao processar contato:', error)
    
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}
