import CartWidget from './CartWidget'

function NavBar() {
  return (
    <nav className="navbar">
      <img src="/logo-principal.jpg" alt="PadelPROShop" className="navbar-logo" />
      <ul className="nav-menu">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Productos</a></li>
        <li><a href="#">Sobre Nosotros</a></li>
        <li><a href="#">Contacto</a></li>
        <li><a href="#">Servicios</a></li>
        <li><a href="#">Carrito</a></li>
      </ul>
      <CartWidget />
    </nav>
  )
}

export default NavBar