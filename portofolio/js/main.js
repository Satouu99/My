const SKILLS={
  Frontend:['HTML5','CSS3','JavaScript','React.js','Tailwind CSS'],
  Backend:['Node.js','Express.js','PHP'],
  Database:['MySQL','SQLite','Supabase'],
  Tools:['Git','GitHub','VS Code','Termux'],
};

function Nav(){
  const [sc,setSc]=React.useState(false);
  const [op,setOp]=React.useState(false);
  React.useEffect(()=>{const h=()=>setSc(window.scrollY>40);window.addEventListener('scroll',h,{passive:true});return()=>window.removeEventListener('scroll',h)},[]);
  const go=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setOp(false)};
  const ls=[['about','Tentang'],['skills','Keahlian'],['projects','Proyek'],['contact','Kontak']];
  return(<>
    <nav className={`nav ${sc?'sc':''}`}>
      <div style={{maxWidth:1100,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <span className="jf" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} style={{color:'var(--gold)',letterSpacing:'.15em',fontWeight:700,fontSize:'18px',cursor:'pointer'}}>FRM</span>
        <div className="hidden md:flex gap-8">{ls.map(([id,lb])=><button key={id} onClick={()=>go(id)} className="nl text-sm">{lb}</button>)}</div>
        <button className="md:hidden p-2" onClick={()=>setOp(!op)} style={{background:'none',border:'none',cursor:'pointer'}}>
          <span className={`bgr ${op?'open':''}`}><span/><span/><span/></span>
        </button>
      </div>
    </nav>
    {op&&<div className="mmenu" style={{position:'fixed',inset:0,zIndex:50,background:'rgba(17,18,24,.98)',backdropFilter:'blur(16px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:40}}>
      {ls.map(([id,lb])=><button key={id} onClick={()=>go(id)} className="nl jf text-2xl" style={{fontWeight:300}}>{lb}</button>)}
      <button onClick={()=>setOp(false)} className="nl jf mt-4" style={{fontSize:'12px',letterSpacing:'.15em'}}>TUTUP</button>
    </div>}
  </>);
}

function Hero(){
  return(
    <section style={{minHeight:'100vh',position:'relative',overflow:'hidden',display:'flex',alignItems:'center'}}>
      <div style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:0}}>
        <div className="o1" style={{position:'absolute',top:'15%',left:'58%',width:520,height:520,borderRadius:'50%',background:'radial-gradient(circle,rgba(45,90,142,.22) 0%,transparent 70%)',filter:'blur(48px)'}}/>
        <div className="o2" style={{position:'absolute',top:'55%',left:'10%',width:420,height:420,borderRadius:'50%',background:'radial-gradient(circle,rgba(30,58,95,.28) 0%,transparent 70%)',filter:'blur(52px)'}}/>
        <div className="o3" style={{position:'absolute',bottom:'8%',right:'12%',width:320,height:320,borderRadius:'50%',background:'radial-gradient(circle,rgba(201,168,76,.07) 0%,transparent 70%)',filter:'blur(32px)'}}/>
      </div>
      <div style={{maxWidth:1100,margin:'0 auto',padding:'110px 24px 80px',width:'100%',zIndex:1}}>
        <div className="fi1 jf" style={{color:'var(--gold)',fontWeight:300,letterSpacing:'.2em',fontSize:'12px',marginBottom:28}}>PORTFOLIO · MAHASISWA INFORMATIKA</div>
        <h1 className="fi2 jf" style={{fontSize:'clamp(2.6rem,7.5vw,6rem)',fontWeight:100,lineHeight:1.06,letterSpacing:'-.01em',margin:'0 0 6px',color:'var(--tp)'}}>FAIZ RAMDHAN</h1>
        <h1 className="fi2 jf" style={{fontSize:'clamp(2.6rem,7.5vw,6rem)',fontWeight:700,lineHeight:1.06,letterSpacing:'-.01em',margin:'0 0 28px',background:'linear-gradient(90deg,#C9A84C,#E8C96B,#C9A84C)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>MUZAKI.</h1>
        <p className="fi3" style={{color:'var(--dim)',fontWeight:300,fontSize:'1rem',lineHeight:1.75,maxWidth:460,marginBottom:40}}>Mahasiswa Teknik Informatika semester satu — membangun bot, basis data, dan antarmuka web. Belajar paling cepat saat tangan sedang menulis kode.</p>
        <div className="fi4" style={{display:'flex',gap:16,flexWrap:'wrap',alignItems:'center'}}>
          <button className="gt jf" style={{padding:'12px 30px',letterSpacing:'.12em',fontSize:'13px',fontWeight:400}} onClick={()=>document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}>LIHAT PROYEK</button>
          <button onClick={()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})} style={{background:'transparent',border:'none',color:'var(--dim)',fontFamily:'Josefin Sans,sans-serif',fontWeight:300,letterSpacing:'.12em',fontSize:'13px',cursor:'pointer',display:'flex',alignItems:'center',gap:8}}>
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
        <div className="rv" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:64,alignItems:'center'}}>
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
  const all=Object.values(SKILLS).flat();const dbl=[...all,...all];
  return(
    <section id="skills" style={{padding:'100px 0',background:'var(--bg)'}}>
      <div style={{maxWidth:1100,margin:'0 auto',padding:'0 24px'}}>
        <div className="rv">
          <div className="jf" style={{color:'var(--gold)',fontWeight:300,letterSpacing:'.2em',fontSize:'12px',marginBottom:14}}>KEAHLIAN</div>
          <h2 className="jf" style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',fontWeight:300,margin:'0 0 10px'}}>Stack &amp; Tools</h2>
          <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:44,width:56}}/>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:20,marginBottom:64}}>
            {Object.entries(SKILLS).map(([cat,items])=>(
              <div key={cat} style={{background:'var(--surf)',border:'1px solid var(--bdr)',padding:'20px'}}>
                <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:16}}/>
                <div className="jf" style={{fontSize:'11px',color:'var(--gold)',letterSpacing:'.12em',fontWeight:400,marginBottom:14}}>{cat.toUpperCase()}</div>
                {items.map(sk=>(
                  <div key={sk} style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
                    <div style={{width:4,height:4,borderRadius:'50%',background:'var(--gold)',flexShrink:0}}/>
                    <span style={{fontSize:'13px',color:'var(--dim)',fontWeight:300}}>{sk}</span>
                  </div>
                ))}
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
        <div className="rv" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))',gap:60}}>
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

  if(!SUPABASE_CONFIGURED)return <SetupNotice/>;

  React.useEffect(()=>{
    const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vi');ro.unobserve(e.target)}}),{threshold:.1});
    document.querySelectorAll('.rv:not(.vi)').forEach(el=>{if(!el.closest('#projects'))ro.observe(el);});
    return()=>ro.disconnect();
  },[]);

  const logout=async()=>{await sb.auth.signOut();setIsAdmin(false);setShowAdmin(false);};

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh'}}>
      <Nav/><Hero/><About/><Skills/>
      <Projects projects={projects} loading={loading}/>
      <Contact/>
      <Footer onAdminClick={()=>isAdmin?setShowAdmin(true):setShowLogin(true)}/>
      {isAdmin&&(
        <button onClick={()=>setShowAdmin(true)} title="Kelola Proyek" style={{position:'fixed',bottom:32,right:28,zIndex:150,width:52,height:52,borderRadius:'50%',background:'var(--gold)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 20px rgba(201,168,76,.35)'}}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{color:'#0A0B0F'}}><path d="M3 17.25V19h1.75l10.06-10.06-1.75-1.75L3 17.25zM17.71 6.04a.996.996 0 0 0 0-1.41l-1.34-1.34a.996.996 0 0 0-1.41 0l-1.05 1.05 2.75 2.75 1.05-1.05z" fill="currentColor"/></svg>
        </button>
      )}
      {showLogin&&<LoginModal onClose={()=>setShowLogin(false)} onLoggedIn={()=>setShowAdmin(true)}/>}
      {showAdmin&&<AdminPanel projects={projects} onClose={()=>setShowAdmin(false)} onLogout={logout}/>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);      </div>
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
        <div className="rv" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))',gap:60}}>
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

