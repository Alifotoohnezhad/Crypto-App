import TableRow from "./TableRow";
import { RotatingLines } from "react-loader-spinner";

function TableCoin({ coins, isLoading, setChart, currency }) {  
  return (
    <div className="flex justify-center mt-6 items-center">
      {isLoading ? 
        <RotatingLines strokeColor="#3874ff" strokeWidth={2}/>
      : <table className="w-full border-collapse">
          <thead className="border-b-2 border-white border-solid">
            <tr>
              <th className="text-xl text-left py-2.5 px-2.5">Coin</th>
              <th className="text-xl text-left py-2.5 px-2.5">Name</th>
              <th className="text-xl text-left py-2.5 px-2.5">Price ({currency.toUpperCase()})</th>
              <th className="text-xl text-left py-2.5 px-2.5">24h</th>
              <th className="text-xl text-left py-2.5 px-2.5">Total Volume ({currency.toUpperCase()})</th>
              <th className="text-xl text-left py-2.5 px-2.5"></th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <TableRow 
                coin={coin} 
                key={coin.id} 
                setChart={setChart}
                currency={currency} 
              />
            ))}
          </tbody>
        </table>
      }
    </div>
  );
}

export default TableCoin;
