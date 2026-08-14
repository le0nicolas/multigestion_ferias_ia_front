import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useState, type FormEvent } from 'react';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router';
import { ApiError } from '../api/client';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const nav = useNavigate();
  const [q] = useSearchParams();
  const { login, resendConfirmation } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      nav('/');
    } catch (x) {
      setError(x instanceof ApiError ? x.message : 'No se pudo iniciar sesión');
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (!email) {
      setError('Ingresá tu email para reenviar la confirmación.');
      return;
    }
    try {
      setInfo(await resendConfirmation(email));
    } catch (x) {
      setError(x instanceof ApiError ? x.message : 'No se pudo reenviar');
    }
  }

  return (
    <Box
      minHeight="100dvh"
      display="grid"
      sx={{
        position: 'relative',
        placeItems: 'center',
        overflow: 'hidden',
        px: 2,
        py: { xs: 4, sm: 6 },
        backgroundColor: '#f7f8fc',
        '&::before': {
          content: '""',
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          background:
            'radial-gradient(circle at 16% 18%,rgba(79,70,229,.2),transparent 34rem),radial-gradient(circle at 82% 58%,rgba(8,145,178,.18),transparent 36rem),linear-gradient(135deg,#f7f8fc 0%,#ffffff 48%,#eef8fb 100%)',
          filter: 'blur(18px)',
          transform: 'scale(1.03)',
        },
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 460, position: 'relative', zIndex: 1 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4.5 } }}>
          <Stack alignItems="center" textAlign="center" spacing={2.5} mb={4}>
            <Stack direction="row" alignItems="center" justifyContent="center" spacing={1.5}>
              <Box
                sx={{
                  width: 58,
                  height: 58,
                  borderRadius: 3.5,
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  flex: '0 0 auto',
                  background: 'linear-gradient(135deg,#4f46e5,#0891b2)',
                }}
              >
                <AutoAwesomeRoundedIcon />
              </Box>
              <Box textAlign="left">
                <Typography fontWeight={850} lineHeight={1.1}>
                  Multigestión Ferias IA
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight={700}>
                  Gestión inteligente
                </Typography>
              </Box>
            </Stack>

            <Box>
              <Typography variant="h4">Bienvenido</Typography>
              <Typography color="text.secondary" mt={1} sx={{ mb: 2 }}>
                Ingresá a la gestión inteligente de ferias.
              </Typography>
            </Box>
          </Stack>

          {q.get('emailConfirmed') === 'true' && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Email confirmado. Ya podés iniciar sesión.
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {info && (
            <Alert severity="info" sx={{ mb: 2 }}>
              {info}
            </Alert>
          )}

          <form onSubmit={submit}>
            <Stack spacing={2.25}>
              <TextField
                label="Email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                label="Contraseña"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={<LockOutlinedIcon />}
              >
                {loading ? 'Ingresando...' : 'Ingresar'}
              </Button>
            </Stack>
          </form>

          <Button size="small" onClick={() => void resend()} sx={{ mt: 1.5 }}>
            Reenviar confirmación
          </Button>
          <Divider sx={{ my: 3 }} />
          <Typography textAlign="center" color="text.secondary">
            ¿Todavía no tenés cuenta?{' '}
            <Link component={RouterLink} to="/registro" fontWeight={750}>
              Registrate
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
