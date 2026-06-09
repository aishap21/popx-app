import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [isPaid, setIsPaid] = useState(false);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Create your PopX account</h2>

      {['Full Name*', 'Phone Number*', 'Email Address*', 'Password*', 'Company Name'].map((label) => (
        <div key={label} style={styles.field}>
          <label style={styles.label}>{label}</label>
          <input style={styles.input} placeholder={label} />
        </div>
      ))}

      <div style={styles.field}>
        <label style={styles.label}>Are you an Agency?*</label>
        <div style={{ display:'flex', gap:'20px', marginTop:'8px' }}>
          {['Yes', 'No'].map(opt => (
            <label key={opt} style={{ display:'flex', alignItems:'center', gap:'6px', cursor:'pointer' }}>
              <input type="radio" name="agency" value={opt}
                checked={isPaid === (opt === 'Yes')}
                onChange={() => setIsPaid(opt === 'Yes')} />
              {opt}
            </label>
          ))}
        </div>
      </div>

      <button style={styles.btn} onClick={() => navigate('/account')}>
        Create Account
      </button>
    </div>
  );
}

const styles = {
  container: { padding:'32px 24px', height:'100%', boxSizing:'border-box', overflowY:'auto' },
  title: { fontSize:'22px', fontWeight:'700', color:'#1a1a2e', marginBottom:'24px' },
  field: { marginBottom:'18px', display:'flex', flexDirection:'column' },
  label: { fontSize:'12px', color:'#6c5ce7', fontWeight:'600', marginBottom:'4px' },
  input: { border:'none', borderBottom:'1px solid #ddd', padding:'8px 0',
    fontSize:'14px', outline:'none', color:'#333' },
  btn: { width:'100%', background:'#6c5ce7', color:'#fff', border:'none', borderRadius:'8px',
    padding:'16px', fontSize:'16px', fontWeight:'600', cursor:'pointer', marginTop:'16px' },
};