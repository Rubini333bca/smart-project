// src/pages/AssetManagement.js
import React, { useState } from 'react';

export default function AssetManagement({ assets, setAssets }) {
  const [assetForm, setAssetForm] = useState({
    assetId: '',
    name: '',
    category: 'Computer',
    purchaseDate: '',
    condition: 'Good',
  });
  const [assetEditIndex, setAssetEditIndex] = useState(null);

  const handleAssetSubmit = (e) => {
    e.preventDefault();
    if(assetEditIndex!==null){
      const updated = [...assets];
      updated[assetEditIndex] = assetForm;
      setAssets(updated);
      setAssetEditIndex(null);
    } else {
      setAssets([...assets, {...assetForm, id: Date.now()}]);
    }
    setAssetForm({ assetId:'', name:'', category:'Computer', purchaseDate:'', condition:'Good' });
  };

  return (
    <div style={{ padding:'20px' }}>
      <h2>Asset Management 🖥️</h2>
      
      {/* Asset Form */}
      <form onSubmit={handleAssetSubmit} style={{ maxWidth:'500px', marginBottom:'20px' }}>
        <input type="text" placeholder="Asset ID" value={assetForm.assetId} onChange={e=>setAssetForm({...assetForm, assetId:e.target.value})} required />
        <input type="text" placeholder="Asset Name" value={assetForm.name} onChange={e=>setAssetForm({...assetForm, name:e.target.value})} required />
        <select value={assetForm.category} onChange={e=>setAssetForm({...assetForm, category:e.target.value})}>
          <option>Computer</option>
          <option>Projector</option>
          <option>Tablet</option>
          <option>Other</option>
        </select>
        <input type="date" value={assetForm.purchaseDate} onChange={e=>setAssetForm({...assetForm, purchaseDate:e.target.value})} required />
        <select value={assetForm.condition} onChange={e=>setAssetForm({...assetForm, condition:e.target.value})}>
          <option>Good</option>
          <option>Damaged</option>
        </select>
        <button>{assetEditIndex!==null?'Update Asset':'Add Asset'}</button>
      </form>

      {/* Asset Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Asset ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Purchase Date</th>
            <th>Condition</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {assets.length===0 ? <tr><td colSpan="6">No assets</td></tr> :
            assets.map((a,i)=>(
              <tr key={a.id}>
                <td>{a.assetId}</td>
                <td>{a.name}</td>
                <td>{a.category}</td>
                <td>{a.purchaseDate}</td>
                <td>{a.condition}</td>
                <td>
                  <button onClick={()=>{setAssetForm(a); setAssetEditIndex(i)}}>Edit</button>
                  <button onClick={()=>setAssets(assets.filter((_,idx)=>idx!==i))}>Delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}