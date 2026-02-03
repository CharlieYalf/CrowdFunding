import { useState, useEffect } from "react";
import getFundraisers from "../api/get-fundraisers";

export default function useFundraisers() {
  const [fundraisers, setFundraisers] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState();

  useEffect(() => {
    getFundraisers()
      .then((fundraisers) => {
        setFundraisers(fundraisers);
        setIsLoading(false);
      })
      .catch((error) => {
        setError(error);
        setIsLoading(false);
      });
  }, []);
  console.log(`fundraisers in use fundraisers: ${fundraisers}`)
  return { fundraisers, isLoading, error };
}

// export default useFundraisers()
