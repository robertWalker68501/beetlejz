'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { sayHelloSchema } from '@/lib/schemas/say-hello-schema';
import { FormFieldControl } from '../form-fields/FormFieldControl';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { FieldGroup, FieldSet } from '../ui/field';
import { Button } from '../ui/button';
import { Spinner } from '../ui/spinner';
import { toast } from '../ui/toast';
import { submitSayHello } from '@/lib/actions/say-hello';

const SayHelloForm = () => {
  const form = useForm<z.infer<typeof sayHelloSchema>>({
    resolver: zodResolver(sayHelloSchema),
    defaultValues: {
      name: '',
      gamerName: '',
      email: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit = async (data: z.infer<typeof sayHelloSchema>) => {
    const result = await submitSayHello(data);

    if (!result.success) {
      toast.add({
        type: 'error',
        title: 'Unable to send',
        description: result.error,
      });
      return;
    }

    form.reset();
    toast.add({
      type: 'success',
      title: 'Message sent',
      description: 'Thanks for saying hello. We will be in touch soon.',
    });
  };

  return (
    <Card className='w-full max-w-lg shrink-0'>
      <CardHeader>
        <CardTitle>Say Hello</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          id='say-hello-form'
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <FieldSet>
              <FieldGroup>
                <FormFieldControl
                  control={form.control}
                  name='name'
                  label='Name'
                  type='text'
                  placeholder='John Doe'
                />
                <FormFieldControl
                  control={form.control}
                  name='gamerName'
                  label='Gamer Name'
                  type='text'
                  placeholder='BeetleJ'
                />
                <FormFieldControl
                  control={form.control}
                  name='email'
                  label='Email'
                  type='email'
                  placeholder='john.doe@example.com'
                />
                <FormFieldControl
                  control={form.control}
                  name='message'
                  label='Message'
                  type='textarea'
                  placeholder='Write your message.'
                />
                <div className='flex items-center justify-end'>
                  <Button
                    type='submit'
                    form='say-hello-form'
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? <Spinner /> : 'Say Hello'}
                  </Button>
                </div>
              </FieldGroup>
            </FieldSet>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
};

export default SayHelloForm;
