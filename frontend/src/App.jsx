import { useState } from "react";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
 
export default function App() {
  const [user, setUser] = useState(null);
 
  return user
    ? <Dashboard user={user} onSignOut={() => setUser(null)} />
    : <LoginPage onLogin={setUser} />;
}
 