const SKILLS={
  Frontend:[['HTML5',45],['CSS3',40],['JavaScript',35],['React.js',35],['Tailwind CSS',10]],
  Backend:[['Node.js',30],['Express.js',10],['PHP',40]],
  Database:[['MySQL',55],['SQLite',55],['Supabase',50]],
  Tools:[['Git',65],['GitHub',70],['VS Code',75],['Termux',75]],
};

function SkillBar({name,level}){
  const [w,setW]=React.useState(0);
  React.useEffect(()=>{const t=setTimeout(()=>setW(level),120);return()=>clearTimeout(t)},[level]);
  return(
    <div style={{marginBottom:14}}>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
        <span style={{fontSize:13,color:'var(--dim)',fontWeight:300}}>{name}</span>
        <span className="jf" style={{fontSize:11,color:'var(--gold)'}}>{level}%</span>
      </div>
      <div className="sbar-track"><div className="sbar-fill" style={{width:w+'%'}}/></div>
    </div>
  );
}

function Nav({onHome}){
  const [sc,setSc]=React.useState(false);
  React.useEffect(()=>{const h=()=>setSc(window.scrollY>40);window.addEventListener('scroll',h,{passive:true});return()=>window.removeEventListener('scroll',h)},[]);
  return(
    <nav className={`nav ${sc?'sc':''}`}>
      <div style={{maxWidth:1100,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <span className="jf" onClick={onHome} style={{color:'var(--gold)',letterSpacing:'.15em',fontWeight:700,fontSize:'18px',cursor:'pointer'}}>FRM</span>
      </div>
    </nav>
  );
}

const NAV_ITEMS=[
  ['home','Beranda',<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 7.5 8 2l6 5.5M3.5 6.5V14h3v-4h3v4h3V6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>],
  ['skills','Keahlian',<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.2l-3.8 2.1.7-4.3-3.1-3 4.3-.6L8 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>],
  ['projects','Proyek',<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4.5a1 1 0 0 1 1-1h3l1.2 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>],
  ['contact','Kontak',<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3.5" width="12" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.3"/><path d="M2.5 4.5 8 9l5.5-4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>],
];

function Sidebar({active,setActive,onHome,open,setOpen}){
  const stats=[['3+','Proyek'],['5+','Teknologi'],['1','Semester']];
  return(
    <div className={`sidebar ${open?'':'collapsed'}`} style={{width:open?216:76}}>
      <div className="jf sidebar-logo" onClick={onHome}>
        <div style={{color:'var(--gold)',fontWeight:700,fontSize:open?20:17,letterSpacing:'.1em'}}>{open?'FRM':'F'}</div>
        {open&&<div style={{color:'var(--dim)',fontSize:10,letterSpacing:'.15em',marginTop:4,fontWeight:300}}>PORTOFOLIO</div>}
      </div>
      <div className="side-div"/>
      <div className="side-nav">
        <button onClick={()=>setOpen(!open)} className="side-btn" title={open?'Tutup menu':'Buka menu'}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{flexShrink:0}}>
            <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          {open&&<span>Menu</span>}
        </button>
        <div className="side-div" style={{margin:'8px 6px'}}/>
        {NAV_ITEMS.map(([id,label,icon])=>(
          <button key={id} onClick={()=>setActive(id)} className={`side-btn ${active===id?'active':''}`} title={label}>
            {icon}{open&&<span>{label}</span>}
          </button>
        ))}
      </div>
      <div className="side-orb"/>
      <div className="side-stats">
        <div className="side-div"/>
        {open?(
          <>
            {stats.map(([n,l])=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 10px'}}>
                <span style={{fontSize:11,color:'var(--dim)',fontWeight:300}}>{l}</span>
                <span className="jf" style={{fontSize:14,color:'var(--gold)',fontWeight:700}}>{n}</span>
              </div>
            ))}
            <div className="side-div"/>
            <div style={{padding:'8px 10px 4px',fontSize:9,color:'var(--dim)',letterSpacing:'.1em',fontWeight:300,textAlign:'center',lineHeight:1.6}}>NIM 260203002<br/>1IKRA</div>
          </>
        ):(
          <div style={{display:'flex',flexDirection:'column',gap:10,alignItems:'center',padding:'4px 0'}}>
            {stats.map(([n])=><span key={n} className="jf" style={{fontSize:13,color:'var(--gold)',fontWeight:700}}>{n}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}

function BottomNav({active,setActive}){
  return(
    <div className="bottom-nav">
      {NAV_ITEMS.map(([id,label,icon])=>(
        <button key={id} onClick={()=>setActive(id)} className={`bottom-btn ${active===id?'active':''}`}>{icon}<span>{label}</span></button>
      ))}
    </div>
  );
}

function useTypewriter(words){
  const [disp,setDisp]=React.useState('');
  const S=React.useRef({wi:0,ci:0,del:false});
  const T=React.useRef(null);
  React.useEffect(()=>{
    function tick(){
      const {wi,ci,del}=S.current;
      const w=words[wi];
      if(!del){
        const n=ci+1;
        setDisp(w.slice(0,n));
        S.current=n===w.length?{wi,ci:n,del:true}:{wi,ci:n,del:false};
        T.current=setTimeout(tick,n===w.length?1800:80);
      }else{
        const n=ci-1;
        setDisp(w.slice(0,n));
        if(n===0){
          S.current={wi:(wi+1)%words.length,ci:0,del:false};
          T.current=setTimeout(tick,320);
        }else{
          S.current={wi,ci:n,del:true};
          T.current=setTimeout(tick,42);
        }
      }
    }
    T.current=setTimeout(tick,700);
    return()=>clearTimeout(T.current);
  },[]);
  return disp;
}

function Hero({onGoProjects,onGoContact}){
  const typed=useTypewriter(['Mahasiswa Informatika','Bot Developer','Web Developer','Database Enthusiast']);
  return(
    <section style={{minHeight:'calc(100vh - 56px)',position:'relative',overflow:'hidden',display:'flex',alignItems:'center'}}>
      <div style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:0}}>
        <div className="o1" style={{position:'absolute',top:'15%',left:'58%',width:520,height:520,borderRadius:'50%',background:'radial-gradient(circle,rgba(45,90,142,.22) 0%,transparent 70%)',filter:'blur(48px)'}}/>
        <div className="o2" style={{position:'absolute',top:'55%',left:'10%',width:420,height:420,borderRadius:'50%',background:'radial-gradient(circle,rgba(30,58,95,.28) 0%,transparent 70%)',filter:'blur(52px)'}}/>
        <div className="o3" style={{position:'absolute',bottom:'8%',right:'12%',width:320,height:320,borderRadius:'50%',background:'radial-gradient(circle,rgba(201,168,76,.07) 0%,transparent 70%)',filter:'blur(32px)'}}/>
      </div>
      <div style={{maxWidth:1100,margin:'0 auto',padding:'110px 24px 80px',width:'100%',zIndex:1}}>
        <div className="fi1 jf" style={{color:'var(--gold)',fontWeight:300,letterSpacing:'.2em',fontSize:'12px',marginBottom:28}}>PORTFOLIO · MAHASISWA INFORMATIKA</div>
        <h1 className="fi2 jf" style={{fontSize:'clamp(2.6rem,7.5vw,6rem)',fontWeight:100,lineHeight:1.06,letterSpacing:'-.01em',margin:'0 0 6px',color:'var(--tp)'}}>FAIZ RAMDHAN</h1>
        <h1 className="fi2 jf" style={{fontSize:'clamp(2.6rem,7.5vw,6rem)',fontWeight:700,lineHeight:1.06,letterSpacing:'-.01em',margin:'0 0 28px',background:'linear-gradient(90deg,#C9A84C,#E8C96B,#C9A84C)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>MUZAKI.</h1>
        <div className="fi3 jf" style={{color:'var(--dim)',fontWeight:300,letterSpacing:'.1em',fontSize:'15px',marginBottom:40,minHeight:22}}>{typed}<span className="type-cur"/></div>
        <div className="fi4" style={{display:'flex',gap:16,flexWrap:'wrap',alignItems:'center'}}>
          <button className="gt jf" style={{padding:'12px 30px',letterSpacing:'.12em',fontSize:'13px',fontWeight:400}} onClick={onGoProjects}>LIHAT PROYEK</button>
          <button onClick={onGoContact} style={{background:'transparent',border:'none',color:'var(--dim)',fontFamily:'Josefin Sans,sans-serif',fontWeight:300,letterSpacing:'.12em',fontSize:'13px',cursor:'pointer',display:'flex',alignItems:'center',gap:8}}>
            HUBUNGI SAYA <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.2"/></svg>
          </button>
        </div>
        <div className="fi4" style={{display:'flex',gap:40,marginTop:60,flexWrap:'wrap'}}>
          {[['NIM','260203002'],['Kelas','1IKRA'],['Program','Teknik Informatika']].map(([l,v])=>(
            <div key={l}><div className="jf" style={{color:'var(--dim)',fontSize:'10px',letterSpacing:'.18em',marginBottom:4}}>{l}</div><div className="jf" style={{color:'var(--tp)',fontSize:'14px',fontWeight:400}}>{v}</div></div>
          ))}
        </div>
      </div>
      <div style={{position:'absolute',bottom:28,left:'50%',transform:'translateX(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:8,zIndex:1}}>
        <div style={{width:1,height:48,background:'linear-gradient(to bottom,transparent,var(--gold))'}}/>
        <div className="jf" style={{color:'var(--dim)',fontSize:'10px',letterSpacing:'.22em'}}>SCROLL</div>
      </div>
    </section>
  );
}

function About(){
  return(
    <section id="about" style={{padding:'100px 24px',background:'var(--surf)'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:64,alignItems:'center'}}>
          <div style={{display:'flex',justifyContent:'center'}}>
            <div style={{position:'relative',width:250,height:310}}>
              <div style={{position:'absolute',inset:0,border:'1px solid var(--bdr)',background:'var(--elev)',overflow:'hidden'}}>
                <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,var(--navy) 0%,var(--bg) 65%)'}}/>
                <div className="jf" style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:100,fontSize:'68px',color:'rgba(201,168,76,.2)',letterSpacing:'-.02em'}}>FRM</div>
              </div>
              <div style={{position:'absolute',bottom:-14,right:-14,width:80,height:80,border:'1px solid var(--gold)',background:'transparent',zIndex:-1}}/>
            </div>
          </div>
          <div>
            <div className="jf" style={{color:'var(--gold)',fontWeight:300,letterSpacing:'.2em',fontSize:'12px',marginBottom:14}}>TENTANG</div>
            <h2 className="jf" style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',fontWeight:300,margin:'0 0 10px',lineHeight:1.2}}>Siapa Faiz?</h2>
            <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:22,width:56}}/>
            <p style={{color:'var(--dim)',fontWeight:300,lineHeight:1.8,marginBottom:16,maxWidth:470}}>Mahasiswa Teknik Informatika semester pertama yang antusias membangun hal berguna dari nol. Dari bot WhatsApp otomasi hingga skema basis data — percaya bahwa belajar terbaik terjadi ketika tangan sedang menulis kode.</p>
            <p style={{color:'var(--dim)',fontWeight:300,lineHeight:1.8,marginBottom:36,maxWidth:470}}>Aktif mengeksplorasi ekosistem JavaScript, desain basis data relasional, dan web modern. Selalu ingin tahu — apa lagi yang bisa dibangun?</p>
            <div style={{display:'flex',gap:28,flexWrap:'wrap'}}>
              {[['3+','Proyek Aktif'],['5+','Teknologi'],['1','Semester']].map(([n,l])=>(
                <div key={l} style={{borderLeft:'2px solid var(--gold)',paddingLeft:16}}>
                  <div className="jf" style={{fontSize:'28px',fontWeight:700,color:'var(--tp)'}}>{n}</div>
                  <div style={{fontSize:'12px',color:'var(--dim)',fontWeight:300}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills(){
  const names=Object.values(SKILLS).flat().map(s=>s[0]);const dbl=[...names,...names];
  return(
    <section id="skills" style={{padding:'60px 0 0'}}>
      <div style={{maxWidth:1100,margin:'0 auto',padding:'0 24px'}}>
        <div>
          <div className="jf" style={{color:'var(--gold)',fontWeight:300,letterSpacing:'.2em',fontSize:'12px',marginBottom:14}}>KEAHLIAN</div>
          <h2 className="jf" style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',fontWeight:300,margin:'0 0 10px'}}>Stack &amp; Tools</h2>
          <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:44,width:56}}/>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:20,marginBottom:64}}>
            {Object.entries(SKILLS).map(([cat,items])=>(
              <div key={cat} style={{background:'var(--surf)',border:'1px solid var(--bdr)',padding:'22px'}}>
                <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:16}}/>
                <div className="jf" style={{fontSize:'11px',color:'var(--gold)',letterSpacing:'.12em',fontWeight:400,marginBottom:18}}>{cat.toUpperCase()}</div>
                {items.map(([name,level])=><SkillBar key={name} name={name} level={level}/>)}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{overflow:'hidden',borderTop:'1px solid var(--bdr)',borderBottom:'1px solid var(--bdr)',padding:'18px 0'}}>
        <div className="mq" style={{display:'flex',gap:36,width:'max-content'}}>
          {dbl.map((sk,i)=>(
            <span key={i} className="jf" style={{flexShrink:0,display:'flex',alignItems:'center',gap:36,fontSize:'12px',letterSpacing:'.15em',fontWeight:300,color:i%4===0?'var(--gold)':'var(--dim)'}}>
              {sk}<span style={{width:3,height:3,borderRadius:'50%',background:'var(--bdr)',display:'inline-block'}}/>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact(){
  const [f,setF]=React.useState({name:'',email:'',msg:''});
  const [ok,setOk]=React.useState(false);
  const send=e=>{e.preventDefault();setOk(true);setF({name:'',email:'',msg:''});setTimeout(()=>setOk(false),4000)};
  const LBL2={color:'var(--dim)',fontSize:'10px',letterSpacing:'.18em',display:'block',marginBottom:6,fontFamily:'Josefin Sans,sans-serif'};
  return(
    <section id="contact" style={{padding:'100px 24px',background:'var(--bg)'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))',gap:60}}>
          <div>
            <div className="jf" style={{color:'var(--gold)',fontWeight:300,letterSpacing:'.2em',fontSize:'12px',marginBottom:14}}>KONTAK</div>
            <h2 className="jf" style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',fontWeight:300,margin:'0 0 10px'}}>Ngobrol Bareng?</h2>
            <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:20,width:56}}/>
            <p style={{fontWeight:300,fontSize:'14px',color:'var(--dim)',lineHeight:1.8,maxWidth:360,marginBottom:36}}>Ada proyek, kolaborasi, atau sekadar diskusi teknis — kirim pesan. Saya selalu siap ngobrol soal kode.</p>
            {[['✉','Email','faizramdhan@student.ac.id'],['⬡','GitHub','github.com/faizrm'],['◈','Info','NIM 260203002 · 1IKRA']].map(([ic,l,v])=>(
              <div key={l} style={{display:'flex',gap:14,alignItems:'center',marginBottom:18}}>
                <div style={{width:36,height:36,border:'1px solid var(--bdr)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--gold)',fontSize:'14px',flexShrink:0}}>{ic}</div>
                <div><div className="jf" style={{fontSize:'10px',color:'var(--dim)',letterSpacing:'.15em'}}>{l}</div><div style={{fontSize:'13px',color:'var(--tp)',fontWeight:300}}>{v}</div></div>
              </div>
            ))}
          </div>
          <div>
            {ok?(
              <div className="contact-ok">
                <div style={{color:'var(--gold)',fontSize:'30px',marginBottom:14}}>✓</div>
                <div className="jf" style={{fontWeight:300,color:'var(--tp)',fontSize:'18px',marginBottom:8}}>Terkirim!</div>
                <div style={{fontSize:'13px',color:'var(--dim)',fontWeight:300}}>Faiz akan membalas sesegera mungkin.</div>
              </div>
            ):(
              <form onSubmit={send} style={{display:'flex',flexDirection:'column',gap:16}}>
                {[['Nama','text','name','Nama kamu'],['Email','email','email','email@kamu.com']].map(([l,t,k,ph])=>(
                  <div key={k}><label className="jf" style={LBL2}>{l.toUpperCase()}</label><input className="di" type={t} placeholder={ph} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} required/></div>
                ))}
                <div><label className="jf" style={LBL2}>PESAN</label><textarea className="di" rows={5} placeholder="Ceritakan idenya..." value={f.msg} onChange={e=>setF({...f,msg:e.target.value})} required style={{resize:'vertical'}}/></div>
                <button type="submit" className="gt jf" style={{padding:'13px',fontSize:'13px',letterSpacing:'.12em',fontWeight:400}}>KIRIM PESAN</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({onAdminClick}){
  return(
    <footer style={{padding:'28px 24px',borderTop:'1px solid var(--bdr)',background:'var(--surf)'}}>
      <div style={{maxWidth:1100,margin:'0 auto',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
        <span className="jf" style={{color:'var(--gold)',fontWeight:700,fontSize:'18px',letterSpacing:'.15em'}}>FRM</span>
        <span style={{fontSize:'12px',color:'var(--dim)',fontWeight:300}}>Faiz Ramdhan Muzaki · 260203002 · 1IKRA · 2026</span>
        <button onClick={onAdminClick} className="nl" style={{fontSize:'10px',letterSpacing:'.1em',opacity:.5}}>admin</button>
      </div>
    </footer>
  );
}

function SetupNotice(){
  return(
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:32,textAlign:'center'}}>
      <div style={{maxWidth:460}}>
        <div className="jf" style={{color:'var(--gold)',fontSize:'12px',letterSpacing:'.2em',marginBottom:16}}>BELUM DIKONFIGURASI</div>
        <h1 className="jf" style={{fontWeight:300,fontSize:'1.6rem',marginBottom:16}}>Supabase belum disambungkan</h1>
        <p style={{color:'var(--dim)',fontWeight:300,lineHeight:1.8,fontSize:'14px'}}>
          Buka <code style={{color:'var(--glt)'}}>js/supabase.js</code>, ganti <code style={{color:'var(--glt)'}}>SUPABASE_URL</code> dan <code style={{color:'var(--glt)'}}>SUPABASE_ANON_KEY</code> dengan punya proyek kamu sendiri (Supabase Dashboard → Project Settings → API), lalu simpan dan reload.
        </p>
      </div>
    </div>
  );
}

function App(){
  const [projects,setProjects]=React.useState([]);
  const [loading,setLoading]=React.useState(true);
  const [isAdmin,setIsAdmin]=React.useState(false);
  const [showLogin,setShowLogin]=React.useState(false);
  const [showAdmin,setShowAdmin]=React.useState(false);
  const [view,setView]=React.useState(()=>{
    try{
      const saved=localStorage.getItem('frm_view');
      if(['home','skills','projects','contact'].includes(saved))return saved;
    }catch(e){}
    return 'home';
  });
  React.useEffect(()=>{try{localStorage.setItem('frm_view',view);}catch(e){}},[view]);
  const [sidebarOpen,setSidebarOpen]=React.useState(true);

  const refetch=async()=>{
    if(!sb)return;
    const {data,error}=await sb.from('projects').select('*').order('order_num',{ascending:true});
    if(!error)setProjects(data||[]);
    setLoading(false);
  };

  React.useEffect(()=>{
    if(!SUPABASE_CONFIGURED)return;
    refetch();
    sb.auth.getSession().then(({data})=>setIsAdmin(!!data.session));
    const {data:sub}=sb.auth.onAuthStateChange((_e,session)=>setIsAdmin(!!session));
    const ch=sb.channel('projects-live').on('postgres_changes',{event:'*',schema:'public',table:'projects'},refetch).subscribe();
    return()=>{sub.subscription.unsubscribe();sb.removeChannel(ch);};
  },[]);

  const logout=async()=>{await sb.auth.signOut();setIsAdmin(false);setShowAdmin(false);};

  if(!SUPABASE_CONFIGURED)return <SetupNotice/>;

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh'}}>
      <Nav onHome={()=>setView('home')}/>
      <Sidebar active={view} setActive={setView} onHome={()=>setView('home')} open={sidebarOpen} setOpen={setSidebarOpen}/>
      <BottomNav active={view} setActive={setView}/>
      <div className="app-shell" style={{'--sbw':sidebarOpen?'216px':'76px'}}>
      <div key={view} className="view-fade">
        {view==='home'&&<><Hero onGoProjects={()=>setView('projects')} onGoContact={()=>setView('contact')}/><About/></>}
        {view==='skills'&&<Skills/>}
        {view==='projects'&&<Projects projects={projects} loading={loading}/>}
        {view==='contact'&&<Contact/>}
      </div>
      <Footer onAdminClick={()=>isAdmin?setShowAdmin(true):setShowLogin(true)}/>
      </div>
      {isAdmin&&(
        <button onClick={()=>setShowAdmin(true)} title="Kelola Proyek" style={{position:'fixed',bottom:32,left:28,zIndex:150,width:52,height:52,borderRadius:'50%',background:'var(--gold)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 20px rgba(201,168,76,.35)'}}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{color:'#0A0B0F'}}><path d="M3 17.25V19h1.75l10.06-10.06-1.75-1.75L3 17.25zM17.71 6.04a.996.996 0 0 0 0-1.41l-1.34-1.34a.996.996 0 0 0-1.41 0l-1.05 1.05 2.75 2.75 1.05-1.05z" fill="currentColor"/></svg>
        </button>
      )}
      {showLogin&&<LoginModal onClose={()=>setShowLogin(false)} onLoggedIn={()=>setShowAdmin(true)}/>}
      {showAdmin&&<AdminPanel projects={projects} onClose={()=>setShowAdmin(false)} onLogout={logout}/>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
