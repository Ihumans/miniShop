import { useEffect, useState } from "react";
import api from "../configs/api";

export default function useApi(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    api
      .get(url)
      .then((res) => {
        setData(res.data);
        setLoading(false);
        setStatus(res.status);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return {
    data,
    loading,
    status,
  };
}
