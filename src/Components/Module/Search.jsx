import { useEffect, useState } from "react";
import { searchCoin } from "../../Services/CryptoApi";
import { RotatingLines } from "react-loader-spinner";

function Search({ currency, setCurrency }) {
  const [text, setText] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCoins([]);
    if (!text) {
      setIsLoading(false);
      return;
    };
    const search = async () => {
      try {
        const res = await fetch(searchCoin(text), { signal: controller.signal });
        const json = await res.json();
        console.log(json);
        if (json.coins) {
          setCoins(json.coins);
          setIsLoading(false)
        }else{
          alert(json.status.error_message)
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          alert(error.message);
        }
      }
    };
    setIsLoading(true);
    search();
    return () => {
      controller.abort();
    };
  }, [text]);
  return (
    <div className="mt-10 relative">
      <input type="text" placeholder="Search ..." value={text} onChange={(e) => setText(e.target.value)} className="w-80 h-12 p-2.5 text-lg text-white bg-[#23242e] border-none rounded-sm focus:outline-none" />

      <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-[#23242e] cursor-pointer h-12 border-none rounded-sm ml-5 text-white px-2.5 focus:outline-none">
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="jpy">JPY</option>
      </select>
      {(!!coins.length || isLoading) && (
        <div className="absolute text-center top-14 w-80 h-96 rounded-sm overflow-y-scroll bg-[#18181c] border-2 border-solid border-[#22262e] py-5 px-2">
        {isLoading && <RotatingLines width="50px" height="50px" strokeWidth="2" strokeColor="#3874ff" />}
        <ul>
          {coins.map((coin) => (
            <li key={coin.id} className="w-full list-none flex mb-4 p-2 border-b-2 border-solid rounded-lg border-[#22262e] cursor-pointer hover:bg-[#393942]">
              <img src={coin.thumb} alt={coin.name} className="mr-2.5 w-6 h-6"/>
              <p>{coin.name}</p>
            </li>
          ))}
        </ul>
      </div>
      )}
    </div>
  );
}

export default Search;
