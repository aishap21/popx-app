export default function Account() {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.avatar}>
          <img src="https://i.pravatar.cc/80" alt="avatar" style={styles.avatarImg} />
          <div style={styles.cameraIcon}>📷</div>
        </div>
        <div>
          <p style={styles.name}>Marry Doe</p>
          <p style={styles.email}>Marry@Gmail.Com</p>
        </div>
      </div>
      <div style={styles.divider} />
      <p style={styles.bio}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut consequat mauris
        tellus, a condimentum metus dictum quis.
      </p>
    </div>
  );
}

const styles = {
  container: { padding:'24px', height:'100%', boxSizing:'border-box' },
  header: { display:'flex', alignItems:'center', gap:'16px', marginBottom:'20px' },
  avatar: { position:'relative', width:'72px', height:'72px' },
  avatarImg: { width:'72px', height:'72px', borderRadius:'50%', objectFit:'cover' },
  cameraIcon: { position:'absolute', bottom:0, right:0, background:'#6c5ce7',
    borderRadius:'50%', width:'22px', height:'22px', display:'flex',
    alignItems:'center', justifyContent:'center', fontSize:'12px' },
  name: { fontWeight:'700', fontSize:'16px', color:'#1a1a2e', margin:'0 0 4px' },
  email: { fontSize:'13px', color:'#888', margin:0 },
  divider: { height:'1px', background:'#eee', margin:'16px 0' },
  bio: { fontSize:'14px', color:'#666', lineHeight:'1.7' },
};