'use client';

import Image from 'next/image';
import { Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import {
  CalendarMonth as CalendarIcon,
  AccessTime as ClockIcon,
  LocationOn as MapPinIcon,
  Directions as DirectionsIcon,
} from '@mui/icons-material';
import CuentaRegresiva from '@/components/CuentaRegresiva';
import { nombreCompleto } from '@/lib/eventos';
import type { PlantillaProps } from './index';

// ── Datos del evento ──────────────────────────────────────────────
const BEBE = 'Emma Sylvana';
const PADRES = ['Juan Visney Quispe Martinez', 'Isabel Choque Gutierrez'];
const FECHA_TEXTO = 'Sábado, 15 de marzo de 2025';
const HORA_POR_DEFECTO = '18:00';
const LUGAR = 'Av. Dehene y América';
const CIUDAD = 'Oruro - Bolivia';
const UBICACION: [number, number] = [-17.980683, -67.132194];

// ── Paleta ────────────────────────────────────────────────────────
const ROSA = '#ff4081';
const ROSA_SUAVE = '#ff80ab';
const CORAL = '#ef7b73';
const FONDO = '#fff5f8';
const TEXTO = '#6d4c5a';

const tarjeta = {
  borderRadius: 4,
  bgcolor: 'rgba(255, 255, 255, 0.92)',
  border: `2px solid ${ROSA_SUAVE}55`,
  boxShadow: '0 12px 40px rgba(255, 64, 129, 0.12)',
};

export default function PlantillaBabyShower({ evento, invitado, esGeneral }: PlantillaProps) {
  const nombre = esGeneral ? '' : nombreCompleto(invitado);
  const hora = invitado.hora || HORA_POR_DEFECTO;
  const [lat, lng] = UBICACION;
  // Mapa de OpenStreetMap con marcador (sin claves de API)
  const d = 0.003;
  const mapaEmbed = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d},${lat - d},${lng + d},${lat + d}&layer=mapnik&marker=${lat},${lng}`;
  const mapaEnlace = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: FONDO, color: TEXTO }}>
      {/* Barra superior con cuenta regresiva */}
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          bgcolor: ROSA_SUAVE,
          boxShadow: '0 2px 12px rgba(255, 64, 129, 0.3)',
          px: { xs: 2, sm: 4 },
          py: { xs: 1, sm: 1.5 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Typography
          sx={{
            color: '#fff',
            fontWeight: 700,
            fontFamily: "'Dancing Script', cursive",
            fontSize: { xs: '1.3rem', sm: '1.8rem' },
            whiteSpace: 'nowrap',
          }}
        >
          Baby Shower
        </Typography>
        <CuentaRegresiva fecha={evento.fecha} textoFinal="¡Gracias por acompañarnos! 💖" />
      </Box>

      {/* Portada: la versión móvil tiene la cigüeña centrada */}
      <Box sx={{ bgcolor: '#fff' }}>
        <Box
          component="img"
          src="/images/baby-shower/portada-movil.png"
          alt={`Mi Baby Shower - ${BEBE}`}
          sx={{ display: { xs: 'block', md: 'none' }, width: '100%', height: 'auto' }}
        />
        <Box
          component="img"
          src="/images/baby-shower/portada.png"
          alt={`Mi Baby Shower - ${BEBE}`}
          sx={{
            display: { xs: 'none', md: 'block' },
            width: '100%',
            maxHeight: '85vh',
            objectFit: 'cover',
          }}
        />
      </Box>

      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        <Stack spacing={4}>
          {/* Invitación */}
          <Paper elevation={0} sx={{ ...tarjeta, p: { xs: 3, md: 6 }, textAlign: 'center' }}>
            <Box sx={{ width: { xs: 120, md: 150 }, height: { xs: 120, md: 150 }, mx: 'auto', mb: 2, position: 'relative' }}>
              <Image src="/images/baby-shower/baby-shower.png" alt="Bebé" fill style={{ objectFit: 'contain' }} priority />
            </Box>

            {nombre && (
              <Typography
                sx={{
                  color: ROSA,
                  fontWeight: 800,
                  fontSize: { xs: '1.9rem', md: '2.6rem' },
                  lineHeight: 1.2,
                  mb: 1,
                }}
              >
                ¡{nombre}!
              </Typography>
            )}
            <Typography sx={{ color: CORAL, fontWeight: 700, fontSize: { xs: '1.4rem', md: '1.8rem' }, mb: 3 }}>
              ¡Estás invitad@! 🎀
            </Typography>

            <Typography sx={{ fontSize: { xs: '1.05rem', md: '1.2rem' }, lineHeight: 1.8, mb: 3 }}>
              Con mucho amor, te invitamos a acompañarnos en el Baby Shower de nuestra bebé
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Dancing Script', cursive",
                color: CORAL,
                fontWeight: 700,
                fontSize: { xs: '2.6rem', md: '3.4rem' },
                lineHeight: 1.1,
                mb: 3,
              }}
            >
              {BEBE}
            </Typography>

            <Typography sx={{ fontSize: '1rem', opacity: 0.8, mb: 1 }}>Somos</Typography>
            {PADRES.map((padre, i) => (
              <Box key={padre}>
                {i > 0 && (
                  <Typography sx={{ color: ROSA_SUAVE, fontSize: '1.2rem', my: 0.5 }}>&</Typography>
                )}
                <Typography
                  sx={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: { xs: '1.7rem', md: '2.1rem' },
                    fontWeight: 600,
                  }}
                >
                  {padre}
                </Typography>
              </Box>
            ))}

            <Typography sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8, mt: 3 }}>
              Los orgullosos padres, y nos encantaría compartir este día tan especial contigo.
            </Typography>

            {!esGeneral && invitado.mensaje && (
              <Box sx={{ mt: 4, p: 2.5, borderRadius: 3, bgcolor: `${ROSA_SUAVE}22`, border: `1px dashed ${ROSA_SUAVE}` }}>
                <Typography sx={{ fontStyle: 'italic', color: ROSA }}>“{invitado.mensaje}”</Typography>
              </Box>
            )}
          </Paper>

          {/* Detalles del evento */}
          <Paper elevation={0} sx={{ ...tarjeta, p: { xs: 3, md: 5 } }}>
            <Typography sx={{ textAlign: 'center', color: ROSA, fontWeight: 800, fontSize: { xs: '1.6rem', md: '2rem' }, mb: 3 }}>
              Detalles del Evento
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
              <Stack spacing={2} sx={{ flex: 1, justifyContent: 'center' }}>
                {[
                  { icono: <CalendarIcon />, etiqueta: 'Fecha', valor: FECHA_TEXTO },
                  { icono: <ClockIcon />, etiqueta: 'Hora de llegada', valor: hora },
                  { icono: <MapPinIcon />, etiqueta: 'Lugar', valor: `${LUGAR}, ${CIUDAD}` },
                ].map(({ icono, etiqueta, valor }) => (
                  <Stack
                    key={etiqueta}
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    sx={{ bgcolor: ROSA, color: '#fff', borderRadius: 3, px: 2.5, py: 1.5 }}
                  >
                    {icono}
                    <Box>
                      <Typography sx={{ fontSize: '0.8rem', opacity: 0.9 }}>{etiqueta}</Typography>
                      <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>{valor}</Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>

              <Box
                sx={{
                  flex: 1,
                  minHeight: 280,
                  borderRadius: 3,
                  overflow: 'hidden',
                  border: `2px solid ${ROSA_SUAVE}`,
                }}
              >
                <Box
                  component="iframe"
                  src={mapaEmbed}
                  title={`Mapa: ${LUGAR}`}
                  loading="lazy"
                  sx={{ border: 0, width: '100%', height: '100%', minHeight: 280, display: 'block' }}
                />
              </Box>
            </Box>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Button
                href={mapaEnlace}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                startIcon={<DirectionsIcon />}
                sx={{
                  bgcolor: CORAL,
                  borderRadius: 999,
                  px: 4,
                  textTransform: 'none',
                  fontWeight: 700,
                  '&:hover': { bgcolor: ROSA },
                }}
              >
                Ver en Google Maps
              </Button>
            </Box>
          </Paper>

          <Typography sx={{ textAlign: 'center', color: ROSA, fontWeight: 600, fontSize: '1.1rem' }}>
            ¡Te esperamos! 💖
          </Typography>
        </Stack>
      </Container>

      <Box component="footer" sx={{ py: 2, textAlign: 'center', bgcolor: '#fff', borderTop: `1px solid ${ROSA_SUAVE}44` }}>
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          Desarrollado por{' '}
          <a href="https://www.linkedin.com/in/juan-visney" style={{ color: ROSA, fontWeight: 700, textDecoration: 'none' }}>
            Juan Visney
          </a>{' '}
          · {CIUDAD}
        </Typography>
      </Box>
    </Box>
  );
}
