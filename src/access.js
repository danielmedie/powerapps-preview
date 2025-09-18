export const ACCESS = {
  'Arbetare':       ['time'],
  'Lagbas':         ['time','attest','site','dash'],
  'Platsledare':    ['time','attest','site','dash'],
  'Projektledare':  ['attest','dash'],
  'Ledning':        ['dash'],
  'Admin':          ['time','attest','site','dash','admin']
};
export const LABELS = {time:'Tidsrapport',attest:'Attest',site:'Platsledning',dash:'Dashboard',admin:'Admin'};
export const firstAllowed = role => (ACCESS[role]||['time'])[0];
