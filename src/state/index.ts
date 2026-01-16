import { atom } from "jotai";

interface Asset {
  symbol: string;
  name: string;
  leverage: string;
  price: number;
  change: number;
  volume: number;
  isFavorite: boolean;
}

const assets: Asset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    leverage: "100x",
    price: 113755.8,
    change: 1.7,
    volume: 20018042256,
    isFavorite: true,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    leverage: "100x",
    price: 4186.9,
    change: 1.03,
    volume: 5599184627,
    isFavorite: true,
  },
  {
    symbol: "LINK",
    name: "Chainlink",
    leverage: "100x",
    price: 24.85,
    change: 3.42,
    volume: 892451203,
    isFavorite: false,
  },
  {
    symbol: "SOL",
    name: "Solana",
    leverage: "100x",
    price: 245.32,
    change: -2.18,
    volume: 3421567890,
    isFavorite: false,
  },
  {
    symbol: "BNB",
    name: "BNB",
    leverage: "100x",
    price: 672.15,
    change: 0.89,
    volume: 1567892340,
    isFavorite: false,
  },
  {
    symbol: "DOGE",
    name: "Dogecoin",
    leverage: "100x",
    price: 0.38,
    change: 5.67,
    volume: 2345678901,
    isFavorite: false,
  },
  {
    symbol: "XMR",
    name: "Monero",
    leverage: "100x",
    price: 167.43,
    change: -1.24,
    volume: 456789012,
    isFavorite: false,
  },
  {
    symbol: "XRP",
    name: "Ripple",
    leverage: "100x",
    price: 1.42,
    change: 2.91,
    volume: 3987654321,
    isFavorite: false,
  },
  {
    symbol: "ARB",
    name: "Arbitrum",
    leverage: "100x",
    price: 0.89,
    change: 4.15,
    volume: 678901234,
    isFavorite: false,
  },
  {
    symbol: "HYPE",
    name: "Hyperliquid",
    leverage: "100x",
    price: 32.47,
    change: 8.93,
    volume: 1234567890,
    isFavorite: false,
  },
  {
    symbol: "ENA",
    name: "Ethena",
    leverage: "100x",
    price: 1.18,
    change: -3.52,
    volume: 987654321,
    isFavorite: false,
  },
  {
    symbol: "TAO",
    name: "Bittensor",
    leverage: "100x",
    price: 542.38,
    change: 2.14,
    volume: 765432109,
    isFavorite: false,
  },
  {
    symbol: "UNI",
    name: "Uniswap",
    leverage: "100x",
    price: 14.52,
    change: 4.76,
    volume: 2134567890,
    isFavorite: false,
  },
  {
    symbol: "VIRTUAL",
    name: "Virtual Protocol",
    leverage: "100x",
    price: 3.27,
    change: -1.89,
    volume: 543210987,
    isFavorite: false,
  },
  {
    symbol: "AAVE",
    name: "Aave",
    leverage: "100x",
    price: 367.24,
    change: 6.32,
    volume: 1876543210,
    isFavorite: false,
  },
  {
    symbol: "CRV",
    name: "Curve",
    leverage: "100x",
    price: 0.94,
    change: -2.45,
    volume: 432109876,
    isFavorite: false,
  },
  {
    symbol: "AERO",
    name: "Aerodrome",
    leverage: "100x",
    price: 1.83,
    change: 7.68,
    volume: 654321098,
    isFavorite: false,
  },
];

export const assetsAtom = atom(assets);

export const assetSymbolAtom = atom("ETH");

export const assetAtom = atom((get) => {
  const symbol = get(assetSymbolAtom);
  const assets = get(assetsAtom);
  return assets.find((asset) => asset.symbol === symbol);
});

export const assetPriceAtom = atom((get) => {
  const asset = get(assetAtom);
  return asset.price;
});

export const favoriteAssetsAtom = atom(
  assets.filter((asset) => asset.isFavorite)
);

export const handleFavoriteAsset = atom(null, (get, set, update: string) => {
  const assets = get(assetsAtom);
  const asset = assets.find((asset) => asset.symbol === update);
  if (asset) {
    set(
      assetsAtom,
      assets.map((asset) =>
        asset.symbol === update
          ? { ...asset, isFavorite: !asset.isFavorite }
          : asset
      )
    );
  }
});
