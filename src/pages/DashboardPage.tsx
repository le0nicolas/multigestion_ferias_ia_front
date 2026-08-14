import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import HowToRegRoundedIcon from '@mui/icons-material/HowToRegRounded';
import { Box, Button, Card, CardContent, Divider, Stack, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { feriasApi, feriantesApi, inscripcionesApi } from '../api/domain.api';
import { iaApi } from '../api/ia.api';
import { EmptyState, LoadingScreen, MetricCard, StatusChip } from '../components/common/Common';
import type { EjecucionIA, Feria, Feriante, Inscripcion } from '../types/domain';
import { formatDate } from '../utils/format';

export function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [ferias, setFerias] = useState<Feria[]>([]);
  const [feriantes, setFeriantes] = useState<Feriante[]>([]);
  const [ins, setIns] = useState<Inscripcion[]>([]);
  const [exec, setExec] = useState<EjecucionIA[]>([]);

  useEffect(() => {
    Promise.all([feriasApi.list(), feriantesApi.list(), inscripcionesApi.list(), iaApi.ejecuciones()])
      .then(([a, b, c, d]) => {
        setFerias(a);
        setFeriantes(b);
        setIns(c);
        setExec(d);
      })
      .finally(() => setLoading(false));
  }, []);

  const next = useMemo(() => {
    const t = new Date().toISOString().slice(0, 10);
    return [...ferias]
      .filter((f) => f.fecha >= t && f.estado !== 'CANCELADA')
      .sort((a, b) => a.fecha.localeCompare(b.fecha))
      .slice(0, 4);
  }, [ferias]);

  if (loading) return <LoadingScreen label="Preparando dashboard..." />;

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 3,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="overline" color="primary.main" fontWeight={800}>
            Resumen
          </Typography>
          <Typography variant="h4" component="h1">
            Panel de gestión
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.75, maxWidth: 760 }}>
            Una vista rápida del estado de tus ferias y de la actividad del sistema inteligente.
          </Typography>
        </Box>

        <Box sx={{ flex: '0 0 auto', pt: 1 }}>
          <Button
            component={Link}
            to="/ferias"
            variant="contained"
            sx={{
              height: 44,
              minWidth: 158,
              px: 3,
              borderRadius: 2,
              whiteSpace: 'nowrap',
            }}
          >
            Gestionar ferias
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2,minmax(0,1fr))',
            lg: 'repeat(4,minmax(0,1fr))',
          },
          gap: 2,
        }}
      >
        <MetricCard label="Ferias" value={ferias.length} hint="Registradas" icon={<EventAvailableRoundedIcon />} />
        <MetricCard label="Feriantes" value={feriantes.length} hint="Perfiles" icon={<GroupsRoundedIcon />} />
        <MetricCard
          label="Inscripciones"
          value={ins.length}
          hint="Participaciones"
          icon={<HowToRegRoundedIcon />}
        />
        <MetricCard label="Análisis IA" value={exec.length} hint="Ejecuciones" icon={<AutoAwesomeRoundedIcon />} />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', gap: 2.5, mt: 2.5 }}>
        <Card>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ px: 3, py: 2.75 }}>
              <Typography variant="h6" fontWeight={800}>
                Próximas ferias
              </Typography>
              <Typography variant="body2" color="text.secondary" mt={0.5}>
                Eventos que requieren seguimiento.
              </Typography>
            </Box>
            {next.length === 0 ? (
              <Box sx={{ px: 3, pb: 3 }}>
                <EmptyState
                  title="No hay próximas ferias"
                  description="Creá una feria para comenzar el flujo de planificación."
                />
              </Box>
            ) : (
              <Stack divider={<Divider flexItem />}>
                {next.map((f) => (
                  <Stack
                    key={f.id}
                    component={Link}
                    to={`/ferias/${f.id}`}
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      justifyContent: 'space-between',
                      alignItems: { xs: 'flex-start', sm: 'center' },
                      gap: 1,
                      px: 3,
                      py: 2,
                    }}
                  >
                    <Box>
                      <Typography fontWeight={750}>{f.nombre}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(f.fecha)} · {f.lugar}
                      </Typography>
                    </Box>
                    <StatusChip status={f.estado} />
                  </Stack>
                ))}
              </Stack>
            )}
          </CardContent>
        </Card>

        <Card sx={{ background: 'linear-gradient(120deg,#4f46e5 0%,#3b82f6 100%)', color: '#fff' }}>
          <CardContent sx={{ p: { xs: 3, sm: 3.25 }, minHeight: 170 }}>
            <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <AutoAwesomeRoundedIcon sx={{ fontSize: 22 }} />
                <Typography variant="h6" fontWeight={800}>
                  Convertí datos en recomendaciones.
                </Typography>
              </Stack>
              <Typography sx={{ color: 'rgba(255,255,255,.82)', maxWidth: 680 }}>
                Ejecutá el análisis multiagente desde cada feria. La decisión final siempre queda en manos del
                organizador.
              </Typography>
              <Button
                component={Link}
                to="/ferias"
                variant="contained"
                sx={{ bgcolor: '#fff', color: '#3730a3', minWidth: 116, width: 'auto', alignSelf: 'flex-start' }}
              >
                Elegir feria
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
