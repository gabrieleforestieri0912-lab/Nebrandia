export const metadata = {
  title: 'Register',
  description: 'Crea il tuo account Nebrandia gratuito e costruisci il tuo personal brand con metodo.',
  robots: { index: false, follow: false },
}

import AuthLayout from '../auth-layout'

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>
}
