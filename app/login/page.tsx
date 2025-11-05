'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Heading,
  Text,
  TextInput,
  Button,
  FormControl,
  Flash,
} from '@primer/react';
import { supabase } from '@/lib/supabaseClient';
import styled from 'styled-components';

const Container = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: var(--space-3);
  background: var(--color-canvas-subtle);
`;

const LoginCard = styled(Box)`
  width: 100%;
  max-width: 400px;
  padding: var(--space-5);
  background: var(--color-canvas-default);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-lg);
`;

const Logo = styled(Heading)`
  text-align: center;
  margin-bottom: var(--space-2);
  font-size: 32px;
`;

const Subtitle = styled(Text)`
  text-align: center;
  color: var(--color-fg-muted);
  margin-bottom: var(--space-5);
  display: block;
`;

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setMessage({ type: 'error', text: 'Por favor, insira seu email' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;

      setMessage({
        type: 'success',
        text: 'Verifique seu email! Enviamos um link mágico para você fazer login.',
      });
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.message || 'Erro ao enviar email. Tente novamente.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <LoginCard>
        <Logo>MeuApp</Logo>
        <Subtitle>Organize sua vida em um só lugar</Subtitle>

        <form onSubmit={handleLogin}>
          <FormControl required>
            <FormControl.Label>Email</FormControl.Label>
            <TextInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              block
              disabled={loading}
            />
          </FormControl>

          <Button
            type="submit"
            variant="primary"
            block
            disabled={loading}
            sx={{ marginTop: 3 }}
          >
            {loading ? 'Enviando...' : 'Enviar link mágico'}
          </Button>
        </form>

        {message && (
          <Flash
            variant={message.type === 'success' ? 'success' : 'danger'}
            sx={{ marginTop: 3 }}
          >
            {message.text}
          </Flash>
        )}

        <Text
          sx={{
            fontSize: 1,
            color: 'fg.muted',
            textAlign: 'center',
            marginTop: 4,
          }}
        >
          Você receberá um email com um link para fazer login. Não precisa de
          senha!
        </Text>
      </LoginCard>
    </Container>
  );
}
