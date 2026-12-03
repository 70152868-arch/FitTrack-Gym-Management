import { useMemo, useState } from 'react'
import { Activity, Users, Dumbbell, CreditCard, LayoutDashboard, LogOut, Search, Plus, Menu, X, Bell, ChevronRight, Trash2, UserRound, CalendarDays, CheckCircle2 } from 'lucide-react'

const initialMembers = [
  { id: 1, name: 'Ali Khan', email: 'ali@gmail.com', plan: 'Monthly', status: 'Active' },
  { id: 2, name: 'Sara Ahmed', email: 'sara@gmail.com', plan: 'Quarterly', status: 'Active' },
  { id: 3, name: 'Ahmed Raza', email: 'ahmed@gmail.com', plan: 'Yearly', status: 'Active' },
]
const initialPlans = [
  { id: 1, name: 'Monthly', price: '2000', duration: '1 month', features: ['Full gym access', 'Fitness support', 'Flexible timing'] },
  { id: 2, name: 'Quarterly', price: '5000', duration: '3 months', features: ['Full gym access', 'Fitness support', 'Flexible timing', 'Progress review'], featured: true },
  { id: 3, name: 'Yearly', price: '15000', duration: '12 months', features: ['Full gym access', 'Fitness support', 'Flexible timing', 'Progress review'] },
]
const initialTrainers = [
  { id: 1, name: 'John Smith', role: 'Strength Coach', rating: '4.9', price: '2500', avatar: '🏋️' },
  { id: 2, name: 'Maria Khan', role: 'Fitness Trainer', rating: '4.8', price: '2000', avatar: '🤸' },
  { id: 3, name: 'David Lee', role: 'Cardio Trainer', rating: '4.7', price: '1800', avatar: '💪' },
]

