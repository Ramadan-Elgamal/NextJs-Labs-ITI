import Link from 'next/link'

const Navbar = () => (
  <nav className="bg-canvas-light text-ink px-xl py-lg flex justify-between items-center border-b border-hairline-light">
    <Link href="/" className="font-display font-weight-display-thin text-heading-xl tracking-heading-xl hover:text-shade-60 transition-colors">
      AppRouterLab
    </Link>
    <div className="flex gap-md items-center">
      <Link href="/" className="text-body-strong hover:text-shade-60 transition-colors">
        Products
      </Link>
    </div>
  </nav>
)

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="px-xl py-[48px] max-w-[1440px] mx-auto">
        {children}
      </main>
    </>
  )
}