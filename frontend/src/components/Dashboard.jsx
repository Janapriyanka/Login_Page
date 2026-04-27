export default function Dashboard({ user, onSignOut }) {
  const firstName = user.name.split(" ")[0];
  const initial   = firstName[0].toUpperCase();
 
  const profiles = [
    { icon: "🎬", color: "#b22222", label: firstName },
    { icon: "🎭", color: "#0071eb", label: "Kids" },
  ];
 
  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <span className="logo">NETFLIX</span>
        <div className="user-badge">
          <div className="avatar">{initial}</div>
          <span className="user-name">{user.name}</span>
          <button className="btn-signout" onClick={onSignOut}>Sign Out</button>
        </div>
      </nav>
 
      <div className="dash-content">
        <h2>Welcome back, {firstName}!</h2>
        <p>Who&apos;s watching Netflix today?</p>
 
        <div className="profiles">
          {profiles.map(p => (
            <div className="profile-card" key={p.label}>
              <div className="profile-icon" style={{ background: p.color }}>
                {p.icon}
              </div>
              <span>{p.label}</span>
            </div>
          ))}
          <div className="profile-card">
            <div className="profile-icon add-profile">+</div>
            <span>Add Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
}
 