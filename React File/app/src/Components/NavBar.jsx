import { Link } from "react-router-dom"
function NavBar(){
 return (<>

<nav 
className="navbar navbar-expand-lg navbar-light bg-light">
  <Link 
  className="navbar-brand" to="/"> Home </Link>
  <button 
  className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
    <span 
    className="navbar-toggler-icon"></span>
  </button>
  <div 
  className="collapse navbar-collapse" id="navbarText">
    <ul 
    className="navbar-nav mr-auto">
      <li 
      className="nav-item active">
        <Link className="nav-link" to="/About">About 
        </Link>
      </li>
      <li 
      className="nav-i>tem">
        <Link 
        className="nav-link" to="/Contact">Contact</Link>
      </li>
      <li 
      className="nav-item">
        <Link 
        className="nav-link" to="/Career">Career</Link>
      </li>
    </ul>
    
  </div>
</nav>
</>)}

export default NavBar