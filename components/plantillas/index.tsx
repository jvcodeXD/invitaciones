import type { ComponentType } from 'react';
import type { Evento, Invitado, TipoPlantilla } from '@/lib/eventos';
import PlantillaGraduacion from './Graduacion';
import PlantillaBabyShower from './BabyShower';

export interface PlantillaProps {
  evento: Evento;
  invitado: Invitado;
  /** true para el enlace genérico /invitacion/general (sin nombre de invitado). */
  esGeneral: boolean;
}

export const PLANTILLAS: Record<TipoPlantilla, ComponentType<PlantillaProps>> = {
  graduacion: PlantillaGraduacion,
  'baby-shower': PlantillaBabyShower,
};
