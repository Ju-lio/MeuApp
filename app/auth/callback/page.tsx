'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Spinner, Text } from '@primer/react';
import { supabase } from '@/lib/supabaseClient';

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const { error } = await supabase.auth.getSession();

        if (error) {
          console.error('Error during auth callback:', error);
          router.push('/login');
          return;
        }

        // Redirect to dashboard on successful auth
        router.push('/dashboard');
      } catch (error) {
        console.error('Unexpected error:', error);
        router.push('/login');
      }
    };

    handleCallback();
  }, [router]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        gap: 3,
      }}
    >
      <Spinner size="large" />
      <Text color="fg.muted">Autenticando...</Text>
    </Box>
  );
}
