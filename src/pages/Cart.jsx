import Nav from "../components/Nav";
import useFetch from "../components/useFetch.jsx";
import { useState } from "react";
export default function Cart() {

  const {data, setData, loading, error} = useFetch("http://localhost:3000/api/cart/products");
  console.log(data);
  const decrease = async(theProduct) => {
    //if(theProduct.quantity > 0)
      //setData(prevData => [...prevData, theProduct.quantity=theProduct.quantity-1])
     const updatedData = data.map((item) =>
    item._id === theProduct._id && item.quantity>1
      ? { ...item, quantity: item.quantity - 1 }
      : item
  );

  setData(updatedData);
  try{
    const response = await fetch(`http://localhost:3000/api/cart/products/${theProduct._id}`,
    {method: "POST",
     headers: {"Content-Type": "application/json"},
     body: JSON.stringify({quantity: theProduct.quantity - 1})// pay attention to the body inside JSON.stringify. Earlier i was doing: JSON.stringify(theProduct.quantity) and in my db i was doing: const updatedProd = await CartModel.findByIdAndUpdate(theId, {"quantity": newValue}, {new: true}) - But always try to stringify the key value pair.
    })
    if(!response.ok)
      throw new Error("Failed to update the product.")
  }
  catch(err){
    console.log(err)
  }

  }
  const increase = async(theProduct) => {
      //setData(prevData => [...prevData, theProduct.quantity++])
       const updatedData = data.map((item) =>//whenever you want to make changes to the original array, use map method.
    item._id === theProduct._id
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );

  setData(updatedData);
  try{
    const response = await fetch(`http://localhost:3000/api/cart/products/${theProduct._id}`,
    {method: "POST",
     headers: {"Content-Type": "application/json"},
     body: JSON.stringify({quantity: theProduct.quantity + 1})
    })
    if(!response.ok)
      throw new Error("Failed to update the product.")
  }
  catch(err){
    console.log(err)
  }
    
  }

  const handleDelete = async(prodId) => {
    
    try{
      const response = await fetch(`http://localhost:3000/api/cart/products/${prodId}`, {method: "DELETE"})
      if(!response.ok)
        throw new Error("Failed to delete the product.")
      const updatedData = data.filter(ele => ele._id !== prodId)// we just wanted to filter out an array element. Earlier i did it before the api call(above try block) BUT it needs to be done only after successfull api call.
      setData(updatedData)//lines 62,63 because cart page ko refresh kare bina , the deleted product was still visible on the UI. Therefore, I have to set the state with the removal of that particular deleted product from the state. And hence the page will rerender again on its own because of the change in its state.
    }
    catch(err){
      console.log(err)
    }
  }

  const handleWishlist = async(theProd) => {
    const wishlistItem = {
      productId: theProd._id,
      name: theProd.name,
      price: theProd.price,
      imageUrl: theProd.imageUrl,
      discountPercentage: theProd.discountPercentage
    }
    try{
      const response = await fetch(`http://localhost:3000/api/wishlist/products`, 
        {method: "POST",
         headers: {"Content-Type": "application/json"},
         body: JSON.stringify(wishlistItem)
        }
      )
      if(!response.ok)
        throw new Error("Failed to handle the wishlist.")
    }
    catch(err){
      console.log(err)
    }
    handleDelete(theProd._id)
  }

  function calcTotalPrice(){
    const totalsum = data.reduce((acc,curr) => acc+=curr.price*curr.quantity, 0) // i forgot .price with curr.I was doing acc+=curr. Also, curr.quantity bhi i forgot.
    return totalsum
  }
  function calcTotalDiscount(){
    const totalDiscount = data.reduce((acc,curr) => {const discount = curr.price * curr.discountPercentage *curr.quantity / 100; return acc+=discount}, 0)
    return totalDiscount
  }
  if(loading) return <p>Cart page is loading.</p>
  if(error) return <p>Error while loading cart.</p>
  return (
    <>
      <Nav />
      <div className="bg-body-secondary">
        <p className="py-3 fs-5 fw-bolder text-center">MY CART({data?.length})</p>
        <div className="d-flex justify-content-center">
          <div>
            <div className="row">
              <div className="col-md-7">
                {data?.map(ele => (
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
                        <p className="fs-5">{ele.name}</p>
                        <div>
                          <span className="fw-bold fs-4">₹{ele.price - (ele.price * ele.discountPercentage) /100}</span>
                          <span className="fs-4 text-decoration-line-through px-2">
                            ₹{ele.price}
                          </span>
                        </div>
                        <div className="text-secondary fw-bold">{ele.discountPercentage}% off</div>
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
                            className="feather feather-minus-circle"
                            style={{ cursor: "pointer" }}
                            onClick={()=>decrease(ele)}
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
                            {ele.quantity}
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
                            className="feather feather-plus-circle"
                            style={{ cursor: "pointer" }}
                            onClick={()=>increase(ele)}
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="16"></line>
                            <line x1="8" y1="12" x2="16" y2="12"></line>
                          </svg>
                        </div>
                        <div>
                          <button className="bg-secondary text-white w-100 mt-4" onClick={()=>handleDelete(ele._id)}>
                            Remove From Cart
                          </button>
                          <button className="bg-white text-grey w-100 mt-2" onClick={()=>handleWishlist(ele)}>
                            Move to Wishlist
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
          ))} </div>
                
              <div className="col-md-5">
                <div className="bg-white p-2">
                  <p className="fw-bold">PRICE DETAILS</p>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <p>Price({data.length} items)</p>
                    <p>₹{calcTotalPrice()}</p>
                  </div>
                  <div className="d-flex justify-content-between">
                    <p>Discount</p>
                    <p>-₹{calcTotalDiscount()}</p>
                  </div>
                  <div className="d-flex justify-content-between">
                    <p>Delivery Charges</p>
                    <p>₹499</p>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <p className="fw-bold">TOTAL AMOUNT</p>
                    <p className="fw-bold">₹{calcTotalPrice() - calcTotalDiscount() + 499}</p>
                  </div>
                  <hr />
                  <p>You will save ₹{calcTotalDiscount()} on this order</p>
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
