'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { Box, CircularProgress, Stack, Typography } from '@mui/material';
import { MailOutline as MailIcon } from '@mui/icons-material';
import { db } from '@/lib/firebase';
import { Evento, Invitado, eventoDeInvitado, obtenerEvento } from '@/lib/eventos';
import { PLANTILLAS } from '@/components/plantillas';

type Estado =
  | { tipo: 'cargando' }
  | { tipo: 'no-encontrada' }
  | { tipo: 'lista'; evento: Evento; invitado: Invitado; esGeneral: boolean };

export default function InvitacionPage() {
  const params = useParams();
  const invitadoId = params?.id as string;
  const [estado, setEstado] = useState<Estado>({ tipo: 'cargando' });

  useEffect(() => {
    if (!invitadoId) return;

    const cargar = async () => {
      // Enlace genérico: /invitacion/general?evento=<id> (sin evento = graduación)
      if (invitadoId === 'general') {
        const eventoId = new URLSearchParams(window.location.search).get('evento');
        const evento = obtenerEvento(eventoId);
        setEstado(
          evento
            ? {
                tipo: 'lista',
                evento,
                esGeneral: true,
                invitado: { id: 'general', nombre: '', apellido: '', evento: evento.id },
              }
            : { tipo: 'no-encontrada' }
        );
        return;
      }

      try {
        const snap = await getDoc(doc(db, 'invitados', invitadoId));
        if (!snap.exists()) {
          setEstado({ tipo: 'no-encontrada' });
          return;
        }
        const invitado = { id: snap.id, ...snap.data() } as Invitado;
        const evento = obtenerEvento(eventoDeInvitado(invitado));
        setEstado(
          evento
            ? { tipo: 'lista', evento, invitado, esGeneral: false }
            : { tipo: 'no-encontrada' }
        );
      } catch (error) {
        console.error('Error al cargar la invitación:', error);
        setEstado({ tipo: 'no-encontrada' });
      }
    };

    cargar();
  }, [invitadoId]);

  if (estado.tipo === 'lista') {
    const Plantilla = PLANTILLAS[estado.evento.plantilla];
    return <Plantilla evento={estado.evento} invitado={estado.invitado} esGeneral={estado.esGeneral} />;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #312e81 0%, #581c87 50%, #be185d 100%)',
        px: 2,
      }}
    >
      {estado.tipo === 'cargando' ? (
        <Stack alignItems="center" spacing={2}>
          <CircularProgress size={60} sx={{ color: '#f9a8d4' }} />
          <Typography variant="h6" sx={{ color: '#fce7f3', fontWeight: 300 }}>
            Cargando invitación...
          </Typography>
        </Stack>
      ) : (
        <Stack alignItems="center" spacing={2} sx={{ textAlign: 'center' }}>
          <MailIcon sx={{ fontSize: 80, color: '#f9a8d4' }} />
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 300 }}>
            Invitación no encontrada
          </Typography>
          <Typography sx={{ color: '#fce7f3' }}>
            Por favor, verifica el enlace de tu invitación.
          </Typography>
        </Stack>
      )}
    </Box>
  );
}