export default function App() {
  const [screen, setScreen] = useState('login')
  const [page, setPage] = useState('Dashboard')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [notice, setNotice] = useState('')
  const [members, setMembers] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fittrack-members')) || initialMembers } catch { return initialMembers }
  })
  const [query, setQuery] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [newMember, setNewMember] = useState({ name: '', email: '', plan: 'Monthly' })
  const [mobileNav, setMobileNav] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const [plans, setPlans] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem('fittrack-plans')); return Array.isArray(saved) ? saved : initialPlans } catch { return initialPlans }
  })
  const [showPlanForm, setShowPlanForm] = useState(false)
  const [editingPlanId, setEditingPlanId] = useState(null)
  const [planForm, setPlanForm] = useState({ name: '', price: '', duration: '', features: 'Full gym access, Fitness support, Flexible timing' })
  const [trainers, setTrainers] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fittrack-trainers')) || initialTrainers } catch { return initialTrainers }
  })
  const [showTrainerForm, setShowTrainerForm] = useState(false)
  const [editingTrainerId, setEditingTrainerId] = useState(null)
  const [trainerForm, setTrainerForm] = useState({ name: '', role: '', price: '', avatar: '🏋️' })

  const savePlans = (updated) => { setPlans(updated); localStorage.setItem('fittrack-plans', JSON.stringify(updated)) }
  const openPlanForm = (plan = null) => {
    setEditingPlanId(plan?.id ?? null)
    setPlanForm(plan ? { name: plan.name, price: String(plan.price), duration: plan.duration, features: (plan.features || []).join(', ') } : { name: '', price: '', duration: '', features: 'Full gym access, Fitness support, Flexible timing' })
    setShowPlanForm(true)
  }
  const savePlan = (e) => {
    e.preventDefault()
    if (!planForm.name.trim() || !planForm.price.trim() || !planForm.duration.trim()) return
    const oldPlan = editingPlanId ? plans.find(p => p.id === editingPlanId) : null
    const plan = { id: editingPlanId ?? Date.now(), name: planForm.name.trim(), price: planForm.price.trim(), duration: planForm.duration.trim(), features: planForm.features.split(',').map(x => x.trim()).filter(Boolean) }
    const updated = editingPlanId ? plans.map(p => p.id === editingPlanId ? { ...p, ...plan } : p) : [...plans, plan]
    if (oldPlan && oldPlan.name !== plan.name) saveMembers(members.map(m => m.plan === oldPlan.name ? { ...m, plan: plan.name } : m))
    savePlans(updated); setShowPlanForm(false); setEditingPlanId(null)
  }
  const removePlan = (id) => {
    const target = plans.find(p => p.id === id)
    if (target && members.some(m => m.plan === target.name)) { window.alert("This plan is assigned to a member. Change that member's plan before deleting it."); return }
    savePlans(plans.filter(p => p.id !== id))
  }
  const saveMembers = (updated) => {
    setMembers(updated)
    localStorage.setItem('fittrack-members', JSON.stringify(updated))
  }
  const filteredMembers = useMemo(() => members.filter(m => `${m.name} ${m.email} ${m.plan}`.toLowerCase().includes(query.toLowerCase())), [members, query])
  const go = (next) => { setPage(next); setMobileNav(false); setQuery('') }
  const login = (e) => { e.preventDefault(); setNotice(''); setScreen('app'); setPage('Dashboard') }
  const register = (e) => { e.preventDefault(); setNotice('Account created for demo. Please log in.'); setScreen('login') }
  const addMember = (e) => {
    e.preventDefault()
    if (!newMember.name.trim() || !newMember.email.trim()) return
    const updated = [...members, { ...newMember, id: Date.now(), status: 'Active' }]
    saveMembers(updated); setNewMember({ name: '', email: '', plan: 'Monthly' }); setShowAdd(false)
  }
  const removeMember = (id) => saveMembers(members.filter(m => m.id !== id))
  const saveTrainers = (updated) => { setTrainers(updated); localStorage.setItem('fittrack-trainers', JSON.stringify(updated)) }
  const openTrainerForm = (trainer = null) => {
    setEditingTrainerId(trainer?.id ?? null)
    setTrainerForm(trainer ? { name: trainer.name, role: trainer.role, price: trainer.price, avatar: trainer.avatar || '🏋️' } : { name: '', role: '', price: '', avatar: '🏋️' })
    setShowTrainerForm(true)
  }
  const saveTrainer = (e) => {
    e.preventDefault()
    if (!trainerForm.name.trim() || !trainerForm.role.trim() || !trainerForm.price.trim()) return
    const updated = editingTrainerId
      ? trainers.map(t => t.id === editingTrainerId ? { ...t, ...trainerForm } : t)
      : [...trainers, { ...trainerForm, id: Date.now(), rating: 'New' }]
    saveTrainers(updated); setShowTrainerForm(false); setEditingTrainerId(null)
  }
  const removeTrainer = (id) => saveTrainers(trainers.filter(t => t.id !== id))

  if (screen !== 'app') return <div className="auth-page">
    <div className="auth-hero"><div className="brand"><Activity size={27}/><span>Fit</span>Track</div><div className="hero-copy"><p className="eyebrow">GYM MANAGEMENT SYSTEM</p><h1>Train hard.<br/><span>Stay fit.</span></h1><p className="hero-desc">Your gym, your progress. Manage members, trainers and membership plans in one simple place.</p><div className="hero-points"><span><CheckCircle2 size={16}/> Member management</span><span><CheckCircle2 size={16}/> Fitness tracking</span></div></div><div className="hero-foot">FITTRACK · YOUR FITNESS, ORGANIZED</div></div>
    <div className="auth-side"><form className="auth-card" onSubmit={screen === 'login' ? login : register}>
      <div className="mobile-brand brand"><Activity/><span>Fit</span>Track</div>
      <p className="eyebrow">WELCOME {screen === 'login' ? 'BACK' : 'ABOARD'}</p><h2>{screen === 'login' ? 'Sign in to FitTrack' : 'Create your account'}</h2><p className="muted">{screen === 'login' ? 'Enter your details to access your dashboard.' : 'Join the club and manage your fitness journey.'}</p>
      {screen === 'register' && <label>Full name<input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your full name" required/></label>}
      <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label>
      <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" required minLength={4}/></label>
      <button className="primary full" type="submit">{screen === 'login' ? 'Login to dashboard' : 'Create account'} <ChevronRight size={17}/></button>
      {notice && <p className="notice">{notice}</p>}
      <p className="switch-auth">{screen === 'login' ? "Don't have an account?" : 'Already registered?'} <button type="button" className="text-button" onClick={()=>{setScreen(screen==='login'?'register':'login');setNotice('')}}>{screen === 'login' ? 'Register' : 'Login'}</button></p>
      <p className="demo-note">Demo project: any valid email and password can be used.</p>
    </form></div>
  </div>

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard }, { name: 'Members', icon: Users },
    { name: 'Membership Plans', icon: CreditCard }, { name: 'Trainers', icon: Dumbbell },
  ]
  return <div className="app-shell">
    {mobileNav && <button className="scrim" aria-label="Close navigation" onClick={()=>setMobileNav(false)}/>}
    <aside className={`sidebar ${mobileNav?'sidebar-open':''}`}><div className="sidebar-brand"><div className="brand"><Activity/><span>Fit</span>Track</div><button className="close-nav" onClick={()=>setMobileNav(false)}><X/></button></div><div className="workspace-label">WORKSPACE</div><nav>{navItems.map(item=>{const Icon=item.icon;return <button key={item.name} className={`nav-item ${page===item.name?'active':''}`} onClick={()=>go(item.name)}><Icon size={19}/><span>{item.name}</span>{page===item.name&&<span className="nav-dot"/>}</button>})}</nav><div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><Activity size={18}/></div><b>Keep moving!</b><p>Small steps lead to big results.</p></div><button className="nav-item logout" onClick={()=>{setScreen('login');setPassword('')}}><LogOut size={19}/><span>Logout</span></button></div></aside>
    <main className="main-area"><header className="topbar"><div className="topbar-left"><button className="menu-toggle" onClick={()=>setMobileNav(true)}><Menu/></button><div><div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div><div className="top-title">{page}</div></div></div><div className="topbar-right"><button className="icon-button" aria-label="Notifications"><Bell size={19}/><i/></button><div className="profile"><div className="profile-avatar">HR</div><div><b>Hamid Raza</b><small>Administrator</small></div></div></div></header>
      <div className="page-content">
        {page==='Dashboard' && <>
          <div className="welcome-row"><div><p className="eyebrow">OVERVIEW</p><h1>Welcome back, Hamid <span>👋</span></h1><p className="muted">Here’s what’s happening at your gym today.</p></div><div className="date-chip"><CalendarDays size={17}/> Gym overview</div></div>
          <div className="stats-grid"><Stat icon={Users} label="Total Members" value={members.length} trend="Across all plans"/><Stat icon={Dumbbell} label="Active Trainers" value={trainers.length} trend="Available coaches"/><Stat icon={CreditCard} label="Membership Plans" value={plans.length} trend="Flexible options"/><Stat icon={CalendarDays} label="Today's Visits" value="12" trend="Gym check-ins"/></div>
          <div className="dashboard-grid"><section className="panel overview-panel"><div className="panel-heading"><div><h3>Weekly activity</h3><p className="muted">Gym visit overview</p></div><span className="tag">THIS WEEK</span></div><div className="chart"><div className="y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div className="chart-area"><div className="grid-lines"><i/><i/><i/><i/><i/></div><div className="bars">{[42,62,54,82,67,95,73].map((h,i)=><div className="bar-wrap" key={i}><div className="bar" style={{height:`${h}%`}}/><span>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span></div>)}</div></div></div></section><section className="panel quick-panel"><div className="panel-heading"><div><h3>Quick actions</h3><p className="muted">Manage your gym faster</p></div></div><button className="quick-action" onClick={()=>{go('Members');setShowAdd(true)}}><span className="quick-icon orange"><Plus/></span><span><b>Add new member</b><small>Register a gym member</small></span><ChevronRight/></button><button className="quick-action" onClick={()=>go('Membership Plans')}><span className="quick-icon purple"><CreditCard/></span><span><b>View membership plans</b><small>Explore available plans</small></span><ChevronRight/></button><button className="quick-action" onClick={()=>go('Trainers')}><span className="quick-icon green"><Dumbbell/></span><span><b>Meet the trainers</b><small>View coaching team</small></span><ChevronRight/></button></section></div>
          <section className="panel recent-panel"><div className="panel-heading"><div><h3>Recent members</h3><p className="muted">Latest people added to FitTrack</p></div><button className="small-link" onClick={()=>go('Members')}>View all <ChevronRight size={15}/></button></div><MemberTable rows={members.slice(-3).reverse()} onDelete={removeMember} compact/></section>
        </>}
        {page==='Members' && <><div className="page-intro"><div><p className="eyebrow">MEMBER DIRECTORY</p><h1>Members</h1><p className="muted">Manage and keep track of your gym members.</p></div><button className="primary" onClick={()=>setShowAdd(true)}><Plus size={18}/> Add member</button></div><div className="member-summary"><div><Users/><span><b>{members.length}</b><small>Total registered members</small></span></div><div><CheckCircle2/><span><b>{members.filter(m=>m.status==='Active').length}</b><small>Active memberships</small></span></div></div><section className="panel table-panel"><div className="table-toolbar"><div><h3>All members</h3><p className="muted">Member information and membership status</p></div><div className="search-box"><Search size={17}/><input placeholder="Search members..." value={query} onChange={e=>setQuery(e.target.value)}/></div></div><MemberTable rows={filteredMembers} onDelete={removeMember}/></section></>}
        {page==='Membership Plans' && <><div className="page-intro"><div><p className="eyebrow">MEMBERSHIPS</p><h1>Membership plans</h1><p className="muted">Add, edit prices and manage your gym membership plans.</p></div><button className="primary" onClick={()=>openPlanForm()}><Plus size={18}/> Add plan</button></div>{plans.length===0 ? <section className="panel empty-state">No membership plans yet. Click Add plan to create one.</section> : <div className="plans-grid">{plans.map(plan=><section className={`plan-card ${plan.featured?'featured':''}`} key={plan.id}>{plan.featured&&<div className="popular">MOST POPULAR</div>}<div className="plan-symbol"><CreditCard/></div><h3>{plan.name}</h3><p className="muted">A simple plan for your routine</p><div className="plan-price">Rs. {Number(plan.price || 0).toLocaleString('en-PK')}<small> / {plan.duration}</small></div><div className="plan-divider"/><p className="feature-label">WHAT'S INCLUDED</p>{(plan.features || []).map(f=><div className="feature" key={f}><CheckCircle2 size={17}/>{f}</div>)}<button className={plan.featured?'primary full':'secondary full'} onClick={()=>setSelectedPlan(plan.name)}>{selectedPlan===plan.name?'Selected':'Choose plan'}</button><div className="plan-actions"><button className="secondary" onClick={()=>openPlanForm(plan)}>Edit / Change price</button><button className="delete-button" title="Delete plan" onClick={()=>removePlan(plan.id)}><Trash2 size={17}/></button></div></section>)}</div>}</>}
        {page==='Trainers' && <><div className="page-intro"><div><p className="eyebrow">OUR TEAM</p><h1>Manage trainers</h1><p className="muted">Add trainers, update their details and set training prices.</p></div><button className="primary" onClick={()=>openTrainerForm()}><Plus size={18}/> Add trainer</button></div><div className="trainers-grid">{trainers.map(t=><section className="trainer-card" key={t.id}><div className="trainer-cover"><div className="trainer-avatar">{t.avatar}</div><span className="trainer-status"><i/> Available</span></div><div className="trainer-info"><h3>{t.name}</h3><p className="muted">{t.role}</p><div className="trainer-price">Rs. {Number(t.price || 0).toLocaleString('en-PK')} <small>/ month</small></div><div className="trainer-bottom"><span>★ {t.rating} <small>Rating</small></span><div className="trainer-actions"><button className="secondary" onClick={()=>openTrainerForm(t)}>Edit</button><button className="delete-button" title="Delete trainer" onClick={()=>removeTrainer(t.id)}><Trash2 size={16}/></button></div></div></div></section>)}</div>{trainers.length===0&&<section className="panel empty-state">No trainers added yet. Select Add trainer to create one.</section>}</>}
      </div><footer className="footer">© 2026 FitTrack Gym Management <span>Built for your fitness journey</span></footer>
    </main>
    {showPlanForm&&<div className="modal-backdrop" onClick={()=>setShowPlanForm(false)}><form className="modal" onSubmit={savePlan} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">MEMBERSHIP DETAILS</p><h2>{editingPlanId?'Edit membership plan':'Add membership plan'}</h2></div><button type="button" className="icon-button" onClick={()=>setShowPlanForm(false)}><X/></button></div><label>Plan name<input value={planForm.name} onChange={e=>setPlanForm({...planForm,name:e.target.value})} placeholder="e.g. Monthly" required/></label><label>Price (PKR)<input type="number" min="0" value={planForm.price} onChange={e=>setPlanForm({...planForm,price:e.target.value})} placeholder="e.g. 2000" required/></label><label>Duration<input value={planForm.duration} onChange={e=>setPlanForm({...planForm,duration:e.target.value})} placeholder="e.g. 1 month" required/></label><label>Features (separate with commas)<input value={planForm.features} onChange={e=>setPlanForm({...planForm,features:e.target.value})} placeholder="Gym access, Fitness support"/></label><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowPlanForm(false)}>Cancel</button><button className="primary" type="submit">{editingPlanId?'Save changes':'Add plan'}</button></div></form></div>}
    {showTrainerForm&&<div className="modal-backdrop" onClick={()=>setShowTrainerForm(false)}><form className="modal" onSubmit={saveTrainer} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">TRAINER DETAILS</p><h2>{editingTrainerId?'Edit trainer':'Add new trainer'}</h2></div><button type="button" className="icon-button" onClick={()=>setShowTrainerForm(false)}><X/></button></div><label>Trainer name<input value={trainerForm.name} onChange={e=>setTrainerForm({...trainerForm,name:e.target.value})} placeholder="Enter trainer name" required/></label><label>Specialization / role<input value={trainerForm.role} onChange={e=>setTrainerForm({...trainerForm,role:e.target.value})} placeholder="e.g. Strength Coach" required/></label><label>Monthly price (PKR)<input type="number" min="0" value={trainerForm.price} onChange={e=>setTrainerForm({...trainerForm,price:e.target.value})} placeholder="e.g. 2500" required/></label><label>Avatar<select value={trainerForm.avatar} onChange={e=>setTrainerForm({...trainerForm,avatar:e.target.value})}><option value="🏋️">🏋️ Strength</option><option value="🤸">🤸 Fitness</option><option value="💪">💪 Cardio</option><option value="🧘">🧘 Yoga</option></select></label><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowTrainerForm(false)}>Cancel</button><button className="primary" type="submit">{editingTrainerId?'Save changes':'Add trainer'}</button></div></form></div>}
    {showAdd&&<div className="modal-backdrop" onClick={()=>setShowAdd(false)}><form className="modal" onSubmit={addMember} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">MEMBER DETAILS</p><h2>Add new member</h2></div><button type="button" className="icon-button" onClick={()=>setShowAdd(false)}><X/></button></div><label>Full name<input value={newMember.name} onChange={e=>setNewMember({...newMember,name:e.target.value})} placeholder="Enter member name" required/></label><label>Email address<input type="email" value={newMember.email} onChange={e=>setNewMember({...newMember,email:e.target.value})} placeholder="member@example.com" required/></label><label>Membership plan<select value={newMember.plan} onChange={e=>setNewMember({...newMember,plan:e.target.value})}>{plans.map(p=><option key={p.id} value={p.name}>{p.name}</option>)}</select></label><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowAdd(false)}>Cancel</button><button className="primary" type="submit"><Plus size={17}/> Add member</button></div></form></div>}
  </div>
}

function Stat({icon:Icon,label,value,trend}) { return <section className="stat-card"><div className="stat-top"><span className="stat-icon"><Icon size={20}/></span><span className="stat-trend">↗</span></div><b className="stat-value">{value}</b><span className="stat-label">{label}</span><small className="stat-foot">{trend}</small></section> }
function MemberTable({rows,onDelete,compact=false}) { return <div className="table-scroll"><table><thead><tr><th>MEMBER</th><th>EMAIL ADDRESS</th><th>PLAN</th><th>STATUS</th>{!compact&&<th>ACTION</th>}</tr></thead><tbody>{rows.length?rows.map(m=><tr key={m.id}><td><div className="member-cell"><div className="member-avatar">{m.name.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()}</div><b>{m.name}</b></div></td><td className="email-cell">{m.email}</td><td><span className="plan-pill">{m.plan}</span></td><td><span className="status-pill"><i/>{m.status}</span></td>{!compact&&<td><button className="delete-button" title="Remove member" onClick={()=>onDelete(m.id)}><Trash2 size={16}/></button></td>}</tr>):<tr><td colSpan={compact?4:5} className="empty-state">No members found. Add a member to get started.</td></tr>}</tbody></table></div> }
