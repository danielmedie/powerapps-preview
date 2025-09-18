export const ACCESS = {
  'Arbetare':      ['time'],
  'Lagbas':        ['time','attest','site','dash'],
  'Projektledare': ['attest','dash']
};
export const LABELS = {time:'Tidsrapport',attest:'Attest',site:'Platsledning',dash:'Dashboard',admin:'Admin'};
export const firstAllowed = role => (ACCESS[role]||['time'])[0];
