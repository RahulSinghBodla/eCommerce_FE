import Nav from "../components/Nav";
import useFetch from "../components/useFetch";
export default function Wishlist() {
  const {data, setData, loading, error} = useFetch("http://localhost:3000/api/wishlist/products")
  console.log(data)
  const {data: cartData, loading: cartLoading, error: cartError} = useFetch("http://localhost:3000/api/cart/products")
  
  async function handleCart(theProd){
    const cartItem={
      productId: theProd._id,
      name: theProd.name,
      price: theProd.price,
      imageUrl: theProd.imageUrl,
      discountPercentage: theProd.discountPercentage,
      quantity
    }
    try{
      const response = await fetch(`http://localhost:3000/api/cart/products/${theProd._id}`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(cartItem)
      })
      if(!response.ok)
        throw new Error("some issue while adding product to cart.")
      }
    catch(err){
      console.log(err)
    }

    try{
      const response = await fetch(`http://localhost:3000/api/wishlist/products/${theProd._id}`,{method: "DELETE"})
      if(!response.ok)
        throw new Error("some issue while deleting product from the wishlist.")
      const newWishlist = data.filter(ele => ele._id !== theProd._id)
      setData(newWishlist)// the same reason that now we don't need to refresh the wishlist page for the product to be removed form the wishlist UI.
    }
    catch(err){
      console.log(err)
    }
  }
  return (
    <>
      <Nav />
      <div className="bg-body-secondary">
        <p className="fw-bolder fs-5 text-center py-3">My Wishlist</p>

        <div className="container d-flex justify-content-start">
          {data?.map(ele => (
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
            <p className="pt-2 text-center">{ele.name}</p>
            <p className="fw-bolder text-center">₹{ele.price}</p>
            <button className="bg-secondary mt-1 text-white" onClick={()=>handleCart(ele)}>
              Move To Cart
            </button>
          </div>
          ))}
        </div>
      </div>
    </>
  );
}
