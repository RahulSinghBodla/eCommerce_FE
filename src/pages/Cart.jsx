import Nav from "../components/Nav";
import useFetch from "../components/useFetch.jsx";
import { useState } from "react";
export default function Cart() {
  const [quantity, setQuantity] = useState(1);
  const increase = () => setQuantity(quantity + 1);
  const decrease = () => {
    if (quantity > 0) setQuantity(quantity - 1);
  };
  return (
    <>
      <Nav />
      <div className="bg-body-secondary">
        <p className="py-3 fs-5 fw-bolder text-center">MY CART(1)</p>
        <div className="d-flex justify-content-center">
          <div>
            <div className="row">
              <div className="col-md-7">
                <div>
                  <div className="d-flex justify-content-start">
                    <div className="row">
                      <div className="col-md-5 bg-secondary">
                        <img
                          src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                          alt=""
                          width={220}
                          height={360}
                          className="img-fluid"
                        />
                      </div>
                      <div className="col-md-7 p-4 bg-white">
                        <p className="fs-5">Men Premium Jacket</p>
                        <div>
                          <span className="fw-bold fs-4">₹2000</span>
                          <span className="fs-4 text-decoration-line-through px-2">
                            ₹3999
                          </span>
                        </div>
                        <div className="text-secondary fw-bold">50% off</div>
                        <div className="d-flex align-items-center gap-2">
                          <span className="fs-6">Quantity: </span>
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
                        <div>
                          <button className="bg-secondary text-white w-100 mt-4">
                            Remove From Cart
                          </button>
                          <button className="bg-white text-grey w-100 mt-2">
                            Move to Wishlist
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-5">
                <div className="bg-white p-2">
                  <p className="fw-bold">PRICE DETAILS</p>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <p>Price(1 item)</p>
                    <p>₹2000</p>
                  </div>
                  <div className="d-flex justify-content-between">
                    <p>Discount</p>
                    <p>-₹1000</p>
                  </div>
                  <div className="d-flex justify-content-between">
                    <p>Delivery Charges</p>
                    <p>₹499</p>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <p className="fw-bold">TOTAL AMOUNT</p>
                    <p className="fw-bold">₹2499</p>
                  </div>
                  <hr />
                  <p>You will save ₹1000 on this order</p>
                  <button className="btn btn-primary w-100">PROCEED TO BUY</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
