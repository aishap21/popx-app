import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to PopX</h1>
      <p style={styles.subtitle}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <button style={styles.primaryBtn} onClick={() => navigate('/signup')}>
        Create Account
      </button>
      <button style={styles.secondaryBtn} onClick={() => navigate('/login')}>
        Already Registered? Login
      </button>
    </div>
  );
}

const styles = {
  container: { display:'flex', flexDirection:'column', justifyContent:'flex-end',
    padding:'40px 24px', height:'100%', boxSizing:'border-box' },
  title: { fontSize:'28px', fontWeight:'700', color:'#1a1a2e', marginBottom:'12px' },
  subtitle: { fontSize:'14px', color:'#888', marginBottom:'40px', lineHeight:'1.6' },
  primaryBtn: { background:'#6c5ce7', color:'#fff', border:'none', borderRadius:'8px',
    padding:'16px', fontSize:'16px', fontWeight:'600', cursor:'pointer', marginBottom:'12px' },
  secondaryBtn: { background:'#e8e4ff', color:'#6c5ce7', border:'none', borderRadius:'8px',
    padding:'16px', fontSize:'16px', fontWeight:'600', cursor:'pointer' },
};