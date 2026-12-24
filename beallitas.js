// Ide mennek a játék kérései.
const SZERVER = location.hostname === 'localhost' ? 'http://localhost:8787' : 'https://mhfmaeehfdzikzjfmjed.supabase.co/functions/v1/kviz';
const SEGIT = location.hostname === 'localhost' ? SZERVER + '/segit' : SZERVER + '-segit';
