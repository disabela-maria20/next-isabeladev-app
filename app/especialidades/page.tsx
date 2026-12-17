import type { Metadata } from 'next';

import { Specialties } from '@/features/skills';

export const metadata: Metadata = {
  description:
    'Front-End, arquitetura de micro frontends, integrações e ferramentas com que Isabela M. Ribeiro trabalha.',
  title: 'Especialidades | Isabela M. Ribeiro',
};

export default function pageSpecialties() {
  return <Specialties />;
}
