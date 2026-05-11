import { useState } from "react";
import useFetch from "../components/useFetch";
import Modal from "./Modal";//we won't need it in our code below.
export default function UserProfile() {
  const [showModel, setShowModel] = useState(false);

  return (
    <>
      <div className="d-flex justify-content-start container py-4">
        <div>
          <img
            src="https://cdn.phototourl.com/free/2026-04-08-0d16bf16-8e59-4849-8f70-6bda3cb71ccd.jpg"
            alt=""
            width={150}
            height={150}
          />
        </div>
        <div className="d-flex flex-column px-4">
          <p>Rahul Singh</p>
          <p>rslinkinpark2@gmail.com</p>
          <p>8295493368</p>
          <button>Saved Addresses</button>
          <br />
          <button
            className="btn btn-primary"
            onClick={() => setShowModel(true)}
          >
            Add Address
          </button>
          {showModel && (
            <>
              <div className="modal d-block show" tabindex="-1">
                <div className="modal-dialog">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title">Enter Address</h5>
                      <button
                        type="button"
                        className="btn-close"
                        onClick={() => setShowModel(false)}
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
                        onClick={() => setShowModel(false)}
                        data-bs-dismiss="modal"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setShowModel(false)}
                      >
                        Save changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
          <br />
          <button className="btn btn-secondary">Order History</button>
        </div>
      </div>
    </>
  );
}
