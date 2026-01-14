import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import FX_Header from "@/components/layout/FX_Header";
import Footer from "@/components/layout/Footer";
import partnersImage from "@/assets/partners.png";
import trailOfBitsLogo from "@/assets/trail-of-bits.svg";
import openZeppelinLogo from "@/assets/openzeppelin.png";
import secbitLogo from "@/assets/secbit.png";

const FX_Home = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [typedText, setTypedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [blinkCount, setBlinkCount] = useState(0);
  const fullText = "Trade Smart, Earn More, Sleep Well...";
  const featuresText = "f(x) Protocol Features...";
  const statsText = "f(x) Protocol Stats...";
  const comparisonText = "f(x) Protocol vs other Perpetual solutions...";
  const faqText = "FAQ's about f(x) Protocol...";

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        // Start cursor blinking
        const blinkInterval = setInterval(() => {
          setBlinkCount(prev => {
            if (prev >= 6) { // 3 blinks (on/off = 2 counts per blink)
              clearInterval(blinkInterval);
              setShowCursor(false);
              return prev;
            }
            setShowCursor(prev => !prev);
            return prev + 1;
          });
        }, 500);
      }
    }, 80);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <FX_Header hideNav />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 pt-6 pb-16">
          <div className="mb-4 max-w-4xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold mb-3 text-white min-h-[2em]">
              {typedText}
              {showCursor && <span className="inline-block w-0.5 h-6 bg-white ml-1" />}
            </h1>
            <p className="text-[11px] text-muted-foreground mb-4 leading-relaxed text-justify">
              f(x) Protocol is a decentralized on-chain trading platform that enables stress-free leverage on ETH and WBTC while delivering the highest organic & sustainable yield on stablecoins. By utilizing an innovative mechanism, we offer up to 7X long or short exposure with minimum liquidation risk & funding costs. To fuel the leverage positions, the protocol mints fxUSD, a scalable & decentralized stablecoin with a strong peg to the dollar and backed by wstETH and WBTC.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link 
                to="/fx-trade"
                className="inline-flex items-center justify-center px-5 py-2 text-[11px] bg-background text-white border border-[#60a5fa] rounded font-semibold hover:bg-[#60a5fa]/10 transition-colors"
              >
                Trade with 7x Leverage
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features-section" className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-bold mb-6 max-w-4xl mx-auto text-white">
            {featuresText}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded p-4">
              <h3 className="text-[11px] font-bold mb-1.5">Fixed Leverage (Long & Short)</h3>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                With f(x) Protocol, users can now open leveraged positions on both ETH and WBTC offering up to 7x long or short exposure with zero liquidation risk and funding costs.
              </p>
            </div>

            <div className="bg-card border border-border rounded p-4">
              <h3 className="text-[11px] font-bold mb-1.5">Liquidation Insurance</h3>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                Our set it and forget it approach to leverage inspired us to develop "Liquidation Brake", a new mechanism that rebalances your leverage position when you get close to a potential liquidation price.
              </p>
            </div>

            <div className="bg-card border border-border rounded p-4">
              <h3 className="text-[11px] font-bold mb-1.5">15 Minutes Free Liquidation Protection</h3>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                Your first 15 minutes of liquidation protection is free with every trade. Gain peace of mind from the moment you enter a position. Need more time? Simply extend your liquidation insurance for continued protection, ensuring your trades are safeguarded on your terms.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section id="stats-section" className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-bold mb-6 max-w-4xl mx-auto text-white">
            {statsText}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1.5">
                fxSAVE Auto-Compounding Vault
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">9.9%</div>
              <div className="text-[9px] text-muted-foreground">Deposit Now</div>
            </div>
            
            <div className="bg-card border border-border rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1.5">
                f(x) 2.0 Stability Pool APY
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">9.81%</div>
              <div className="text-[9px] text-muted-foreground">Deposit Now</div>
            </div>
            
            <div className="bg-card border border-border rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1.5">
                fxUSD/USDC LP APY
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">7.88%</div>
              <div className="text-[9px] text-muted-foreground">Deposit Now</div>
            </div>

            <div className="bg-card border border-border rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1.5">
                FXN/ETH APY
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">11.31%</div>
              <div className="text-[9px] text-muted-foreground">Deposit now</div>
            </div>
            
            <div className="bg-card border border-border rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1.5">
                # of stETH in f(x) Protocol
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">27,487.03</div>
              <div className="text-[9px] text-muted-foreground">Trade Now</div>
            </div>
            
            <div className="bg-card border border-border rounded p-3">
              <div className="text-[10px] text-muted-foreground mb-1.5">
                # of WBTC in f(x) Protocol
              </div>
              <div className="text-xl font-bold text-foreground mb-0.5">752.31</div>
              <div className="text-[9px] text-muted-foreground">Trade Now</div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section id="comparison-section" className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-bold mb-6 max-w-4xl mx-auto text-white">
            {comparisonText}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <div>
              <h3 className="text-base font-bold mb-3">Other Perpetual Solutions</h3>
              <div className="space-y-3">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="text-[10px] text-muted-foreground mb-1.5">
                    Amount Liquidated Last Month
                  </div>
                  <div className="text-xl font-bold">$4,860,000,000</div>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="text-[10px] text-muted-foreground mb-1.5">
                    Average Funding Cost on PERPs
                  </div>
                  <div className="text-xl font-bold">6.02%</div>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="text-[10px] text-muted-foreground mb-1.5">
                    Treasury bonds/RWA yield
                  </div>
                  <div className="text-xl font-bold">5%</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold mb-3">f(x) Protocol</h3>
              <div className="space-y-3">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="text-[10px] text-muted-foreground mb-1.5">
                    Amount Liquidated Last Month
                  </div>
                  <div className="text-xl font-bold">$0</div>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="text-[10px] text-muted-foreground mb-1.5">
                    Average Funding Cost on f(x) Protocol
                  </div>
                  <div className="text-xl font-bold">0%</div>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="text-[10px] text-muted-foreground mb-1.5">
                    Stability Pool yield
                  </div>
                  <div className="text-xl font-bold">9.81%</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq-section" className="max-w-6xl mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold mb-4 text-white">
              {faqText}
            </h2>
          
            <div className="space-y-2">
            {[
              { q: "Is fxUSD an algorithmic stablecoin?", a: "Absolutely not. All stablecoins issued by f(x) Protocol, including its flagship fxUSD, are fully collateralized with top-tier DeFi assets. Specifically, fxUSD is backed solely by Lido's stETH. The f(x) invariant ensures unparalleled capital efficiency by maintaining the stablecoin's 100% collateralization, while the xPOSITION/sPOSITION (v2.1) and leveraged tokens (v1) manage the protocol's over-collateralization." },
              { 
                q: "How do f(x) Protocol stablecoins maintain stability?", 
                a: "Stablecoins can be minted and redeemed at the oracle price, ensuring seamless functionality. For fxUSD, several mechanisms guarantee a perfect peg:\n\n• f(x) Protocol establishes and maintains a deep fxUSD/USDC liquidity pool.\n\n• The fxUSD stability pool offers high and sustainable yields derived from stETH staking, xPOSITION/sPOSITION opening fees, and FXN emissions. This stability pool, which accepts both USDC and fxUSD, also acts as a peg keeper by purchasing fxUSD when it trades below peg and selling it back to USDC when it trades above.\n\n• xPOSITION cannot be opened if fxUSD is trading below peg.\n\n• If fxUSD trades below peg for too long, xPOSITIONS can be charged a temporary funding cost that is delivered to the stability pool. It instantly creates an attractive APR for new USDC to come in and repeg fxUSD.\n\n• If fxUSD ever trades below peg, it can be redeemed at the oracle price for stETH or WBTC, safeguarding it against any significant de-peg events." 
              },
              { 
                q: "How does f(x) Protocol minimize liquidations?", 
                a: "f(x) Protocol uses its rebalancing mechanism to minimize any risk of liquidation. This means scenarios where a sudden market drop that would normally liquidate your entire long position just before a rally are unlikely to occur. However, this doesn't eliminate the risk of losing money as leverage amplifies both potential gains and losses.\n\nxTokens (v1): In highly extreme scenarios, leveraged xTokens could potentially lose all of their value. However, the protocol's primary goal is to prevent this. Multiple stability mechanisms are in place to ensure this doesn't happen.\n\nxPOSITION/sPOSITION (v2.1): If your position reaches a price level that would normally trigger liquidation on a regular perpetual exchange, it will instead be rebalanced to a different leverage level. While this operation incurs a small fee, it keeps you as much as possible exposed to the market, giving you a chance to recover. In extreme cases where the rebalancing operation fails, liquidation may occur to protect fxUSD's backing and peg. But there is a very small risk of this occurring.\n\nxPOSITION/sPOSITION (v2.1): rebalancing and liquidation thresholds are carefully calibrated to prevent such scenarios. In an unlikely worst-case scenario where both rebalancing and liquidation mechanisms fail, the protocol may incur bad debt. To safeguard users from this, f(x) Protocol allocates a portion of its revenue to a reserve fund specifically for such extreme cases. If the reserve fund is insufficient, the bad debt would be distributed among all xPOSITIONs/sPOSITIONs." 
              },
              { 
                q: "What could go wrong?", 
                a: "xTokens (v1): In the worst-case scenario, all xTokens could potentially lose their value. Before this happens however, the stability mechanism is designed to trigger and rebalance them. However, if the mechanism becomes exhausted, xTokens could drop to zero. In such extreme cases, the protocol's total collateralization ratio remains at 100% and the stablecoins are always backed and pegged to the dollar. If the market continues to decline, the stablecoin may temporarily de-peg, with a strong likelihood of recovery if the underlying market (e.g., ETH) rebounds. For more details about the stability mechanism, please refer to our documentation.\n\nxPOSITION (v2.1): rebalancing and liquidation thresholds are carefully calibrated to prevent such scenarios. In an unlikely worst-case scenario where both rebalancing and liquidation mechanisms fail, the protocol may incur bad debt. To safeguard users from this, f(x) Protocol allocates a portion of its revenue to a reserve fund specifically for such extreme cases. If the reserve fund is insufficient, the bad debt would be distributed among all xPOSITIONs." 
              },
              { 
                q: "What is the difference between f(x) Protocol vs other perpetual solutions?", 
                a: "From a user perspective, v1 offers variable leverage tokens, providing up to 4.3x leverage on ETH and 5.6x on wBTC. Most leveraged tokens incur no funding costs. With its unique value proposition—leverage without liquidation or funding costs—and a scalable decentralized stablecoin, v1 serves as a robust solution. However, the unpredictability of variable leverage may not suit everyone's needs. This is where v2.1 steps in, introducing a groundbreaking feature: fixed Leverage Long exposure of up to 7x (xPOSITION) & 7x Leverage Short exposure (sPOSITION), fully on-chain, with zero liquidation risk and funding costs.\n\nv2.1 also offers an exclusive feature through its stability pool, which delivers exceptionally high and sustainable yields derived from PERP trading commissions. These yields are achieved without exposing stakers to market volatility. The pool is USD delta-neutral and avoids counterparty risk, unlike other perpetual exchange protocols.\n\nv1 still remains an excellent option, offering a unique use case by splitting any yield-bearing asset into two tokens: a stablecoin and a leveraged xToken. The stablecoins can harness enhanced yield without market exposure, while xTokens enjoy enhanced market exposure without yield." 
              }
            ].map((faq, index) => (
              <div key={index} className="bg-card border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-accent/50 transition-colors"
                >
                  <span className="text-left text-xs font-medium">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === index && (
                  <div className="px-4 py-3 border-t border-border text-[10px] text-muted-foreground whitespace-pre-line">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
            </div>
          </div>
        </section>

        {/* Family & Friends */}
        <section className="max-w-6xl mx-auto px-4 py-16 text-center">
          <h2 className="text-base font-bold mb-2">Family & Friends</h2>
          <p className="text-[10px] text-muted-foreground mb-6">Backed and supported by most of DeFi&apos;s finest.</p>
          
          <div className="flex justify-center">
            <img 
              src={partnersImage} 
              alt="Partner logos including Curve, Convex, LIDO, AAVE, Pendle, Morpho, FLUID, STAKE DAO, Ether.fi, Spectra, Paladin, and Frax" 
              className="max-w-2xl w-full"
            />
          </div>
        </section>

        {/* Audited & Verified */}
        <section className="max-w-6xl mx-auto px-4 py-6 text-center mb-8">
          <h2 className="text-base font-bold mb-2">Audited & Verified</h2>
          <p className="text-[10px] text-muted-foreground mb-6">16 audits conducted - 100% of deployed code is audited.</p>
          
          <div className="flex flex-wrap justify-center items-center gap-8">
            <img src={trailOfBitsLogo} alt="Trail of Bits" className="h-8" />
            <img src={openZeppelinLogo} alt="OpenZeppelin" className="h-8" />
            <img src={secbitLogo} alt="Secbit" className="h-8" />
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default FX_Home;
