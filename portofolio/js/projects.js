const LBL={color:'var(--dim)',fontSize:'10px',letterSpacing:'.18em',display:'block',marginBottom:6,fontFamily:'Josefin Sans,sans-serif'};

function FInput({label,value,onChange,placeholder,type='text',as}){
  return <div style={{marginBottom:14}}>
    <label className="jf" style={LBL}>{label.toUpperCase()}</label>
    {as==='textarea'
      ?<textarea className="di" rows={3} placeholder={placeholder} value={value} onChange={onChange} style={{resize:'vertical'}}/>
      :<input className="di" type={type} placeholder={placeholder} value={value} onChange={onChange}/>}
  </div>;
}

function LoginModal({onClose,onLoggedIn}){
  const [email,setEmail]=React.useState('');
  const [pw,setPw]=React.useState('');
  const [err,setErr]=React.useState('');
  const [busy,setBusy]=React.useState(false);
  const submit=async e=>{
    e.preventDefault();setBusy(true);setErr('');
    const {error}=await sb.auth.signInWithPassword({email,password:pw});
    setBusy(false);
    if(error){setErr('Login gagal: email/password salah.');return;}
    onLoggedIn();onClose();
  };
  return(
    <div style={{position:'fixed',inset:0,zIndex:250,background:'rgba(10,11,15,.9)',backdropFilter:'blur(10px)',display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <form onSubmit={submit} style={{background:'var(--surf)',border:'1px solid var(--bdr)',padding:28,width:'100%',maxWidth:340}}>
        <div className="jf" style={{color:'var(--gold)',fontSize:'11px',letterSpacing:'.18em',marginBottom:18}}>LOGIN ADMIN</div>
        <FInput label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="email kamu"/>
        <FInput label="Password" type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="••••••••"/>
        {err&&<div style={{color:'#f87171',fontSize:'12px',marginBottom:12}}>{err}</div>}
        <div style={{display:'flex',gap:10}}>
          <button type="submit" disabled={busy} className="gt jf" style={{padding:'10px 22px',fontSize:'12px',letterSpacing:'.1em',opacity:busy?.6:1}}>{busy?'MASUK…':'MASUK'}</button>
          <button type="button" onClick={onClose} className="nl jf" style={{border:'1px solid var(--bdr)',padding:'10px 18px',fontSize:'12px',letterSpacing:'.1em'}}>BATAL</button>
        </div>
      </form>
    </div>
  );
}

function AdminPanel({projects,onClose,onLogout}){
  const EMPTY={n:'',d:'',t:'',tp:'',y:String(new Date().getFullYear()),image:''};
  const [form,setForm]=React.useState(EMPTY);
  const [editId,setEditId]=React.useState(null);
  const [saving,setSaving]=React.useState(false);
  const [err,setErr]=React.useState('');
  const set=k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  const startEdit=p=>{setEditId(p.id);setForm({n:p.n,d:p.d,t:p.t,tp:p.tp,y:p.y,image:p.image_url||''});setErr('')};
  const cancel=()=>{setEditId(null);setForm(EMPTY);setErr('')};
  const save=async()=>{
    if(!form.n.trim()||!form.d.trim()||!form.t.trim()){setErr('Nama, deskripsi, dan teknologi wajib diisi.');return;}
    setSaving(true);setErr('');
    const payload={n:form.n,d:form.d,t:form.t,tp:form.tp,y:form.y,image_url:form.image||null};
    const res=editId?await sb.from('projects').update(payload).eq('id',editId)
                     :await sb.from('projects').insert({...payload,order_num:Date.now()});
    setSaving(false);
    if(res.error){setErr('Gagal menyimpan: '+res.error.message);return;}
    cancel();
  };
  const del=async p=>{
    if(!confirm('Hapus "'+p.n+'"?'))return;
    const {error}=await sb.from('projects').delete().eq('id',p.id);
    if(error)alert('Gagal menghapus: '+error.message);
  };
  return(
    <div style={{position:'fixed',inset:0,zIndex:200,background:'rgba(10,11,15,.96)',backdropFilter:'blur(18px)',overflowY:'auto',padding:'32px 20px'}}>
      <div style={{maxWidth:600,margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:28}}>
          <div>
            <div className="jf" style={{color:'var(--gold)',fontSize:'11px',letterSpacing:'.2em',marginBottom:4}}>ADMIN PANEL</div>
            <h2 className="jf" style={{margin:0,fontWeight:300,fontSize:'1.4rem',color:'var(--tp)'}}>Kelola Proyek</h2>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button onClick={onLogout} className="nl jf" style={{border:'1px solid var(--bdr)',padding:'8px 16px',fontSize:'11px',letterSpacing:'.1em'}}>LOGOUT</button>
            <button onClick={onClose} className="nl jf" style={{border:'1px solid var(--bdr)',padding:'8px 16px',fontSize:'11px',letterSpacing:'.1em'}}>TUTUP ✕</button>
          </div>
        </div>
        <div style={{background:'var(--surf)',border:'1px solid var(--bdr)',padding:22,marginBottom:20}}>
          <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',marginBottom:18}}/>
          <div className="jf" style={{color:'var(--gold)',fontSize:'11px',letterSpacing:'.15em',marginBottom:18}}>{editId?'EDIT PROYEK':'TAMBAH PROYEK BARU'}</div>
          <FInput label="Nama Proyek" value={form.n} onChange={set('n')} placeholder="cth: Furina Bot"/>
          <FInput label="Deskripsi" value={form.d} onChange={set('d')} placeholder="Jelaskan singkat & padat..." as="textarea"/>
          <FInput label="Teknologi (pisahkan dengan koma)" value={form.t} onChange={set('t')} placeholder="Node.js, React, MySQL"/>
          <FInput label="Tipe / Kategori" value={form.tp} onChange={set('tp')} placeholder="Backend · Bot"/>
          <FInput label="Tahun" value={form.y} onChange={set('y')} placeholder="2026"/>
          <FInput label="Gambar Proyek" value={form.image} onChange={set('image')} placeholder="assets/images/projects/01-nama.webp atau URL"/>
          {err&&<div style={{color:'#f87171',fontSize:'12px',marginBottom:12}}>{err}</div>}
          <div style={{display:'flex',gap:10}}>
            <button onClick={save} disabled={saving} className="gt jf" style={{padding:'10px 22px',fontSize:'12px',letterSpacing:'.1em',opacity:saving?.6:1}}>{saving?'MENYIMPAN…':'SIMPAN'}</button>
            {editId&&<button onClick={cancel} className="nl jf" style={{border:'1px solid var(--bdr)',padding:'10px 18px',fontSize:'12px',letterSpacing:'.1em'}}>BATAL</button>}
          </div>
        </div>
        <div className="jf" style={{color:'var(--dim)',fontSize:'11px',letterSpacing:'.15em',marginBottom:12}}>{projects.length} PROYEK TERSIMPAN</div>
        {projects.map(p=>(
          <div key={p.id} style={{background:'var(--elev)',border:'1px solid var(--bdr)',padding:'14px 18px',marginBottom:10,display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
            <div style={{minWidth:0}}>
              <div className="jf" style={{fontWeight:600,fontSize:'13px',color:'var(--tp)',marginBottom:2}}>{p.n}</div>
              <div style={{fontSize:'11px',color:'var(--dim)',fontWeight:300}}>{p.tp} · {p.y}</div>
            </div>
            <div style={{display:'flex',gap:8,flexShrink:0}}>
              <button onClick={()=>startEdit(p)} className="nl jf" style={{border:'1px solid var(--bdr)',padding:'5px 12px',fontSize:'11px',letterSpacing:'.08em'}}>EDIT</button>
              <button onClick={()=>del(p)} style={{border:'1px solid rgba(248,113,113,.35)',color:'#f87171',background:'none',padding:'5px 12px',fontSize:'11px',letterSpacing:'.08em',cursor:'pointer',fontFamily:'Josefin Sans'}}>HAPUS</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Projects({projects,loading}){
  const chips=t=>(t||'').split(',').map(s=>s.trim()).filter(Boolean);
  React.useEffect(()=>{
    const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vi');ro.unobserve(e.target)}}),{threshold:.1});
    document.querySelectorAll('#projects .rv:not(.vi)').forEach(el=>ro.observe(el));
    return()=>ro.disconnect();
  },[projects]);
  return(
    <section id="projects" style={{padding:'100px 24px',background:'var(--surf)'}}>
      <div style={{maxWidth:1100,margin:'0 auto'}}>
        <div className="rv" style={{marginBottom:44}}>
          <div className="jf" style={{color:'var(--gold)',fontWeight:300,letterSpacing:'.2em',fontSize:'12px',marginBottom:14}}>PROYEK</div>
          <h2 className="jf" style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',fontWeight:300,margin:'0 0 10px'}}>Yang Sudah Dibangun</h2>
          <div style={{height:2,background:'linear-gradient(90deg,var(--gold),transparent)',width:56}}/>
        </div>
        {loading&&<div style={{color:'var(--dim)',fontWeight:300,fontSize:'14px',padding:'40px 0'}}>Memuat proyek…</div>}
        {!loading&&projects.length===0&&<div style={{color:'var(--dim)',fontWeight:300,fontSize:'14px',padding:'40px 0'}}>Belum ada proyek.</div>}
        <div style={{display:'flex',flexDirection:'column',gap:20}}>
          {projects.map((p,i)=>(
            <div key={p.id} className="rv pc">
              {p.image_url&&<div className="pc-img-wrap"><img src={p.image_url} alt={p.n} loading="lazy"/></div>}
              <div className="pc-body">
                <div style={{display:'grid',gridTemplateColumns:'auto 1fr',gap:28,alignItems:'start'}}>
                  <div className="jf" style={{fontWeight:100,fontSize:'42px',lineHeight:1,color:'rgba(201,168,76,.18)',minWidth:56,textAlign:'center'}}>{String(i+1).padStart(2,'0')}</div>
                  <div>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:10,marginBottom:10}}>
                      <h3 className="jf" style={{fontWeight:600,fontSize:'1.1rem',color:'var(--tp)',margin:0}}>{p.n}</h3>
                      <span className="jf" style={{fontSize:'10px',color:'var(--gold)',letterSpacing:'.08em',fontWeight:300,flexShrink:0}}>{p.tp} · {p.y}</span>
                    </div>
                    <p style={{fontWeight:300,fontSize:'13px',color:'var(--dim)',lineHeight:1.75,marginBottom:18,maxWidth:580}}>{p.d}</p>
                    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{chips(p.t).map(t=><span key={t} className="chi">{t}</span>)}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
