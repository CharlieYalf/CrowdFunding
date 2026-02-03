import FundraiserCard from "../components/FundraiserCard.jsx";
import useFundraisers from "../hooks/use-fundraisers.js";

function HomePage() {
  const { fundraisers } = useFundraisers();
  console.log(fundraisers)
  return (
    <div>
      {fundraisers.map((fundraiserData, key) => {
        return <FundraiserCard key={key} data={fundraiserData} />;
      })}
    </div>
  );
}

export default HomePage;
