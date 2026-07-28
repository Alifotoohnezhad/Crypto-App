import { useState } from "react";
import { convertData } from "../../helpers/convertData";

import ChartComponents from "./ChartComponents";

function Chart({ chart, setChart }) {
  const [type, setType] = useState("prices");
  const closeHandler = () => {
    setChart(null);
  };
  const typeHandler = (event) => {
    if(event.target.tagName === "BUTTON") {
      const type = event.target.innerText.toLowerCase().replace(" " , "_")
      setType(type)
    }
  }
  return (
    <div className="fixed top-0 left-0 w-full h-full backdrop-blur-xs">
      <span
        className="inline-block text-2xl font-bold bg-[#d33636] text-white w-7 h-7 text-center leading-7 mt-7 ml-7 rounded-sm cursor-pointer"
        onClick={closeHandler}
      >
        X
      </span>
      <div className="w-\[800px\] m-auto p-5 mt-12 bg-[#18181ce6] border-2 border-solid border-[#404042] rounded-2xl">
        <div className="flex items-center mb-6 mx-7">
          <img className="mr-5 w-10 h-10" src={chart.coin.image} alt={chart.coin.name} />
          <p className="text-2xl font-bold">{chart.coin.name}</p>
        </div>
        <div className="w-\[760px\] h-\[300px\]">
          <ChartComponents data={convertData(chart, type)} type={type} />
        </div>
        <div className="mt-7" onClick={typeHandler}>
          <button className={`${type === "prices" ? "bg-[#3874ff] text-white" : "bg-[#18181cdb] text-[#3874ff]"}  my-2.5 mx-5 border border-solid border-[#3874ff] text-[16px] py-1 px-2.5 rounded-sm cursor-pointer`}>
            Prices
          </button>
          <button className={`${type === "market_caps" ? "bg-[#3874ff] text-white" : "bg-[#18181cdb] text-[#3874ff]"}  my-2.5 mx-5 border border-solid border-[#3874ff] text-[16px] py-1 px-2.5 rounded-sm cursor-pointer`}>
            Market Caps
          </button>
          <button className={`${type === "total_volumes" ? "bg-[#3874ff] text-white" : "bg-[#18181cdb] text-[#3874ff]"}  my-2.5 mx-5 border border-solid border-[#3874ff] text-[16px] py-1 px-2.5 rounded-sm cursor-pointer`}>
            Total Volumes
          </button>
        </div>
        <div className=" flex justify-between mt-7 mx-5">
          <div className="flex text-lg">
            <p className="mr-1.5 text-[#3874ff] font-bold ">Prices : </p>
            <span>${chart.coin.current_price}</span>
          </div>
          <div className="flex text-lg">
            <p className="mr-1.5 text-[#3874ff] font-bold ">ATH : </p>
            <span>${chart.coin.ath}</span>
          </div>
          <div className="flex text-lg">
            <p className="mr-1.5 text-[#3874ff] font-bold ">Market Cap : </p>
            <span>${chart.coin.market_cap}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chart;





