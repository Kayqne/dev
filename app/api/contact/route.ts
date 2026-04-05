import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, phone, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Nome, email e mensagem são obrigatórios' },
        { status: 400 }
      );
    }

    // Save to database
    const contact = await prisma.contact.create({
      data: {
        name,
        email,
        phone: phone || '',
        message,
        status: 'pending',
      },
    });

    // Send email notification to admin
    const htmlBody = `
      <div style="font-family: 'Cormorant Garamond', serif; max-width: 600px; margin: 0 auto; background: #faf8f3; padding: 40px; border: 1px solid #c9a84c;">
        <h2 style="color: #0c0b09; font-size: 28px; font-weight: 300; border-bottom: 2px solid #c9a84c; padding-bottom: 15px; margin-bottom: 25px;">
          Nova Mensagem de Contato
        </h2>
        <div style="background: #fff; padding: 25px; border-left: 4px solid #c9a84c; margin: 20px 0;">
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Nome:</strong> ${name}</p>
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Email:</strong> <a href="mailto:${email}" style="color: #c9a84c; text-decoration: none;">${email}</a></p>
          ${phone ? `<p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Telefone:</strong> ${phone}</p>` : ''}
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Mensagem:</strong></p>
          <div style="background: #f2ead8; padding: 15px; border-radius: 4px; margin-top: 10px; color: #0c0b09; font-size: 15px; line-height: 1.6;">
            ${message.replace(/\n/g, '<br>')}
          </div>
        </div>
        <p style="color: #a89f8c; font-size: 13px; margin-top: 30px; text-align: center;">
          Recebido em: ${new Date().toLocaleDateString('pt-BR', { dateStyle: 'full' })} às ${new Date().toLocaleTimeString('pt-BR', { timeStyle: 'short' })}
        </p>
      </div>
    `;

    const appUrl = process.env.NEXTAUTH_URL || '';
    const appName = appUrl ? 'Dra. Ana Cavalcanti' : 'Psicologia';

    try {
      const response = await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY,
          app_id: process.env.WEB_APP_ID,
          notification_id: process.env.NOTIF_ID_FORMULRIO_DE_CONTATO,
          subject: `Nova mensagem de ${name} - Site Dra. Ana Cavalcanti`,
          body: htmlBody,
          is_html: true,
          recipient_email: 'kayqu314@gmail.com',
          sender_email: appUrl ? `noreply@${new URL(appUrl).hostname}` : undefined,
          sender_alias: appName,
        }),
      });

      const result = await response.json();
      if (!result?.success && !result?.notification_disabled) {
        console.warn('Failed to send notification email:', result?.message);
      }
    } catch (emailError: any) {
      console.error('Email notification error:', emailError);
      // Continue even if email fails
    }

    return NextResponse.json({
      success: true,
      message: 'Mensagem enviada com sucesso! Retornaremos em até 24h.',
      contactId: contact.id,
    });
  } catch (error: any) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Erro ao enviar mensagem. Por favor, tente novamente.' },
      { status: 500 }
    );
  }
}
