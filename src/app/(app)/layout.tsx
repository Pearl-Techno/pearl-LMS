import { type PropsWithChildren, Suspense } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import NavMenu from '@/components/nav-menu';
import UserMenu from '@/components/user-menu';
import { Skeleton } from '@/components/ui/skeleton';
import { verifySession } from '@/lib/session';

function PearlLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-primary"
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

export default async function AppLayout({ children }: PropsWithChildren) {
  const user = await verifySession();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <PearlLogo />
            <h1 className="text-xl font-bold font-headline">Pearl LMS</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
           <NavMenu user={user} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:justify-end">
          <SidebarTrigger className="sm:hidden" />
          <Suspense fallback={<Skeleton className="h-8 w-8 rounded-full" />}>
             <UserMenu user={user} />
          </Suspense>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
