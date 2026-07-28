import { useEffect, useState } from "react";
import TableCoin from "../Module/TableCoin";
import { getCoinList } from "../../Services/CryptoApi";
import Pagination from "../Module/Pagination";
import Search from "../Module/Search";
import Chart from "../Module/Chart";

function HomePage() {
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [currency , setCurrency] = useState("usd");
  const [chart , setChart] = useState(null)
  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
      const res = await fetch(getCoinList(page , currency));
      const json = await res.json();
      setCoins(json);
      setIsLoading(false);
      } catch (error) {
        console.log(error)
      }
    };
    getData();
  }, [page , currency]);
  return (
    <div>
      <Search currency={currency} setCurrency={setCurrency}/>
      <TableCoin coins={coins} isLoading={isLoading} setChart={setChart} currency={currency}/>
      <Pagination page={page} setPage={setPage} />
      {!!chart && <Chart chart={chart} setChart={setChart}/>}
    </div>
  );
}

export default HomePage;
