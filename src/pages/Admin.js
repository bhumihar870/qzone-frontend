import {useState} from 'react';
import api from '../api';
export default function Admin(){
  const [form,setForm]=useState({name:'',category:'Sofa',price:'',originalPrice:'',description:'',imageBase64:''});
  const token = localStorage.getItem('token');
  const upload = e=>{ const file=e.target.files[0]; const reader=new FileReader(); reader.onload=()=>setForm({...form,imageBase64:reader.result}); reader.readAsDataURL(file); };
  const submit = async e=>{ e.preventDefault(); await api.post('/admin/product', form, {headers:{Authorization:`Bearer ${token}`}}); alert('Product added to Qzone!'); };
  return (<div style={{maxWidth:600,margin:'40px auto',background:'white',padding:24,borderRadius:12}}>
    <h2>Qzone Admin - Add Furniture</h2>
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} style={{width:'100%',padding:8,margin:6}}/>
      <select onChange={e=>setForm({...form,category:e.target.value})} style={{width:'100%',padding:8,margin:6}}>{["Sofa","Bed","Chair","Table","Wardrobe","Decor","Dining Set","Office Desk","Bookshelf","TV Unit","Shoe Rack","Coffee Table","Recliner","Bean Bag","Mattress","Side Table","Cabinet","Outdoor","Kids Furniture","Dressing Table"].map(c=><option key={c}>{c}</option>)}</select>
      <input placeholder="Price" onChange={e=>setForm({...form,price:e.target.value})} style={{width:'48%',padding:8,margin:6}}/>
      <input placeholder="MRP" onChange={e=>setForm({...form,originalPrice:e.target.value})} style={{width:'48%',padding:8,margin:6}}/>
      <textarea placeholder="Description" onChange={e=>setForm({...form,description:e.target.value})} style={{width:'100%',padding:8,margin:6}}/>
      <input type="file" accept="image/*" onChange={upload} style={{margin:6}}/>
      <button style={{width:'100%',padding:12,background:'#16a34a',color:'white',border:0}}>Upload to Cloudinary & Save</button>
    </form>
  </div>)
}
