import Link from 'next/link'
import '../home.css'
export default function Menu() {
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

      <h2 className='sobre'>quero ser uma programadora de sucesso, e para isso estou me dedicando muito aos estudos, e espero conseguir alcançar meus objetivos.

      </h2>
      <Link href='/menu'>Menu</Link>

    </div>

  );
}