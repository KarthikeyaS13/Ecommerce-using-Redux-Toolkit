import { useEffect } from "react";
//import axios from "axios";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useDispatch, useSelector } from "react-redux";
import { add } from "../store/cartSlice";
import { getProducts } from "../store/productsSlice";
import { Alert } from "react-bootstrap";
import StatusCode from "../utils/StatusCode";

const Product = () => {
  const dispatch = useDispatch();
  const { data: products, status } = useSelector((state) => state.products);
  const cartItems = useSelector((state) => state.cart);

  //const [products, getProducts] = useState([]); used when we are calling api from component

  useEffect(() => {
    /*const loadProducts = async () => {
      const response = await axios.get("https://fakestoreapi.com/products");
      getProducts(response.data);
    };
    loadProducts();*/

    //calling from redux dispatch action from fetchProducts
    dispatch(getProducts());
  }, []);

  if (status === StatusCode.LOADING) {
    return <p>Loading...</p>;
  }
  if (status === StatusCode.ERROR) {
    return <Alert key="danger" variant="danger" >Something went wrong! Please try again later</Alert>
  }

  const addToCart = (product) => {
    const exists = cartItems.some((item) => item.id === product.id);
    if (!exists) dispatch(add(product));
  };

  const cards = products.map((product) => (
    <div key={product.id} className="col-md-3 mb-4">
      <Card className="h-100 p-2">
        <div className="text-center">
          <Card.Img
            style={{ width: "120px", height: "150px" }}
            variant="top"
            src={product.image}
          />
        </div>

        <Card.Body>
          <Card.Title style={{ fontSize: "14px" }}>{product.title}</Card.Title>
          <Card.Text>INR {product.price} /-</Card.Text>
        </Card.Body>

        <Card.Footer style={{ background: "white" }}>
          <center>
            <Button variant="primary" onClick={() => addToCart(product)}>
              Add To Cart
            </Button>
          </center>
        </Card.Footer>
      </Card>
    </div>
  ));

  return (
    <div className="container mt-4">
      <div className="row">{cards}</div>
    </div>
  );
};

export default Product;
