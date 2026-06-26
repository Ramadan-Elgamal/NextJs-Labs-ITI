import '@/styles/globals.css'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { SessionProvider, useSession, signIn, signOut } from "next-auth/react"

const Navbar = () => {
  const { data: session, status } = useSession()

  return (
    <nav className="nav-bar-light flex justify-between items-center">
      <div className="flex gap-4 text-body-md">
        <Link href="/" className="hover:text-shade-600 transition-colors">Home</Link>
        {session && (
          <Link href="/news" className="hover:text-shade-600 transition-colors">News</Link>
        )}
      </div>

      <div>
        {status === "loading" ? (
          <span className="text-caption text-shade-50">Loading...</span>
        ) : session ? (
          <div className="flex items-center gap-4">
             {session.user.image && (
              <img 
                src={session.user.image} 
                alt="Profile" 
                className="w-8 h-8 rounded-pill"
              />
            )}
            <span className="text-body-md hidden sm:inline-block">
              {session.user.name || session.user.email}
            </span>
            <button 
              onClick={() => signOut()} 
              className="button-outline-on-light"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <button 
            onClick={() => signIn()} 
            className="button-primary-pill"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  )
}

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const router = useRouter()
  const is404 = router.pathname === '/404'

  return (
    <SessionProvider session={session}>
      {!is404 && <Navbar />}
      <Component {...pageProps} />
    </SessionProvider>
  )
}