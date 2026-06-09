import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Sign in to your PopX account</h2>
      <p style={styles.subtitle}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      {['Email Address', 'Password'].map((label) => (
        <div key={label} style={styles.field}>
          <label style={styles.label}>{label}</label>
          <input style={styles.input} placeholder={label}
            type={label === 'Password' ? 'password' : 'text'} />
        </div>
      ))}

      <button style={styles.btn} onClick={() => navigate('/account')}>
        Login
      </button>
    </div>
  );
}

const styles = {
  container: { padding:'32px 24px', height:'100%', boxSizing:'border-box' },
  title: { fontSize:'22px', fontWeight:'700', color:'#1a1a2e', marginBottom:'8px' },
  subtitle: { fontSize:'14px', color:'#888', marginBottom:'32px', lineHeight:'1.6' },
  field: { marginBottom:'20px', display:'flex', flexDirection:'column' },
  label: { fontSize:'12px', color:'#6c5ce7', fontWeight:'600', marginBottom:'4px' },
  input: { border:'none', borderBottom:'1px solid #ddd', padding:'8px 0',
    fontSize:'14px', outline:'none', color:'#333' },
  btn: { width:'100%', background:'#6c5ce7', color:'#fff', border:'none', borderRadius:'8px',
    padding:'16px', fontSize:'16px', fontWeight:'600', cursor:'pointer', marginTop:'8px' },
};