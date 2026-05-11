import { Link } from "react-router-dom";
import useFetch from "../components/useFetch.jsx";
import Nav from "../components/Nav";
//import "bootstrap-icons/font/bootstrap-icons.css";
export default function Home() {
  const { data, loading, error } = useFetch("http://localhost:3000/api/categories");
  console.log(data);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error while loading data.</p>;

  return (
    <>
      <Nav />
      <div className="bg-body-secondary">
        <div className="container py-5 d-flex justify-content-between">
          
          {data?.data?.categories?.map((category) => (
            <Link key={category._id} to={`/productlisting/${category.name}`}>
              <div className="position-relative" style={{ height: "270px", width: "200px" }}>
                <img
                  src={category.imageUrl}
                  alt=""
                  className="w-100 h-100 object-fit-cover"
                />
                <div className="bg-white text-center position-absolute start-50 translate-middle top-50 w-100">
                  {category.name}
                </div>
              </div>
            </Link>
          ))}

        </div>
      
      <div className="container"> 
        <img src="https://www.design-hero.com/wp-content/uploads/project-g69-clothing-featured-2.jpg" 
        alt="" width={1300} 
        className="img-fluid" /> 
      </div> 
      <div className="d-flex justify-content-between container mt-5"> 
        <div className=""> 
          <div className="card " style={{ width: "620px" }}> 
            <div className="row"> 
              <div className="col-md-4 bg-white"> 
                <div style={{ width: "100px", height: "120px" }}>
                </div> 
              </div> 
              <div className="col-md-8 bg-dark-subtle">
                 <div className="card-body"> 
                  <div className="card-title"> 
                    <h5>Summer Collection</h5> 
                  </div> 
                  <div className="card-text"> Check out our next summer collection to stay cool this summer. </div> 
                  </div> 
              </div> 
            </div> 
          </div> 
        </div> 
        <div className=""> 
          <div className="card bg-dark-subtle" style={{ width: "620px" }}> 
            <div className="row"> 
              <div className="col-md-4 bg-white"> 
                <div style={{ width: "100px", height: "120px" }}></div> 
                  </div> 
                    <div className="col-md-8"> 
                      <div className="card-body"> 
                        <div className="card-title"> <h5>Summer Collection</h5> </div> 
                          <div className="card-text"> Check out our bext summer collection to stay cool this summer. </div> 
                      </div> 
                    </div> 
                  </div> 
              </div>
          </div>
        </div>
      </div>
    </>
  );
}