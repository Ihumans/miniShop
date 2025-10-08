import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axios from "axios";
import api from "../configs/api";
import useApi from "../hooks/useApi";

export default function Products() {
  const { data, loading, status } = useApi("products");
  //   const [products, setProducts] = useState([]);
  //   const [loading, setLoading] = useState(true);
  //   const [error, setError] = useState(false);

  //   useEffect(() => {
  //     api
  //       .get("products")
  //       .then((res) => {
  //         console.log(res);
  //         setLoading(false);
  //         setProducts(res.data);
  //       })
  //       .catch((error) => {
  //         setLoading(false);
  //         setError(error);
  //       });
  //   }, []);

  return (
    <div className="w-full grid grid-cols-4 gap-4 mt-3 p-3.5">
      {loading &&
        [...Array(20)].map(() => {
          return (
            <div className="w-full max-w-[400px] border rounded-sm overflow-hidden shadow-md space-y-2">
              <div className="w-full aspect-square bg-gray-400 animate-pulse"></div>
              <div className="w-40 h-8 mx-2 bg-gray-400 animate-pulse"></div>
              <div className="w-10 h-8 mx-2 bg-gray-400 animate-pulse"></div>
            </div>
          );
        })}
      {/* {error && <div>خطایی رخ داده است</div>} */}
      {data?.map(({ id, title, image, price }) => (
        <ProductCard key={id} id={id} title={title} image={image} price={price} />
      ))}
    </div>
  );
}
