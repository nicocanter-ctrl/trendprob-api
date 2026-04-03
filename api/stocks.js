export default async function handler(req, res) {
  try {
    const stocks = ["SEZL","KTOS","EONR","RLAY","LHX","MU","JOBY","ACHR"];

    const results = await Promise.all(
      stocks.map(async (ticker) => {
        try {
          const r = await fetch(
            `https://financialmodelingprep.com/api/v3/quote-short/${ticker}?apikey=demo`
          );
          const data = await r.json();

          if (!data || !data[0]) {
            return { symbol: ticker, error: true };
          }

          return {
            symbol: ticker,
            price: data[0].price
          };
        } catch {
          return { symbol: ticker, error: true };
        }
      })
    );

    res.status(200).json(results);
  } catch (e) {
    res.status(500).json({ error: "server failed" });
  }
}
