import Link from 'next/link'
import './home.css'
export default function Home() {
  return (
    <div className="cont">
      <header className="header">
        

        <nav>
          <ul className="menu">
            <li><Link href='/menu'>Meus planos</Link></li>
            <li><Link href="/contatos">Sobre mim</Link></li>
          </ul>
        </nav>
      </header>

      <h2 className='sobre'>Me conheça!!

      </h2>
      <Link href='/menu'>Menu</Link>

    </div>

  );
}