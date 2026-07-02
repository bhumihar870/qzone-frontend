import {useState} from 'react';
import api from '../api';
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const submit = async e=>{ e.preventDefault(); const r = await api.post('/auth/login',{email,password}); localStorage.setItem('token', r.data.token); alert('Logged in as '+r.data.user.name); window.location='/' };
  return (<div style={{maxWidth:360,margin:'60px auto',padding:24,background:'white',borderRadius:12}}>
    <h2>Qzone Login</h2><p>ab furniture kyu khojna jab Q hai</p>
    <form onSubmit={submit}>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:10,margin:'8px 0'}}/>
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:10,margin:'8px 0'}}/>
      <button style={{width:'100%',padding:12,background:'#0f172a',color:'white',border:0,borderRadius:8}}>Login</button>
    </form>
  </div>)
}
