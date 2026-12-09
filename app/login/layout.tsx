export const metadata = {
  title: 'Login',
  description: 'Accedi a Nebrandia: brand kit, calendario editoriale, studio AI e analytics del tuo personal brand.',
  robots: { index: false, follow: false },
}

import AuthLayout from '../auth-layout'

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>
}
