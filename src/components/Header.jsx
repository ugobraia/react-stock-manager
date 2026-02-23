import { Link } from "react-router-dom";

export default function Header () {
  return (
    <header>
      <Link to='/'><h2>React Stock</h2></Link>
      <nav>
        <Link to='/'>Início</Link>
        <Link to='/products'>Produtos</Link>
      </nav>
    </header>
  )
}