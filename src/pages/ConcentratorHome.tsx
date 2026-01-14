import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import C_Header from "@/components/layout/C_Header";
import Footer from "@/components/layout/Footer";
import partnersImage from "@/assets/partners.png";
import trailOfBitsLogo from "@/assets/trail-of-bits.svg";
import openZeppelinLogo from "@/assets/openzeppelin.png";
import secbitLogo from "@/assets/secbit.png";

const ConcentratorHome = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [typedText, setTypedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [blinkCount, setBlinkCount] = useState(0);
  const fullText = "Maximize Your Yield Farming Returns...";
  const featuresText = "Concentrator Features...";
  const statsText = "Concentrator Stats...";
  const comparisonText = "Concentrator vs other Yield Optimization solutions...";
  const faqText = "FAQ's about Concentrator...";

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
      <C_Header hideNav />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 pt-6 pb-16">
          <div className="mb-4 max-w-4xl mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold mb-3 text-white min-h-[2em]">
              {typedText}
              {showCursor && <span className="inline-block w-0.5 h-6 bg-white ml-1" />}
            </h1>
            <p className="text-[11px] text-muted-foreground mb-4 leading-relaxed text-justify">
              Concentrator is a yield aggregator that automatically compounds your DeFi rewards, maximizing returns with minimal effort. Deposit once and let our smart contracts handle the rest.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link to="/c-vault">
                <button 
                  className="inline-flex items-center justify-center px-5 py-2 text-[11px] bg-background text-white border border-[#60a5fa] rounded font-semibold hover:bg-[#60a5fa]/10 transition-colors"
                >
                  Start Auto-Compounding
                </button>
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
              <h3 className="text-[11px] font-bold mb-1.5">Automated Compounding</h3>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                Set it and forget it. Concentrator automatically harvests and compounds your yield farming rewards, maximizing your returns without any manual intervention.
              </p>
            </div>

            <div className="bg-card border border-border rounded p-4">
              <h3 className="text-[11px] font-bold mb-1.5">Gas Optimization</h3>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                Share gas costs with other users through our efficient batching system. Compound more frequently while spending less on transaction fees.
              </p>
            </div>

            <div className="bg-card border border-border rounded p-4">
              <h3 className="text-[11px] font-bold mb-1.5">Multi-Protocol Support</h3>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                Access the best yields across multiple DeFi protocols. Concentrator integrates with leading platforms to give you diversified earning opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-bold mb-6 max-w-4xl mx-auto text-white">
            {statsText}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">$80M+</div>
              <div className="text-[9px] text-muted-foreground">Total Value Locked</div>
            </div>
            <div className="bg-card border border-border rounded p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">15%+</div>
              <div className="text-[9px] text-muted-foreground">Average APY</div>
            </div>
            <div className="bg-card border border-border rounded p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">10,000+</div>
              <div className="text-[9px] text-muted-foreground">Active Users</div>
            </div>
            <div className="bg-card border border-border rounded p-4 text-center">
              <div className="text-2xl font-bold text-white mb-1">24/7</div>
              <div className="text-[9px] text-muted-foreground">Auto-Compounding</div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-bold mb-6 max-w-4xl mx-auto text-white">
            {comparisonText}
          </h2>
          <div className="max-w-4xl mx-auto bg-card border border-border rounded overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[9px]">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-3 font-semibold text-white">Feature</th>
                    <th className="text-left p-3 font-semibold text-white">Concentrator</th>
                    <th className="text-left p-3 font-semibold text-muted-foreground">Traditional Farming</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="p-3 text-muted-foreground">Auto-Compounding</td>
                    <td className="p-3 text-white">✓ Automatic</td>
                    <td className="p-3 text-muted-foreground">✗ Manual</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 text-muted-foreground">Gas Costs</td>
                    <td className="p-3 text-white">✓ Optimized & Shared</td>
                    <td className="p-3 text-muted-foreground">✗ Individual & High</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-3 text-muted-foreground">Time Required</td>
                    <td className="p-3 text-white">✓ Set & Forget</td>
                    <td className="p-3 text-muted-foreground">✗ Daily Monitoring</td>
                  </tr>
                  <tr>
                    <td className="p-3 text-muted-foreground">Yield Optimization</td>
                    <td className="p-3 text-white">✓ Maximum Returns</td>
                    <td className="p-3 text-muted-foreground">✗ Suboptimal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-xl font-bold mb-6 max-w-4xl mx-auto text-white">
            {faqText}
          </h2>
          <div className="max-w-4xl mx-auto space-y-2">
            {[
              {
                q: "How does Concentrator work?",
                a: "Concentrator automatically harvests rewards from your deposits and reinvests them to compound your returns. Our smart contracts batch transactions to minimize gas costs while maximizing your yield."
              },
              {
                q: "What are the fees?",
                a: "Concentrator charges a performance fee on profits generated. There are no deposit or withdrawal fees. Gas costs are shared among all users through our efficient batching system."
              },
              {
                q: "Is it safe?",
                a: "Security is our top priority. Our smart contracts have been audited by leading firms including Trail of Bits, OpenZeppelin, and Secbit. We use battle-tested protocols and implement best security practices."
              },
              {
                q: "Can I withdraw anytime?",
                a: "Yes, you can withdraw your funds at any time. There are no lock-up periods or withdrawal penalties. Your assets remain in your control."
              },
              {
                q: "Which tokens are supported?",
                a: "Concentrator supports a wide range of tokens across multiple protocols. Check the app for the current list of supported assets and their respective APYs."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-card border border-border rounded overflow-hidden">
                <button
                  className="w-full text-left p-3 flex justify-between items-center hover:bg-primary transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-[11px] font-medium text-white">{faq.q}</span>
                  <ChevronDown 
                    className={`w-4 h-4 text-muted-foreground transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-3 pt-0 text-[9px] text-muted-foreground leading-relaxed border-t border-border">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Partners Section */}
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

      <Footer />
    </div>
  );
};

export default ConcentratorHome;
