import { Resend } from 'resend';

import SayHelloEmail from '@/emails/say-hello-email';

const resend = new Resend(process.env.RESEND_API_KEY);

type SayHelloEmailProps = {
  name: string;
  gamerName: string;
  email: string;
  message: string;
};

export const sendSayHelloEmail = async ({
  name,
  gamerName,
  email,
  message,
}: SayHelloEmailProps) => {
  const to = process.env.EMAIL_TO;
  const from = process.env.EMAIL_FROM;

  if (!to || !from) {
    throw new Error('EMAIL_TO and EMAIL_FROM must be set.');
  }

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Say Hello from ${name} (${gamerName})`,
    react: (
      <SayHelloEmail
        name={name}
        gamerName={gamerName}
        email={email}
        message={message}
      />
    ),
  });

  if (error) {
    throw new Error(error.message);
  }
};
