import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import { useCart } from "../hooks/useCart";

export default function ProductCard({ id, title, image, price }) {
  const [add, setAdd] = useState(false);
  const { cartData, addToCart, removeFromCart } = useCart();
  const inCart = cartData.some((item) => item.id === id);

  
  useEffect(() => {
    setAdd(cartData.some((item) => item.id === id));
  }, [cartData, id]);


function handleAddOrRemove() {
  if (inCart) {
    removeFromCart(id);
  } else {
    addToCart({ id, title, image, price });
  }
}

  return (
    <div className="w-full max-w-[400px] h-[350px] bg-neutral-200 rounded-sm overflow-hidden shadow-xl p-3 gap-3 flex flex-col items-center justify-between">
      <div className="w-[200px] h-[200px] bg-white rounded-full shadow-2xl p-4 ">
        <img className="w-full h-full " src={image} alt="" />
      </div>
      <h2 className="truncate w-full">{title}</h2>
      <span>{price} $</span>
      <div className="w-full flex justify-center">
        <Stack spacing={2} direction="row">
          {inCart  ? 
          <Button color="error" onClick={handleAddOrRemove} variant="contained">
              Added To Cart
            </Button>
           : 
            
            <Button onClick={handleAddOrRemove} variant="contained">
              Add To Cart
            </Button>
          }
        </Stack>
      </div>
    </div>
  );
}
