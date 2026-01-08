
import { WorkoutDay } from './types';

export const WORKOUT_SCHEDULE: WorkoutDay[] = [
  {
    id: 'SEGUNDA',
    label: 'SEGUNDA',
    focus: 'Lower 1 - Glúteo/Isquio',
    exercises: [
      { name: 'Elevação Pélvica', muscle: 'Glúteo', sets: '4x8-10' },
      { name: 'Stiff', muscle: 'Isquiotibiais', sets: '3x10-12' },
      { name: 'Búlgaro', muscle: 'Glúteo/Quad', sets: '3x10' },
      { name: 'Cadeira Abdutora', muscle: 'Glúteo Médio', sets: '3x15' },
      { name: 'Mesa Flexora', muscle: 'Isquiotibiais', sets: '3x12' },
    ],
  },
  {
    id: 'TERÇA',
    label: 'TERÇA',
    focus: 'Upper 1 - Costas/Peito/Bíceps',
    exercises: [
      { name: 'Puxada Alta', muscle: 'Costas', sets: '3x10-12' },
      { name: 'Supino Inc.', muscle: 'Peito', sets: '3x10' },
      { name: 'Remada Baixa', muscle: 'Costas', sets: '3x12' },
      { name: 'Rosca Inc. 45º', muscle: 'Bíceps', sets: '4x10-12' },
      { name: 'Rosca Martelo', muscle: 'Bíceps/Braquial', sets: '3x10-12' },
      { name: 'Abdominais Infra', muscle: 'Abdômen', sets: '3x15' },
    ],
  },
  {
    id: 'QUINTA',
    label: 'QUINTA',
    focus: 'Lower 2 - Quad/Glúteo',
    exercises: [
      { name: 'Leg Press 45º', muscle: 'Quadríceps', sets: '4x10-12' },
      { name: 'Agachamento', muscle: 'Pernas/Glúteo', sets: '3x10' },
      { name: 'Extensora', muscle: 'Quadríceps', sets: '3x12' },
      { name: 'Elevação Pélvica Cabo', muscle: 'Glúteo', sets: '3x15' },
      { name: 'Panturrilha', muscle: 'Panturrilha', sets: '4x15' },
    ],
  },
  {
    id: 'SEXTA',
    label: 'SEXTA',
    focus: 'Push - Ombro/Peito/Tríceps',
    exercises: [
      { name: 'Desenvolvimento', muscle: 'Ombro', sets: '3x10' },
      { name: 'Supino Reto', muscle: 'Peito', sets: '3x10' },
      { name: 'Elevação Lateral', muscle: 'Ombro', sets: '4x12-15' },
      { name: 'Tríceps Corda', muscle: 'Tríceps', sets: '3x12' },
      { name: 'Tríceps Testa', muscle: 'Tríceps', sets: '3x10' },
      { name: 'Abdominais Supra', muscle: 'Abdômen', sets: '3x15' },
    ],
  },
  {
    id: 'SÁBADO',
    label: 'SÁBADO',
    focus: 'Pull - Costas/Bíceps Ênfase',
    exercises: [
      { name: 'Remada Curvada', muscle: 'Costas', sets: '3x10' },
      { name: 'Puxada Supinada', muscle: 'Costas/Bíceps', sets: '3x10' },
      { name: 'Rosca Direta W', muscle: 'Bíceps', sets: '4x8-10' },
      { name: 'Rosca Concentrada', muscle: 'Bíceps', sets: '3x12' },
      { name: 'Crucifixo Inverso', muscle: 'Posterior de Ombro', sets: '3x15' },
      { name: 'Prancha', muscle: 'Core', sets: '3x60s' },
    ],
  },
];
