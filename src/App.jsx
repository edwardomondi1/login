import { useState } from 'react'
import SignUp from './sign.jsx'
import Login from './login.jsx'

function App() {
  const [isLogin, setIsLogin] = useState(true) // true for Login, false for SignUp

  return (
    <>
      {isLogin ? <Login onSwitchToSignUp={() => setIsLogin(false)} /> : <SignUp onSwitchToLogin={() => setIsLogin(true)} />}
    </>
  )
}

export default App
