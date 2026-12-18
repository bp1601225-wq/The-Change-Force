
import emailjs from '@emailjs/browser';

export const sendEmail = (form) => {
  return emailjs.send(
    'service_xzn3jdg',
    'template_i2jw8lf',
    {
      name: form.fullName,
      email: form.email,
      phone: form.phone,
      message: form.message,
    },
    {
      publicKey: 'cR6owqmR3NsNJtYNW',
    }
  );
};
// so ho