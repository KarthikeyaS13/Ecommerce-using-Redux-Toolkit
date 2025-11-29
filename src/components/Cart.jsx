import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useSelector, useDispatch } from "react-redux"
import { remove } from '../store/cartSlice';
//get the state and display which products are in the cart and read the state using useSelector()
const Cart = () => {
  //here cart is the name of slice which we give
  const products = useSelector(state => state.cart);

  const dispatch = useDispatch()
  const removeFromCart = (id) => {
    //dispatch a remove action
    dispatch(remove(id));
  } 

   const cards = products.map(product => (
    <div className="col-md-12 mb-2">
       <Card key={product.id} className="h-100 p-2">
        <div className="text-center">
      <Card.Img style={{width:"100px",height:"130px"}} 
      variant="top" src={product.image} />
      </div>
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
         INR :{product.price} /-
        </Card.Text>
      </Card.Body>
      <Card.Footer style={{background:"white"}}>
        <Button variant='danger' onClick={() => removeFromCart(product.id) } >Remove Item</Button>
      </Card.Footer>
    </Card>
    </div>
  ) )
  return (
    <>
    <div className="row">
    {cards}

    </div>
    </>
  )
}

export default Cart
