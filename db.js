require("dotenv").config();
const mongoose = require("mongoose");

//run this file one time with "node db.js" to put the 8 asset classes in the database
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to mongodb..."))
  .catch((err) => console.error("could not connect to mongodb...", err));

const assetSchema = new mongoose.Schema({
  name: String,
  img_name: String,
  category: String,
  risk: String,
  typical_return: String,
  liquidity: String,
  description: String,
});

//this creates an Asset class in our app
const Asset = mongoose.model("Asset", assetSchema);

const startingAssets = [
  {
    name: "Real Estate",
    img_name: "real-estate.jpg",
    category: "Real Assets",
    risk: "Moderate",
    typical_return: "6-10%",
    liquidity: "Low",
    description: "Physical property such as residential, commercial, and industrial buildings. Returns come from rental income and price appreciation."
  },
  {
    name: "Commodities",
    img_name: "commodities.jpg",
    category: "Raw Assets",
    risk: "High",
    typical_return: "3-8%",
    liquidity: "High",
    description: "Raw materials like oil, gold, and agricultural products. Prices are driven by supply, demand, and the broader economy."
  },
  {
    name: "Private Equity",
    img_name: "private-equity.jpg",
    category: "Private Markets",
    risk: "High",
    typical_return: "12-18%",
    liquidity: "Very Low",
    description: "Investment in private companies. Higher return potential than public markets, but capital is often locked up for 10 years or more."
  },
  {
    name: "Hedge Funds",
    img_name: "hedge-funds.jpg",
    category: "Alternative Strategy",
    risk: "Variable",
    typical_return: "6-12%",
    liquidity: "Low",
    description: "Pooled funds that use strategies like long/short, arbitrage, and global macro to try to earn returns in any market."
  },
  {
    name: "Digital Assets",
    img_name: "digital-assets.jpg",
    category: "Cryptocurrency",
    risk: "Very High",
    typical_return: "Highly Variable",
    liquidity: "High",
    description: "Decentralized digital currencies and tokens. Prices are volatile and speculative, and the rules around them are still changing."
  },
  {
    name: "Private Credit",
    img_name: "private-credit.jpg",
    category: "Direct Lending",
    risk: "Moderate",
    typical_return: "8-12%",
    liquidity: "Very Low",
    description: "Loans made directly to companies by lenders that are not banks. They often pay higher yields than public bonds in exchange for less liquidity."
  },
  {
    name: "Infrastructure",
    img_name: "infrastructure.jpg",
    category: "Real Assets",
    risk: "Low to Moderate",
    typical_return: "5-9%",
    liquidity: "Low",
    description: "Essential assets like toll roads, utilities, pipelines, and airports. Revenue is often set by contracts or regulation and tends to rise with inflation."
  },
  {
    name: "Collectibles & Art",
    img_name: "collectibles-art.jpg",
    category: "Passion Assets",
    risk: "High",
    typical_return: "Highly Variable",
    liquidity: "Very Low",
    description: "Fine art, rare wine, classic cars, and other collectibles. They produce no income, so returns depend on what a buyer will pay later."
  }
];

async function createAssets() {
  for (let i = 0; i < startingAssets.length; i++) {
    const asset = new Asset(startingAssets[i]);
    const result = await asset.save();
    console.log("Saved " + result.name);
  }

  console.log("All asset classes saved. You can stop this with Ctrl + C.");
}

createAssets();