function App(){
  const [projects,setProjects]=React.useState([]);
  const [loading,setLoading]=React.useState(true);
  const [isAdmin,setIsAdmin]=React.useState(false);
  const [showLogin,setShowLogin]=React.useState(false);
  const [showAdmin,setShowAdmin]=React.useState(false);

  const refetch=async()=>{
    const {data,error}=await sb.from('projects').select('*').order('order_num',{ascending:true});
    if(!error)setProjects(data||[]);
    setLoading(false);
  };

  React.useEffect(()=>{
    refetch();
    sb.auth.getSession().then(({data})=>setIsAdmin(!!data.session));
    const {data:sub}=sb.auth.onAuthStateChange((_e,session)=>setIsAdmin(!!session));
    const ch=sb.channel('projects-live').on('postgres_changes',{event:'*',schema:'public',table:'projects'},refetch).subscribe();
    return()=>{sub.subscription.unsubscribe();sb.removeChannel(ch);};
  },[]);

  React.useEffect(()=>{
    const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vi');ro.unobserve(e.target)}}),{threshold:.1});
    document.querySelectorAll('.rv:not(.vi)').forEach(el=>{if(!el.closest('#projects'))ro.observe(el);});
    return()=>ro.disconnect();
  },[]);

  const logout=async()=>{await sb.auth.signOut();setIsAdmin(false);setShowAdmin(false);};

  return(
    <div style={{background:'var(--bg)',minHeight:'100vh'}}>
      <Nav/><Hero/><About/><Skills/>
      <Projects projects={projects} loading={loading}/>
      <Contact/>
      <Footer onAdminClick={()=>isAdmin?setShowAdmin(true):setShowLogin(true)}/>
      {isAdmin&&(
        <button onClick={()=>setShowAdmin(true)} title="Kelola Proyek" style={{position:'fixed',bottom:32,right:28,zIndex:150,width:52,height:52,borderRadius:'50%',background:'var(--gold)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 20px rgba(201,168,76,.35)'}}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" style={{color:'#0A0B0F'}}><path d="M3 17.25V19h1.75l10.06-10.06-1.75-1.75L3 17.25zM17.71 6.04a.996.996 0 0 0 0-1.41l-1.34-1.34a.996.996 0 0 0-1.41 0l-1.05 1.05 2.75 2.75 1.05-1.05z" fill="currentColor"/></svg>
        </button>
      )}
      {showLogin&&<LoginModal onClose={()=>setShowLogin(false)} onLoggedIn={()=>setShowAdmin(true)}/>}
      {showAdmin&&<AdminPanel projects={projects} onClose={()=>setShowAdmin(false)} onLogout={logout}/>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
  
