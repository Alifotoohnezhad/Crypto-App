import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";
import { marketChart } from "../../Services/CryptoApi";

function TableRow({ coin, setChart, currency }) {  // اضافه کردن currency به props
    const {id, name, image, symbol, current_price, price_change_percentage_24h, total_volume} = coin;
    
    // تابع برای نمایش علامت ارز
    const getCurrencySymbol = () => {
        switch(currency) {
            case 'usd': return '$';
            case 'eur': return '€';
            case 'jpy': return '¥';
            default: return '$';
        }
    };
    
    const showHandler = async () => {
        try {
            const res = await fetch(marketChart(id, currency)); 
            const json = await res.json();
            setChart({...json, coin});
        } catch (error) {
            setChart(error);
        }
    };
    
    return (
        <tr key={id} className="h-20 border-b border-solid border-[#22262E] font-semibold text-lg">
            <td className="px-2.5">
                <div className="flex items-center cursor-pointer" onClick={showHandler}>
                    <img className="w-6 h-6 mr-2.5" src={image} alt="" />
                    <span className="font-semibold text-xl text-[#9fa6bf]">{symbol.toUpperCase()}</span>
                </div>
            </td>
            <td className="px-2.5">{name}</td>
            <td className="px-2.5">
                {getCurrencySymbol()} {current_price.toLocaleString()}  {/* اضافه کردن علامت ارز */}
            </td>
            <td className={`${price_change_percentage_24h > 0 ? "text-[#57bc7c]" : "text-[#d33636]"} px-2.5`}>
                {price_change_percentage_24h.toFixed(2)}%
            </td>
            <td className="px-2.5">
                {getCurrencySymbol()} {total_volume.toLocaleString()}  {/* اضافه کردن علامت ارز */}
            </td>
            <td className="px-2.5">
                <img src={price_change_percentage_24h > 0 ? chartUp : chartDown} alt={name} />
            </td>
        </tr>
    );
}

export default TableRow;
