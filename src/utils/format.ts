export function formatDate(value?:string|null){if(!value)return '—';const [y,m,d]=value.slice(0,10).split('-').map(Number);return new Intl.DateTimeFormat('es-AR',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(y,m-1,d));}
export function formatDateTime(value?:string|null){return value?new Intl.DateTimeFormat('es-AR',{dateStyle:'medium',timeStyle:'short'}).format(new Date(value)):'—';}
export function fullName(p?:{nombre:string;apellido:string}|null){return p?`${p.nombre} ${p.apellido}`.trim():'—';}
