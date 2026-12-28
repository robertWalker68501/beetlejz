import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from 'react-email';

interface SayHelloEmailProps {
  name: string;
  gamerName: string;
  email: string;
  message: string;
  appName?: string;
}

export const SayHelloEmail = ({
  name,
  gamerName,
  email,
  message,
  appName = 'BeetleJz',
}: SayHelloEmailProps) => (
  <Html>
    <Head />
    <Tailwind>
      <Body className='font-koala bg-white'>
        <Preview>
          New hello from {name} ({gamerName})
        </Preview>
        <Container className='mx-auto py-5 pb-12'>
          <Heading className='text-[20px] font-bold'>
            New Say Hello message
          </Heading>
          <Text className='text-[16px] leading-6.5'>
            Someone submitted the Say Hello form on {appName}.
          </Text>
          <Section>
            <Text className='mb-1 text-[14px] leading-6'>
              <strong>Name:</strong> {name}
            </Text>
            <Text className='mb-1 text-[14px] leading-6'>
              <strong>Gamer name:</strong> {gamerName}
            </Text>
            <Text className='mb-1 text-[14px] leading-6'>
              <strong>Email:</strong> {email}
            </Text>
          </Section>
          <Hr className='my-4 border-[#e6ebf1]' />
          <Text className='text-[14px] font-semibold'>Message</Text>
          <Text className='text-[16px] leading-6.5 whitespace-pre-wrap'>
            {message}
          </Text>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);

export default SayHelloEmail;
