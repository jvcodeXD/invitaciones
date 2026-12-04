'use client';

import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';

interface CuentaRegresivaProps {
  /** Fecha del evento en formato ISO 8601. */
  fecha: string;
  color?: string;
  /** Texto que se muestra cuando el evento ya empezó. */
  textoFinal?: string;
}

interface Restante {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

function calcular(objetivo: number): Restante | null {
  const diferencia = objetivo - Date.now();
  if (diferencia <= 0) return null;
  return {
    dias: Math.floor(diferencia / 86_400_000),
    horas: Math.floor((diferencia % 86_400_000) / 3_600_000),
    minutos: Math.floor((diferencia % 3_600_000) / 60_000),
    segundos: Math.floor((diferencia % 60_000) / 1000),
  };
}

export default function CuentaRegresiva({
  fecha,
  color = '#ffffff',
  textoFinal = '¡Llegó el gran día!',
}: CuentaRegresivaProps) {
  // undefined = aún no calculado (evita diferencias entre servidor y cliente)
  const [restante, setRestante] = useState<Restante | null | undefined>(undefined);

  useEffect(() => {
    const objetivo = new Date(fecha).getTime();
    setRestante(calcular(objetivo));
    const intervalo = setInterval(() => {
      const r = calcular(objetivo);
      setRestante(r);
      if (!r) clearInterval(intervalo);
    }, 1000);
    return () => clearInterval(intervalo);
  }, [fecha]);

  if (restante === undefined) return null;

  if (restante === null) {
    return (
      <Typography sx={{ color, fontWeight: 700, fontSize: { xs: '0.95rem', sm: '1.1rem' } }}>
        {textoFinal}
      </Typography>
    );
  }

  const partes: [number, string][] = [
    [restante.dias, 'días'],
    [restante.horas, 'horas'],
    [restante.minutos, 'min'],
    [restante.segundos, 'seg'],
  ];

  return (
    <Box sx={{ display: 'flex', gap: { xs: 1, sm: 1.5 } }}>
      {partes.map(([valor, etiqueta]) => (
        <Box key={etiqueta} sx={{ textAlign: 'center', minWidth: { xs: 36, sm: 48 } }}>
          <Typography
            sx={{ color, fontWeight: 800, lineHeight: 1, fontSize: { xs: '1.1rem', sm: '1.5rem' } }}
          >
            {String(valor).padStart(2, '0')}
          </Typography>
          <Typography sx={{ color, opacity: 0.85, fontSize: { xs: '0.6rem', sm: '0.7rem' } }}>
            {etiqueta}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
