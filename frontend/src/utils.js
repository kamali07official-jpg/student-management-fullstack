export const DEPARTMENTS = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'Electrical', 'Business Administration'];
export const PALETTE = ['#1f8a5b', '#ffb000', '#e4453a', '#8a5a2b', '#f08a4b', '#0d3b2e'];
export const initials = (n = '') => n.split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export const hash = (s = '') => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
export const colorFor = (s) => PALETTE[hash(s) % PALETTE.length];
export const deptColor = (dept) => PALETTE[Math.max(0, DEPARTMENTS.indexOf(dept)) % PALETTE.length];
