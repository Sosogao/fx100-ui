import ethIcon from "@/assets/ic_eth.svg";
import btcIcon from "@/assets/ic_btc.svg";
import usdcIcon from "@/assets/ic_usdc.svg";
import usdtIcon from "@/assets/ic_usdt.svg";
import fxusdIcon from "@/assets/ic_fxusd.webp";
import solIcon from "@/assets/ic_sol.svg";
import linkIcon from "@/assets/ic_link.svg";
import bnbIcon from "@/assets/ic_bnb.svg";
import dogeIcon from "@/assets/ic_doge.svg";
import xmrIcon from "@/assets/ic_xmr.svg";
import xrpIcon from "@/assets/ic_xrp.svg";
import arbIcon from "@/assets/ic_arb.svg";
import hypeIcon from "@/assets/ic_hype.svg";
import enaIcon from "@/assets/ic_ena.svg";
import taoIcon from "@/assets/ic_tao.svg";
import uniIcon from "@/assets/ic_uni.svg";
import virtualIcon from "@/assets/ic_virtual.svg";
import aaveIcon from "@/assets/ic_aave.svg";
import crvIcon from "@/assets/ic_crv.svg";
import aeroIcon from "@/assets/ic_aero.svg";

// Helper function to get asset icon
export const getAssetIcon = (asset: string) => {
  const iconMap: Record<string, string> = {
    BTC: btcIcon,
    ETH: ethIcon,
    SOL: solIcon,
    LINK: linkIcon,
    BNB: bnbIcon,
    DOGE: dogeIcon,
    XMR: xmrIcon,
    XRP: xrpIcon,
    ARB: arbIcon,
    HYPE: hypeIcon,
    ENA: enaIcon,
    TAO: taoIcon,
    UNI: uniIcon,
    VIRTUAL: virtualIcon,
    AAVE: aaveIcon,
    CRV: crvIcon,
    AERO: aeroIcon,
    USDC: usdcIcon,
    USDT: usdtIcon,
    fxUSD: fxusdIcon,
  };
  return iconMap[asset] || btcIcon;
};

export const depositAssets = [
  { symbol: "BTC", name: "Bitcoin", icon: btcIcon },
  { symbol: "ETH", name: "Ethereum", icon: ethIcon },
  { symbol: "USDC", name: "USD Coin", icon: usdcIcon },
  { symbol: "USDT", name: "Tether", icon: usdtIcon },
  { symbol: "fxUSD", name: "fxUSD", icon: fxusdIcon },
];
