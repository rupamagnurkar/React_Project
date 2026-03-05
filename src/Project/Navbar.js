// import { Link } from "react-router-dom";

// function Navbar(){
//      const mystyle={backgroundColor:"white",color:"white"}
//     return(
//         <div>
//             <nav style={mystyle}>
//                 <button><Link to=''>History</Link>&nbsp;&nbsp;&nbsp;
//                 <Link to='IPLTable'>IPLTable</Link>&nbsp;&nbsp;&nbsp;
//                 <Link to='Register'>Register</Link>&nbsp;&nbsp;&nbsp;
//                 {/* <Link to='SimpleForm'>SimpleForm</Link>&nbsp;&nbsp;&nbsp; */}


//                 </button>
//             </nav>
//         </div>
//     )
// }
// export default Navbar;
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <Link to="/">History</Link>
        </li>
        <li>
          <Link to="/Teams">Teams</Link>
        </li>
        <li>
          <Link to="/Register">Register</Link>
        </li>
      
      </ul>
    </nav>
  );
}

export default Navbar;