import Link from 'next/link'
import '../home.css'
export default function Contatos() {
  return (
    <div className="cont">
      <header className="header">
        

        <nav>
          <ul className="menu">
            <li><a href="/menu">Meus planos</a></li>
            <li><a href="/">Sobre mim</a></li>
          </ul>
        </nav>
      </header>

      <h2 className='sobre'>Eu me chamo Maria Helena, tenho 17 anos.
        No momento curso ads no senai e me encontro no terceiro ano do ensino médio

      </h2>
      <a href='/menu'>Menu</a>

    </div>

  );
}