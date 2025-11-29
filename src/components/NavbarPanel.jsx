import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import { Link, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
//useSelector is used to get the state from redux here we are using to show the cart length 
const NavbarPanel = () => {
  const cartProducts = useSelector(state =>state.cart);
  return (
    <>
      <Navbar expand="lg" bg="light">
        <Container fluid>
          <Navbar.Brand style={{ fontSize: "32px", fontWeight: "bold" }}>Redux Toolkit</Navbar.Brand>

          <Nav>
            <Nav.Link as={Link} to="/"  style={{marginLeft:"14px", fontSize: "22px",fontWeight: "bolder",textDecoration:"underline" }}>Products</Nav.Link>
          </Nav>

          <Navbar.Toggle />

          <Navbar.Collapse className="justify-content-end ">
            <Nav.Link as={Link} to="/cart" style={{ fontSize: "25px",fontWeight: "bolder",color:"gray" }}>My Bag: ({cartProducts.length})</Nav.Link>
          </Navbar.Collapse>
        </Container>
      </Navbar>

    </>
  );
};

export default NavbarPanel;
