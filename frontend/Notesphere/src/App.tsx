import React from 'react';
import { useState } from 'react';
import ImagePanel from './LoginForms/ImagePanel';
import LoginForm from './LoginForms/LoginForm';
import SignupForm from './LoginForms/SignupForm';


const App = () => {
  const [isSignUp , setIsSignUp] = useState(false);
  return (
    <div 
      className='relative min-h-screen w-screen bg-bg text-text flex items-center justify-center'>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_55%_at_80%_10%,hsl(var(--primary)/0.08),transparent_60%)]"></div>

          <section className="relative flex max-w-5xl w-full min-h-[500px] rounded-2xl overflow-hidden shadow-xl">
            { isSignUp ? (<SignupForm toLoginForm={() => setIsSignUp(false)} />)
             : (  <ImagePanel />)}

             { isSignUp ? 
              (  <ImagePanel />) :
              <LoginForm toSignUpClick={() => setIsSignUp(true)} />}
          </section>
    </div>
  )
}

export default App