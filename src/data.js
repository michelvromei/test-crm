// Mock data for the demo CRM.

import { IconClients, IconTasks, IconCheck } from './icons.jsx'

export const stats = [
  { label: 'Clienti', value: 24, trend: '+3 questo mese', icon: IconClients },
  { label: 'Attività aperte', value: 7, trend: '2 in scadenza', icon: IconTasks },
  { label: 'Completate (mese)', value: 41, trend: '+12% vs maggio', icon: IconCheck },
]

export const clienti = [
  { nome: 'Acme S.r.l.', referente: 'Luca Bianchi', email: 'luca@acme.it' },
  { nome: 'Beta Group', referente: 'Sara Verdi', email: 'sara@betagroup.it' },
  { nome: 'Gamma Spa', referente: 'Marco Neri', email: 'marco@gammaspa.it' },
]

export const attivita = [
  { titolo: 'Chiamata di follow-up Acme', scadenza: '2026-06-08', stato: 'Da fare' },
  { titolo: 'Inviare preventivo Beta Group', scadenza: '2026-06-10', stato: 'In corso' },
  { titolo: 'Riunione Gamma Spa', scadenza: '2026-06-12', stato: 'Da fare' },
]

export const features = [
  {
    icon: '👥',
    title: 'Gestione clienti',
    text: 'Anagrafiche complete, storico e contatti sempre a portata di mano.',
  },
  {
    icon: '✅',
    title: 'Attività e promemoria',
    text: 'Organizza task, scadenze e follow-up senza perdere un colpo.',
  },
  {
    icon: '📊',
    title: 'Dashboard chiara',
    text: 'Una visione immediata sull’andamento del tuo lavoro.',
  },
]

// Map a task status to a badge style modifier.
export function statoVariant(stato) {
  switch (stato) {
    case 'Completata':
      return 'badge-success'
    case 'In corso':
      return 'badge-warning'
    default:
      return 'badge-neutral'
  }
}

// Build initials from a name, e.g. "Acme S.r.l." -> "AS".
export function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

// Format an ISO date as a readable Italian date.
export function formatDate(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
}
