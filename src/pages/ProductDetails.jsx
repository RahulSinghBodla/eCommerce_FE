import { useState } from "react";
import useFetch from "../components/useFetch.jsx";
import Nav from "../components/Nav.jsx";
import { useParams } from "react-router-dom";
export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const increase = () => setQuantity(quantity + 1);
  const decrease = () => {
    if (quantity > 0) setQuantity(quantity - 1);
  };

  const {prodId} = useParams()
  const {data,loading,error} = useFetch(`http://localhost:3000/api/products/${prodId}`)
  console.log(data);
  const myProduct = data?.data?.product || {};
  if(loading) return <p>product details are loading.</p>
  if(error) return <p>some error while fetching details.</p>
  return (
    <>
      <Nav />
      <div className="bg-body-secondary">
        <div className="bg-white container my-2">
          <div className="d-flex justify-content-start">
            <div className="d-flex flex-column">
              <div className="bg-secondary position-relative">
                <img
                  src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                  alt=""
                  width={180}
                  height={360}
                  className="img-fluid py-2"
                />
                <i className="bi bi-heart position-absolute top-0 end-0 m-2 fs-5"></i>
              </div>
              <button className="bg-primary mt-2 text-white">Buy Now</button>
              <button className="bg-secondary mt-2 text-white">
                Add To Cart
              </button>
            </div>
            <div className="w-50 px-5 fs-3">
              <p>{myProduct.name}</p>
              <span>{myProduct.rating}</span>
              <span className="text-warning">// need to make some changes here.
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star"></i>
              </span>
              <div className="py-2">
                <span className="pt-2 fw-bolder">₹{myProduct.price} - ({myProduct.price} * {myProduct.discountPercentage})/100</span>
                <span className="text-decoration-line-through px-3">₹{myProduct.price}</span>
                <div>{myProduct.discountPercentage}% off</div>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span>Quantity: </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="feather feather-minus-circle"
                  style={{ cursor: "pointer" }}
                  onClick={decrease}
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
                <span
                  className="d-flex align-items-center justify-content-center border"
                  style={{
                    width: "40px",
                    height: "40px",
                    fontWeight: "500",
                  }}
                >
                  {quantity}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="feather feather-plus-circle"
                  style={{ cursor: "pointer" }}
                  onClick={increase}
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="16"></line>
                  <line x1="8" y1="12" x2="16" y2="12"></line>
                </svg>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span>Size: </span>
                {myProduct.size?.map(ele => <span
                  className="d-flex align-items-center justify-content-center border text-grey"
                  style={{
                    width: "40px",
                    height: "40px",
                    fontWeight: "500",
                  }}
                >
                  {ele}
                </span>)}
              </div>
              <hr />
              <div className="d-flex justify-content-between text-center mt-4">
                <div>
                  <i className="bi bi-arrow-repeat fs-3"></i>
                  <p className="small mb-0">10 Days</p>
                  <p className="small text-muted">Returnable</p>
                </div>

                <div>
                  <i className="bi bi-cash-coin fs-3"></i>
                  <p className="small mb-0">Pay on</p>
                  <p className="small text-muted">Delivery</p>
                </div>

                <div>
                  <i className="bi bi-truck fs-3"></i>
                  <p className="small mb-0">Free</p>
                  <p className="small text-muted">Delivery</p>
                </div>

                <div>
                  <i className="bi bi-shield-lock fs-3"></i>
                  <p className="small mb-0">Secure</p>
                  <p className="small text-muted">Payment</p>
                </div>
              </div>
              <hr />
              <div>
                <p className="fw-semibold">Description:</p>
                <ul className="fs-5">
                  {myProduct.description.map(ele => <li>{ele}</li>)}
                </ul>
              </div>
            </div>
          </div>
          <div className="border-top my-4 mx-4 fw-bold"></div>
          <p className="fs-5 fw-bold px-4">
            More items you may like in apparel
          </p>
          <div className="container d-flex justify-content-between">
            <div className="d-flex flex-column">
              <div className="bg-secondary position-relative">
                <img
                  src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                  alt=""
                  width={180}
                  height={360}
                  className="img-fluid py-2"
                />
                <i className="bi bi-heart position-absolute top-0 end-0 m-2 fs-5"></i>
              </div>
              <p>Men Premium Jacket</p>
              <p className="pt-2 fw-bolder text-center">₹2000</p>
              <button className="bg-secondary mt-2">Add To Cart</button>
            </div>
            <div>
              <div className="bg-secondary position-relative">
                <img
                  src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                  alt=""
                  width={180}
                  height={360}
                  className="img-fluid py-2"
                />
                <i className="bi bi-heart position-absolute top-0 end-0 m-2 fs-5"></i>
              </div>
              <p>Men Premium Jacket</p>
              <p className="pt-2 fw-bolder text-center">₹2000</p>
              <button className="bg-secondary mt-2 w-100">Add To Cart</button>
            </div>
            <div>
              <div className="bg-secondary position-relative">
                <img
                  src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                  alt=""
                  width={180}
                  height={360}
                  className="img-fluid py-2"
                />
                <i className="bi bi-heart position-absolute top-0 end-0 m-2 fs-5"></i>
              </div>
              <p>Men Premium Jacket</p>
              <p className="pt-2 fw-bolder text-center">₹2000</p>
              <button className="bg-secondary mt-2 w-100">Add To Cart</button>
            </div>
            <div>
              <div className="bg-secondary position-relative">
                <img
                  src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                  alt=""
                  width={180}
                  height={360}
                  className="img-fluid py-2"
                />
                <i className="bi bi-heart position-absolute top-0 end-0 m-2 fs-5"></i>
              </div>
              <p>Men Premium Jacket</p>
              <p className="pt-2 fw-bolder text-center">₹2000</p>
              <button className="bg-secondary mt-2 w-100">Add To Cart</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
