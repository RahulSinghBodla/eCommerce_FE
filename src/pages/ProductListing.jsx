import { useState } from "react";
import useFetch from "../components/useFetch";
import { Link, useParams, useNavigate } from "react-router-dom";
import Nav from "../components/Nav";
export default function ProductListing() {
  const [eventType, setEventType] = useState("");
  const [ratings, setRatings] = useState("");
  //const [clickedProducts, setClickedProducts] = useState([]);
  const [isClicked2, setIsClicked2] = useState(false)
  const {categoryName} = useParams()
  const navigate = useNavigate()
  const [cat, setCat] = useState(categoryName ? [categoryName]:[]);
  const { data, loading, error } = useFetch("http://localhost:3000/api/products");
  const {data: cartdata, setData: setCartData, loading: cartloading, error: carterror} = useFetch("http://localhost:3000/api/cart/products")
  const cartProductsArray = Array.isArray(cartdata) ? cartdata : [];// pay attention to the isArray mthod. I got it wrong the first time.
  const {data: wishlistData, setData: setWishlistData, loading: wishlistDataLoading, error: WishlistError} = useFetch("http://localhost:3000/api/wishlist/products")
  console.log(wishlistData);
  const wishlistProductsArray = Array.isArray(wishlistData) ? wishlistData : [];
  console.log(wishlistProductsArray);
  if(loading) return <p>Loading...</p>;
  if(error) return <p>Some error while loading products.</p>
  let finalArray = data?.data?.products || [];

  if(cat.length!==0){
    finalArray = finalArray.filter((ele) => cat.includes(ele.productcategory))
  }

  if(ratings){
    finalArray = finalArray.filter((ele) => ele.rating >= Number(ratings))
  }

  const getFinalPrice = (pro) => {
    const finalPrice = pro.price - (pro.discountPercentage * pro.price)/100
    return finalPrice
  }

  if(eventType){
    finalArray = [...finalArray].sort((a, b) => {
      if (eventType === "lowToHigh") return getFinalPrice(a) - getFinalPrice(b);
      else if (eventType === "highToLow") return getFinalPrice(b) - getFinalPrice(a);
      else return 0;
    });
  }

  
  function handlePriceOrder(e) {
    setEventType(e.target.value);
  }

  function handleCategory(e) {
    //e.target.checked = !e.target.checked;
    let value = e.target.value;
    if (e.target.checked) {
      setCat(prevVal => [...prevVal,value]);
    }
    else{
      setCat(prevVal => prevVal.filter(ele => ele!==value))
    }
  }

  function handleRatings(e) {
    setRatings(e.target.value);
  }

  function handleClear(){
    setEventType("")
    setCat(categoryName ? [categoryName] : [])
    setRatings("")
  }
  //const {data: orderData,loading: orderLoading,error: orderError} = useFetch("http://localhost:3000/api/orders");
  async function handleCart(theProd){
      try{
        const cartItem = {
            productId: theProd._id,
            name: theProd.name,
            price: theProd.price,
            discountPercentage: theProd.discountPercentage,
            imageUrl: theProd.imageUrl,
            category: theProd.productcategory,
            //size: theProd.size,
            quantity: 1
           }
        const response = await fetch("http://localhost:3000/api/cart/products",
          {method: "POST",
           headers: {
            "Content-Type": "application/json"
           },
           body:JSON.stringify(cartItem)
          });
          if(!response.ok){
            throw new Error("Failed to add product.")
          }
          //const data2 = await response.json();
          setCartData(prevData => [...prevData, cartItem])
          //setClickedProducts(prevArray => prevArray.includes(theProd._id) ? prevArray.filter(idEle => idEle !==theProd._id) : [...prevArray,theProd._id]);
          //setClickedProducts(prevArray => [...prevArray, theProd._id])
      }
      catch(error){
        console.log(error);
      }
}
  async function handleWishlist(theProd){
    const wishlistItem = {
      productId: theProd._id,
      name: theProd.name,
      price: theProd.price,
      discountPercentage: theProd.discountPercentage,
      imageUrl: theProd.imageUrl
    }
    try{
      const response = await fetch("http://localhost:3000/api/wishlist/products",
        {method: "POST",
         headers: {"Content-type": "application/json"},
         body: JSON.stringify(wishlistItem)
        })
      if(!response.ok){
        throw new Error("some error while adding product to the wishlist")
      }
      setWishlistData(prevData => [...prevData, wishlistItem])
    }
    catch(error){
      console.log(error)
    }
  }
  return (
    <>
      <Nav />
      <div className="row d-flex justify-content-between px-4">
        <div className="col-md-3">
          <div className="d-flex justify-content-between py-3">
            <p className="fw-bold">Filters</p>
            <p className="text-decoration-underline" style={{cursor: "pointer"}} onClick={handleClear}>Clear</p>
          </div>
          <div className="fw-bold">Price</div>
          <div className="form-check">
            <input
              type="radio"
              id="price1"
              value="lowToHigh"
              className="form-check-input"
              name="price"
              onChange={handlePriceOrder}
              checked = {eventType==="lowToHigh"}
            />
            <label htmlFor="price1" className="form-check-label">
              lowToHigh
            </label>
            <br />
            <input
              type="radio"
              id="price2"
              className="form-check-input"
              name="price"
              value="highToLow"
              onChange={handlePriceOrder}
              checked = {eventType==="highToLow"}
            />
            <label htmlFor="price2" className="form-check-label">
              highToLow
            </label>
          </div>
          <br />
          <p className="fw-bold">Category</p>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              value="Men"
              onChange={handleCategory}
              id="menclothing"
              checked = {cat.includes("Men")}
            />
            <label className="form-check-label" htmlFor="menclothing">
              Men Clothing
            </label>
            <br />
            <input
              className="form-check-input"
              type="checkbox"
              value="Women"
              onChange={handleCategory}
              id="womenclothing"
              checked = {cat.includes("Women")}
            />
            <label className="form-check-label" htmlFor="womenclothing">
              Women Clothing
            </label>
            <br />
            <input
              className="form-check-input"
              type="checkbox"
              value="Kids"
              onChange={handleCategory}
              id="kidsclothing"
              checked = {cat.includes("Kids")}
            />
            <label className="form-check-label" htmlFor="kidsclothing">
              Kids Clothing
            </label>
            <br />
            <input
              className="form-check-input"
              type="checkbox"
              value="Electronics"
              onChange={handleCategory}
              id="electronics"
              checked = {cat.includes("Electronics")}
            />
            <label className="form-check-label" htmlFor="electronics">
              Electronics
            </label>
          </div>
          <br />
          <p className="fw-bold">Rating</p>
          <div className="form-check">
            <input
              type="radio"
              className="form-check-input"
              value="4"
              id="4star"
              name="ratings"
              onChange={handleRatings}
              checked={ratings === "4"}
            />
            <label htmlFor="4star" className="form-check-label">
              4 stars & above
            </label>
            <br />
            <input
              type="radio"
              className="form-check-input"
              value="3"
              id="3star"
              name="ratings"
              onChange={handleRatings}
              checked={ratings === "3"}
            />
            <label htmlFor="3star" className="form-check-label">
              3 stars & above
            </label>
            <br />
            <input
              type="radio"
              className="form-check-input"
              value="2"
              onChange={handleRatings}
              id="2star"
              name="ratings"
              checked={ratings === "2"}
            />
            <label htmlFor="2star" className="form-check-label">
              2 stars & above
            </label>
            <br />
            <input
              type="radio"
              className="form-check-input"
              value="1"
              id="1star"
              onChange={handleRatings}
              name="ratings"
              checked={ratings === "1"}
            />
            <label htmlFor="1star" className="form-check-label">
              1 star & above
            </label>
          </div>
          <br />
        </div>
        <div className="col-md-9 bg-secondary-subtle">
          <div className="py-3">
            <span className="fw-bold">Showing All Products</span>
            {"  "}
            <span>( showing {finalArray.length} products )</span>
          </div>

          <div className="row">
            {finalArray?.map(prod => (
              <div className="col-md-6" key={prod._id}>
                <Link to={`/productDetails/${prod._id}`} style={{textDecoration:"none"}}>
              <div className="card">
                <div className="row">
                  <div className="col-md-5">
                    <div className="bg-dark-subtle p-2">
                      <img
                        src={prod.imageUrl}
                        alt=""
                        className="img-fluid"
                        onError={(e) => {e.target.src = "https://placehold.co/300x400";}}
                        width={300}
                        height={400}
                      />
                    </div>
                  </div>
                  <div className="col-md-7 p-4">
                    <p>{prod.name}</p>
                    <span className="fw-bold">₹{prod.price - (prod.price * prod.discountPercentage)/100}</span>
                    {"  "}
                    <span className="text-decoration-line-through">₹{prod.price}</span>
                    <p>{prod.discountPercentage}% off</p>
                    <br />
                    <br />
                    <br />
                    <div>
                      <button className=" bg-dark-subtle w-100 text-center" 
                      onClick={(e)=>{e.preventDefault();e.stopPropagation();
                                if(cartProductsArray.some(ele => ele.productId==prod._id)) navigate("/cart")
                                else handleCart(prod)
                      }}>
                        {cartProductsArray.some(ele => ele.productId==prod._id) ? "Go to Cart" : "Add to Cart"}
                      </button>
                      <br />
                      <button className="bg-white mt-2 w-100 text-center" 
                      onClick={(e)=>{e.stopPropagation();e.preventDefault();
                                if(wishlistProductsArray.some(ele => ele.productId==prod._id)) navigate("/wishlist")
                                else handleWishlist(prod)
                      }}>
                        {wishlistProductsArray.some(ele => ele.productId==prod._id) ? "Go to Wishlist" : "Add to Wishlist"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
            </div>
            ))
            }
          </div>
            
        </div>
      </div>
    </>
  );
}
