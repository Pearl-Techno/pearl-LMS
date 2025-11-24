'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { handleLogin } from '@/lib/actions';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState<null | 'admin' | 'employee'>(null);

  const handleSignIn = async (role: 'admin' | 'employee') => {
    setIsLoading(role);
    
    const email = role === 'admin' ? 'admin@pearl.com' : 'jane.doe@pearl.com';
    
    try {
      const result = await handleLogin(email);
      if (result.success) {
        router.push('/dashboard');
      } else {
        toast({
            variant: 'destructive',
            title: 'Authentication Failed',
            description: result.message || `Could not find the test user for role: ${role}.`,
        });
      }
    } catch (error) {
      console.error('Authentication error:', error);
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: 'Could not sign you in. Please try again.',
      });
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-sm space-y-4">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Welcome to Pearl LMS</CardTitle>
            <CardDescription>Select a role to sign in for testing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
               <Button 
                onClick={() => handleSignIn('employee')} 
                disabled={!!isLoading}
                variant="secondary"
               >
                 {isLoading === 'employee' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                 Login as Employee
               </Button>
               <Button 
                onClick={() => handleSignIn('admin')} 
                disabled={!!isLoading}
               >
                 {isLoading === 'admin' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                 Login as Admin
               </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
