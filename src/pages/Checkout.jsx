import Nav from "../components/Nav"
import useFetch from "../components/useFetch";
import { useState } from "react";
import Modal from "./Modal.jsx"//we won't need it in our code.
export default function Checkout(){
  const [showModal, setShowModal] = useState(false)
  const [quantity, setQuantity] = useState(1);
    const increase = () => setQuantity(quantity + 1);
    const decrease = () => {
      if (quantity > 0) setQuantity(quantity - 1);
    };
    return (
        <>
            <Nav/>
            <div className="bg-body-secondary">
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
                <h3>Delivering to Rahul Singh</h3><br /><br />
                //lets add the list of addresses here.
                <button className="btn btn-secondary" onClick={()=>setShowModal(true)}>Add New Address</button><br /><br /><br />
                {showModal && (
            <>
              <div className="modal d-block show" tabindex="-1">
                <div className="modal-dialog">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title">Enter Address</h5>
                      <button
                        type="button"
                        className="btn-close"
                        onClick={() => setShowModal(false)}
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body">
                      <form action="">
                        <label htmlFor="" className="form-label">
                          Address:{" "}
                        </label>
                        <input type="text" className="form-control" />
                        <br />
                        <label htmlFor="" className="form-label">
                          Landmark:{" "}
                        </label>
                        <input type="text" className="form-control" />
                        <br />
                        <label htmlFor="" className="form-label">
                          City:{" "}
                        </label>
                        <input type="text" className="form-control" />
                        <br />
                        <label htmlFor="" className="form-label">
                          State:{" "}
                        </label>
                        <input type="text" className="form-control" />
                        <br />
                        <label htmlFor="" className="form-label">
                          PIN:{" "}
                        </label>
                        <input type="number" className="form-control" />
                      </form>
                    </div>
                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setShowModal(false)}
                        data-bs-dismiss="modal"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setShowModal(false)}
                      >
                        Save changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
                <button className="btn btn-primary">PLACE ORDER</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
    )
}