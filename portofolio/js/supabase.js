// ── FILL INI SETELAH BIKIN PROJECT SUPABASE ──
const SUPABASE_URL='https://wsjcvwwnydxpurtlaosi.supabase.co';
const SUPABASE_ANON_KEY='sb_publishable_aDCs0GZGoltNV_zjA69QqQ_yBbuu7SJ';
const SUPABASE_CONFIGURED=!SUPABASE_URL.startsWith('FILL_')&&!SUPABASE_ANON_KEY.startsWith('FILL_');
let sb=null;
if(SUPABASE_CONFIGURED){
  try{sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);}
  catch(e){console.error('Supabase init gagal:',e);}
}
