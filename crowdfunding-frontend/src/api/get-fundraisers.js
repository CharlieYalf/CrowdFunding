async function getFundraisers() {
  const url = `${import.meta.env.VITE_API_URL}/fundraisers/`;
  console.log(`our URL: ${url}`);
  const response = await fetch(url, { method: "GET" });

  if (!response.ok) {
    const fallbackError = "Error fetching fundraisers";
    const data = await response.json().catch(() => {
      throw new Error(fallbackError);
    });
    const errorMessage = data?.detail ?? fallbackError;
    throw new Error(errorMessage);
  }
  console.log(response.json);
  return await response.json();
}

export default getFundraisers;
