import { Card, CardContent } from '@/components/ui/card';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 lg:px-8'>
      <Card className='w-full max-w-md sm:max-w-lg'>
        <CardContent className='space-y-6 p-6 sm:space-y-8 sm:p-8 md:p-12'>{children}</CardContent>
      </Card>
    </div>
  );
}
