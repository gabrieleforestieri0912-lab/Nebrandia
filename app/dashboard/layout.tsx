export const metadata = {
  title: 'Dashboard',
  description: 'Brand kit, calendario editoriale, studio AI e analytics del tuo personal brand.',
  robots: { index: false, follow: false },
}

import Sidebar from '@/components/Sidebar'
import MobileNav from '@/components/MobileNav'
import OnboardingWizard from '@/components/OnboardingWizard'
import DashboardHeader from '@/components/DashboardHeader'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <OnboardingWizard />
      <div className="min-h-screen relative overflow-hidden bg-[#120F22]">
      {/* One quiet wisteria glow: the dashboard stays calm so the data can speak */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 w-[640px] h-[420px] rounded-full bg-[#B9AEF2]/[0.07] blur-[120px]" />
      </div>

      <Sidebar />
      <main className="lg:pl-64 pt-0 pb-24 lg:pb-8 relative z-10">
        <DashboardHeader />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
    </>
  )
}
