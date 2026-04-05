import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, phone, modalidade, preferredDate, preferredTime, message } = data;

    if (!name || !email || !phone || !modalidade || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: 'Todos os campos obrigatórios devem ser preenchidos' },
        { status: 400 }
      );
    }

    // Save to database
    const appointment = await prisma.appointment.create({
      data: {
        name,
        email,
        phone,
        modalidade,
        preferredDate,
        preferredTime,
        message: message || '',
        status: 'pending',
      },
    });

    // Send confirmation email to patient
    const patientHtml = `
      <div style="font-family: 'Cormorant Garamond', serif; max-width: 600px; margin: 0 auto; background: #faf8f3; padding: 40px;">
        <h1 style="color: #c9a84c; font-size: 32px; font-weight: 300; text-align: center; margin-bottom: 10px;">Dra. Ana Cavalcanti</h1>
        <p style="color: #8a6e2f; text-align: center; font-size: 14px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 30px;">Psicologia Clínica</p>
        
        <h2 style="color: #0c0b09; font-size: 24px; font-weight: 400; border-bottom: 2px solid #c9a84c; padding-bottom: 15px; margin-bottom: 25px;">
          Solicitação de Agendamento Recebida
        </h2>
        
        <p style="color: #0c0b09; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
          Olá, <strong>${name}</strong>!
        </p>
        
        <p style="color: #0c0b09; font-size: 16px; line-height: 1.8; margin-bottom: 25px;">
          Sua solicitação de agendamento foi recebida com sucesso. Em breve, entrarei em contato para confirmar o horário e fornecer mais informações.
        </p>
        
        <div style="background: #fff; padding: 25px; border-left: 4px solid #c9a84c; margin: 25px 0;">
          <h3 style="color: #8a6e2f; font-size: 18px; font-weight: 500; margin-bottom: 15px;">Detalhes da Solicitação:</h3>
          <p style="margin: 8px 0; color: #0c0b09; font-size: 15px;"><strong>Modalidade:</strong> ${modalidade}</p>
          <p style="margin: 8px 0; color: #0c0b09; font-size: 15px;"><strong>Data preferencial:</strong> ${new Date(preferredDate).toLocaleDateString('pt-BR')}</p>
          <p style="margin: 8px 0; color: #0c0b09; font-size: 15px;"><strong>Horário preferencial:</strong> ${preferredTime}</p>
          ${message ? `<p style="margin: 8px 0; color: #0c0b09; font-size: 15px;"><strong>Observações:</strong> ${message}</p>` : ''}
        </div>
        
        <div style="background: #f2ead8; padding: 20px; border-radius: 4px; margin: 25px 0;">
          <p style="color: #0c0b09; font-size: 14px; line-height: 1.7; margin: 0;">
            <strong>Prazo de resposta:</strong> Até 24 horas úteis<br>
            <strong>Contato:</strong> (61) 9 9999-9999 ou contato@dranacavalcanti.com.br
          </p>
        </div>
        
        <p style="color: #a89f8c; font-size: 13px; margin-top: 30px; text-align: center; font-style: italic;">
          Sigilo e ética garantidos • CRP 00/0000
        </p>
      </div>
    `;

    // Send notification email to admin
    const adminHtml = `
      <div style="font-family: 'Cormorant Garamond', serif; max-width: 600px; margin: 0 auto; background: #faf8f3; padding: 40px; border: 1px solid #c9a84c;">
        <h2 style="color: #0c0b09; font-size: 28px; font-weight: 300; border-bottom: 2px solid #c9a84c; padding-bottom: 15px; margin-bottom: 25px;">
          Novo Agendamento Solicitado
        </h2>
        <div style="background: #fff; padding: 25px; border-left: 4px solid #c9a84c; margin: 20px 0;">
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Nome:</strong> ${name}</p>
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Email:</strong> <a href="mailto:${email}" style="color: #c9a84c; text-decoration: none;">${email}</a></p>
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Telefone:</strong> ${phone}</p>
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Modalidade:</strong> ${modalidade}</p>
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Data preferencial:</strong> ${new Date(preferredDate).toLocaleDateString('pt-BR')}</p>
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Horário preferencial:</strong> ${preferredTime}</p>
          ${message ? `
          <p style="margin: 12px 0; color: #0c0b09; font-size: 16px;"><strong style="color: #8a6e2f;">Mensagem:</strong></p>
          <div style="background: #f2ead8; padding: 15px; border-radius: 4px; margin-top: 10px; color: #0c0b09; font-size: 15px; line-height: 1.6;">
            ${message.replace(/\n/g, '<br>')}
          </div>
          ` : ''}
        </div>
        <p style="color: #a89f8c; font-size: 13px; margin-top: 30px; text-align: center;">
          Recebido em: ${new Date().toLocaleDateString('pt-BR', { dateStyle: 'full' })} às ${new Date().toLocaleTimeString('pt-BR', { timeStyle: 'short' })}
        </p>
      </div>
    `;

    const appUrl = process.env.NEXTAUTH_URL || '';
    const appName = 'Dra. Ana Cavalcanti';

    // Send both emails
    try {
      // Patient confirmation
      await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY,
          app_id: process.env.WEB_APP_ID,
          notification_id: process.env.NOTIF_ID_CONFIRMAO_DE_AGENDAMENTO,
          subject: 'Confirmação de Solicitação - Dra. Ana Cavalcanti',
          body: patientHtml,
          is_html: true,
          recipient_email: email,
          sender_email: appUrl ? `noreply@${new URL(appUrl).hostname}` : undefined,
          sender_alias: appName,
        }),
      });

      // Admin notification
      await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY,
          app_id: process.env.WEB_APP_ID,
          notification_id: process.env.NOTIF_ID_NOVO_AGENDAMENTO,
          subject: `Novo agendamento: ${name} - ${modalidade}`,
          body: adminHtml,
          is_html: true,
          recipient_email: 'kayqu314@gmail.com',
          sender_email: appUrl ? `noreply@${new URL(appUrl).hostname}` : undefined,
          sender_alias: appName,
        }),
      });
    } catch (emailError: any) {
      console.error('Email notification error:', emailError);
      // Continue even if email fails
    }

    return NextResponse.json({
      success: true,
      message: 'Agendamento solicitado com sucesso! Você receberá um email de confirmação.',
      appointmentId: appointment.id,
    });
  } catch (error: any) {
    console.error('Appointment creation error:', error);
    return NextResponse.json(
      { error: 'Erro ao criar agendamento. Por favor, tente novamente.' },
      { status: 500 }
    );
  }
}
