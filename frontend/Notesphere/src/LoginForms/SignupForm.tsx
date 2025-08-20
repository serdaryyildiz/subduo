import React from 'react'

type SignupFormProps = {
    toLoginForm : () => void
}

const SignupForm = ({toLoginForm} : SignupFormProps) => {
  return (
    <div className="relative flex-1 bg-surface flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
            <h2 className="text-3xl font-bold mb-6">Kayit Ol</h2>
            <form className="space-y-4">
              <div className='flex flex-row justify-center'>
                <div className='mr-2'>
                    <label className="block mb-1 text-sm font-medium" htmlFor="name">İsim</label>
                    <input
                        id="name"
                        type="name"
                        placeholder="Adınızı giriniz "
                        className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

                <div className='ml-2'>
                    <label className="block mb-1 text-sm font-medium" htmlFor="surname">Soyisim</label>
                    <input
                        id="surname"
                        type="surnamename"
                        placeholder="Soyadınızı giriniz "
                        className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

              </div>
              <div>
                <label className="block mb-1 text-sm font-medium" htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Email'inizi giriniz "
                    className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium" htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Şifrenizi giriniz"
                    className="w-full rounded-lg border border-border bg-surface-muted px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button 
              type="submit" 
              className="w-full rounded-lg bg-primary text-white py-2 hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/40">Kayıt Ol</button>
            </form>
            <p 
            className="mt-4 text-sm text-text-muted"> 
                Zaten bir hesabiniz var mi? <button onClick={toLoginForm} className="text-primary hover:underline">Giriş Yap</button>
            </p>
        </div>
    </div>
  )
}

export default SignupForm