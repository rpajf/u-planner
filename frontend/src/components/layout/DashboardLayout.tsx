import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { TooltipProvider } from '@/components/ui/tooltip'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <TooltipProvider>
      {/*
        Outer shell: full viewport height, side-by-side flex.
        Full-bleed — fills the viewport edge-to-edge with no width cap.
      */}
      <div className="flex h-screen w-full overflow-hidden bg-[var(--background)]">
        {/* Left sidebar — fixed width, full height */}
        <Sidebar />

        {/* Right column: header + scrollable content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <Header />

          {/* Scrollable main content */}
          <main
            className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 lg:px-8 xl:px-10 2xl:px-12"
            id="main-content"
            role="main"
          >
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}
