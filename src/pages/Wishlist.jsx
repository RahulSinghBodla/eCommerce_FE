import Nav from "../components/Nav";
import useFetch from "../components/useFetch";
export default function Wishlist() {
  return (
    <>
      <Nav />
      <div className="bg-body-secondary">
        <p className="fw-bolder fs-5 text-center py-3">My Wishlist</p>

        <div className="container d-flex justify-content-start">
          <div className="d-flex flex-column mx-2 bg-white">
            <div className="position-relative bg-secondary">
              <img
                src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                alt=""
                width={180}
                height={360}
                className="img-fluid py-2"
              />
              <i className="bi bi-heart-fill text-danger position-absolute top-0 end-0 m-2 fs-5"></i>
            </div>
            <p className="pt-2 text-center">Men Premium Jacket</p>
            <p className="fw-bolder text-center">₹2000</p>
            <button className="bg-secondary mt-1 text-white">
              Move To Cart
            </button>
          </div>
          <div className="d-flex flex-column mx-2 bg-white">
            <div className="bg-secondary position-relative">
              <img
                src="https://i.pinimg.com/736x/7e/ee/bd/7eeebdbc92196efabb39737a142ba8ab.jpg"
                alt=""
                width={180}
                height={360}
                className="img-fluid py-2"
              />
              <i className="bi bi-heart-fill text-danger position-absolute top-0 end-0 m-2 fs-5"></i>
            </div>
            <p className="pt-2 text-center">Men Premium Jacket</p>
            <p className="fw-bolder text-center">₹1800</p>
            <button className="bg-secondary mt-1 text-white">
              Move To Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
