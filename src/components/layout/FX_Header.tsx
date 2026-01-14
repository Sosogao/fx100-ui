import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import fxLogo from "@/assets/fx-logo-header.svg";
import fx100Wordmark from "@/assets/fx100-wordmark.svg";
import { ChevronDown } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { FXWalletConnectDialog } from "@/components/FXWalletConnectDialog";

const FX_Header = ({ hideNav = false }: { hideNav?: boolean }) => {
  const location = useLocation();
  const isFxPage = location.pathname.startsWith("/fx-");
  const isLandingPage = location.pathname === "/fx-protocol";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileEcosystemOpen, setMobileEcosystemOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [chainDropdownOpen, setChainDropdownOpen] = useState(false);
  const [selectedChain, setSelectedChain] = useState("Ethereum");
  const [walletDialogOpen, setWalletDialogOpen] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="bg-background sticky top-0 z-50">
      <div className={`mx-auto px-4 ${isLandingPage ? 'max-w-6xl' : 'max-w-[95%] px-3'}`}>
        <div className={`flex justify-between items-center py-2 ${isLandingPage ? 'max-w-4xl mx-auto' : ''}`}>
          {isFxPage ? (
            <Link to="/fx-protocol" className="flex items-center gap-2 min-w-0">
              <svg className="w-[34.5px] h-[34.5px] flex-shrink-0" viewBox="0 0 400 400">
                <defs>
                  <linearGradient id="fx-gradient-a" gradientUnits="userSpaceOnUse" x1="35.363636" x2="339.090909" y1="145.090909" y2="145.090909">
                    <stop offset=".00001" stopColor="#1b75ba" />
                    <stop offset=".17" stopColor="#2967b2" />
                    <stop offset=".72" stopColor="#543d99" />
                    <stop offset="1" stopColor="#652d8f" />
                  </linearGradient>
                  <linearGradient id="fx-gradient-b" gradientTransform="matrix(.836072 -.548619 .548619 .836072 -112.750057 172.734729)" gradientUnits="userSpaceOnUse" x1="73.038164" x2="392.394819" y1="275.106532" y2="275.106532">
                    <stop offset=".00001" stopColor="#d81c5c" />
                    <stop offset="1" stopColor="#ed4036" />
                  </linearGradient>
                </defs>
                <path d="m400 200c0 110.45697-89.54306 200-200 200-110.456955 0-200-89.54303-200-200 0-110.45694 89.543045-200 200-200 110.45694 0 200 89.54306 200 200z" fill="#fff" />
                <path d="m338.636353 95.909088c-33.818177-44-77.909089-70-146.909073-70-81.818184 0-156.363644 75.272736-156.363644 155.636368 0 55.909103 31.727276 82.727249 66.727268 82.727249 27.80291.875916 53.518486-14.688766 65.636376-39.727249.44223-.837769.418045-1.845032-.063904-2.660614-.481934-.815552-1.35257-1.322632-2.299729-1.339386h-47.181831c-1.872291-.049301-3.364281-1.581604-3.363632-3.454559v-34.181794c-.000649-1.872955 1.491341-3.405258 3.363632-3.454559h63.63636c2.572739-.008911 4.894501-1.54483 5.909088-3.909088 27.818177-63.636368 77.090912-77.454544 105.363648-79.72728 14.516144-1.166534 29.125458-.000244 43.272735 3.454529.902497.331268 1.914612.004334 2.452851-.792267.538238-.79657.463928-1.857544-.180145-2.57135z" fill="url(#fx-gradient-a)" />
                <path d="m61.741951 305.684631c34.324608 44.177338 78.892693 69.404602 147.594414 69.23526 81.698059-.693328 156.158264-76.455658 155.688324-156.966278-.3909-55.994415-32.13498-82.855377-67.454773-82.468384-27.830658-.643463-53.443878 15.118866-65.410721 40.253586-.422974.856675-.36084 1.873261.1633 2.672043.524154.798783 1.432006 1.260407 2.38626 1.213364l46.97078-.250458c1.891418-.009125 3.43515 1.510895 3.455353 3.402222l.265594 34.28775c.009064.911758-.354339 1.787765-1.006195 2.425339-.651855.637588-1.535675.981537-2.447021.95227l-63.522171.439133c-2.55951.017609-4.870896 1.534302-5.905808 3.875305-27.430618 63.911881-76.745361 78.040024-105.069244 80.61763-14.510758 1.229889-29.124817.122437-43.28447-3.280151-.963802-.35495-2.04541-.005921-2.619934.845428-.574547.851349-.493511 1.984986.196312 2.745941z" fill="url(#fx-gradient-b)" />
              </svg>
              <span className="text-sm text-foreground font-bold whitespace-nowrap">f(x) Protocol</span>
            </Link>
          ) : (
            <Link to="/" className="flex items-center gap-1.5 min-w-0">
              <img src={fxLogo} alt="FX Logo" className="w-[34.5px] h-[34.5px] flex-shrink-0" />
              <img src={fx100Wordmark} alt="FX100" className="h-[20px] flex-shrink-0" />
            </Link>
          )}

          <nav className="hidden lg:flex items-center gap-4">
            {!isLandingPage && (
              <>
                <Menubar className="border-0 bg-transparent p-0 h-auto">
                  <MenubarMenu>
                    <MenubarTrigger className="text-[10px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 whitespace-nowrap font-medium px-0 py-0 h-auto bg-transparent data-[state=open]:bg-transparent">
                      Aladdin Ecosystem
                      <ChevronDown className="w-3 h-3" />
                    </MenubarTrigger>
                    <MenubarContent className="bg-card border-border">
                      <MenubarItem asChild>
                        <Link to="/fx-protocol" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          f(x) Protocol (v2)
                        </Link>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          f(x) Protocol (v1)
                        </a>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <Link to="/" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          FX100
                        </Link>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Clever
                        </a>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <Link to="/concentrator" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Concentrator
                        </Link>
                      </MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                </Menubar>
                <div className="h-4 w-0.5 bg-border"></div>
                <Menubar className="border-0 bg-transparent p-0 h-auto">
                  <MenubarMenu>
                    <MenubarTrigger className="text-[10px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 whitespace-nowrap font-medium px-0 py-0 h-auto bg-transparent data-[state=open]:bg-transparent">
                      More
                      <ChevronDown className="w-3 h-3" />
                    </MenubarTrigger>
                    <MenubarContent className="bg-card border-border">
                      <MenubarItem asChild>
                        <Link to="/fx-stats" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Protocol Stats
                        </Link>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <a href="https://snapshot.box/#/s:fxn.eth" target="_blank" rel="noopener noreferrer" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Governance
                        </a>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <Link to="/fx-bridge" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Bridge
                        </Link>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <Link to="/fx-referrals" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Referrals
                        </Link>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <Link to="/fx-faq" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          FAQ
                        </Link>
                      </MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                </Menubar>
                <div className="h-4 w-0.5 bg-border"></div>
                <a href="https://fxprotocol.gitbook.io/fx-docs/" target="_blank" rel="noopener noreferrer" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap font-medium">Docs</a>
                <div className="h-4 w-0.5 bg-border"></div>
                <Menubar className="border-0 bg-transparent p-0 h-auto">
                  <MenubarMenu>
                    <MenubarTrigger className="text-[10px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 whitespace-nowrap font-medium px-0 py-0 h-auto bg-transparent data-[state=open]:bg-transparent">
                      {selectedChain}
                      <ChevronDown className="w-3 h-3" />
                    </MenubarTrigger>
                    <MenubarContent className="bg-card border-border">
                      <MenubarItem asChild>
                        <button 
                          onClick={() => setSelectedChain("Ethereum")}
                          className="w-full text-left text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
                        >
                          Ethereum
                        </button>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <button 
                          onClick={() => setSelectedChain("Base")}
                          className="w-full text-left text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer"
                        >
                          Base
                        </button>
                      </MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                </Menubar>
                <button 
                  onClick={() => setWalletDialogOpen(true)}
                  className="bg-background text-white border border-[#60a5fa] rounded font-semibold hover:bg-[#60a5fa]/10 transition-colors px-3 py-1.5 text-[10px] whitespace-nowrap"
                >
                  Connect Wallet
                </button>
                <FXWalletConnectDialog open={walletDialogOpen} onOpenChange={setWalletDialogOpen} />
              </>
            )}
            {isLandingPage && (
              <>
                <Menubar className="border-0 bg-transparent p-0 h-auto">
                  <MenubarMenu>
                    <MenubarTrigger className="text-[10px] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 whitespace-nowrap font-medium px-0 py-0 h-auto bg-transparent data-[state=open]:bg-transparent">
                      Aladdin Ecosystem
                      <ChevronDown className="w-3 h-3" />
                    </MenubarTrigger>
                    <MenubarContent className="bg-card border-border">
                      <MenubarItem asChild>
                        <Link to="/fx-protocol" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          f(x) Protocol (v2)
                        </Link>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          f(x) Protocol (v1)
                        </a>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <Link to="/" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          FX100
                        </Link>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Clever
                        </a>
                      </MenubarItem>
                      <MenubarItem asChild>
                        <Link to="/concentrator" className="text-[10px] text-muted-foreground hover:text-foreground font-medium cursor-pointer">
                          Concentrator
                        </Link>
                      </MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                </Menubar>
                <div className="h-4 w-0.5 bg-border"></div>
                <a href="https://fxprotocol.gitbook.io/fx-docs/" target="_blank" rel="noopener noreferrer" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap font-medium">Docs</a>
                <Link to="/fx-trade" className="bg-background text-white border border-[#60a5fa] rounded font-semibold hover:bg-[#60a5fa]/10 transition-colors px-3 py-1.5 text-[10px] whitespace-nowrap">
                  Start Trading
                </Link>
              </>
            )}
          </nav>

          <button 
            className="lg:hidden text-foreground p-1.5 hover:bg-primary rounded transition-colors touch-manipulation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" x2="20" y1="12" y2="12"/>
                <line x1="4" x2="20" y1="6" y2="6"/>
                <line x1="4" x2="20" y1="18" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-[48px] left-0 right-0 bg-background border-b border-border z-50 lg:hidden max-h-[calc(100vh-48px)] overflow-y-auto">
            <div className="p-3 space-y-0.5">
              {!isLandingPage && (
              <>
                  <div>
                    <button 
                      onClick={() => setMobileEcosystemOpen(!mobileEcosystemOpen)}
                      className="w-full flex items-center justify-between text-[10px] text-muted-foreground hover:text-foreground py-2 px-2 rounded transition-colors touch-manipulation font-medium"
                    >
                      Aladdin Ecosystem
                      <svg 
                        className={`w-3 h-3 transition-transform duration-300 ${mobileEcosystemOpen ? 'rotate-180' : ''}`} 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </button>
                    {mobileEcosystemOpen && (
                      <div className="bg-card border border-border rounded mt-1 py-1">
                        <Link to="/fx-protocol" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          f(x) Protocol (v2)
                        </Link>
                        <a href="#" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          f(x) Protocol (v1)
                        </a>
                        <Link to="/" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          FX100
                        </Link>
                        <a href="#" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Clever
                        </a>
                        <Link to="/concentrator" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Concentrator
                        </Link>
                      </div>
                    )}
                  </div>
                  <div>
                    <button 
                      onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
                      className="w-full flex items-center justify-between text-[10px] text-muted-foreground hover:text-foreground py-2 px-2 rounded transition-colors touch-manipulation font-medium"
                    >
                      More
                      <svg 
                        className={`w-3 h-3 transition-transform duration-300 ${mobileMoreOpen ? 'rotate-180' : ''}`} 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </button>
                    {mobileMoreOpen && (
                      <div className="bg-card border border-border rounded mt-1 py-1">
                        <Link to="/fx-stats" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Protocol Stats
                        </Link>
                        <a href="https://snapshot.box/#/s:fxn.eth" target="_blank" rel="noopener noreferrer" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Governance
                        </a>
                        <Link to="/fx-bridge" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Bridge
                        </Link>
                        <Link to="/fx-referrals" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Referrals
                        </Link>
                        <Link to="/fx-faq" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          FAQ
                        </Link>
                      </div>
                    )}
                  </div>
                  <a href="https://fxprotocol.gitbook.io/fx-docs/" target="_blank" rel="noopener noreferrer" className="block text-[10px] text-muted-foreground hover:text-foreground hover:bg-primary py-2 px-2 rounded transition-colors touch-manipulation font-medium">
                    Docs
                  </a>
                  <div>
                    <button 
                      onClick={() => setChainDropdownOpen(!chainDropdownOpen)}
                      className="w-full flex items-center justify-between text-[10px] text-muted-foreground hover:text-foreground py-2 px-2 rounded transition-colors touch-manipulation font-medium"
                    >
                      {selectedChain}
                      <svg 
                        className={`w-3 h-3 transition-transform duration-300 ${chainDropdownOpen ? 'rotate-180' : ''}`} 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </button>
                    {chainDropdownOpen && (
                      <div className="bg-card border border-border rounded mt-1 py-1">
                        <button 
                          onClick={() => {
                            setSelectedChain("Ethereum");
                            setChainDropdownOpen(false);
                          }}
                          className="block w-full text-left text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium"
                        >
                          Ethereum
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedChain("Base");
                            setChainDropdownOpen(false);
                          }}
                          className="block w-full text-left text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium"
                        >
                          Base
                        </button>
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => setWalletDialogOpen(true)}
                    className="w-full bg-primary text-primary-foreground px-3 py-2 rounded text-[10px] mt-1.5 touch-manipulation hover:opacity-90 transition-opacity font-medium"
                  >
                    Connect Wallet
                  </button>
                </>
              )}
              {isLandingPage && (
                <>
                  <div>
                    <button 
                      onClick={() => setMobileEcosystemOpen(!mobileEcosystemOpen)}
                      className="w-full flex items-center justify-between text-[10px] text-muted-foreground hover:text-foreground py-2 px-2 rounded transition-colors touch-manipulation font-medium"
                    >
                      Aladdin Ecosystem
                      <svg 
                        className={`w-3 h-3 transition-transform duration-300 ${mobileEcosystemOpen ? 'rotate-180' : ''}`} 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </button>
                    {mobileEcosystemOpen && (
                      <div className="bg-card border border-border rounded mt-1 py-1">
                        <Link to="/fx-protocol" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          f(x) Protocol (v2)
                        </Link>
                        <a href="#" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          f(x) Protocol (v1)
                        </a>
                        <Link to="/" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          FX100
                        </Link>
                        <a href="#" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Clever
                        </a>
                        <Link to="/concentrator" className="block text-[9px] text-muted-foreground hover:text-foreground hover:bg-primary py-1.5 px-4 transition-colors touch-manipulation font-medium">
                          Concentrator
                        </Link>
                      </div>
                    )}
                  </div>
                  <a href="https://fxprotocol.gitbook.io/fx-docs/" target="_blank" rel="noopener noreferrer" className="block w-full text-left px-3 py-2 text-[10px] text-muted-foreground hover:text-foreground hover:bg-primary transition-colors touch-manipulation font-medium">
                    Docs
                  </a>
                  <Link to="/fx-trade" className="w-full bg-background text-white border border-[#60a5fa] hover:bg-[#60a5fa]/10 px-3 py-2 rounded text-[10px] mt-1.5 touch-manipulation transition-colors font-semibold block text-center">
                    Start Trading
                  </Link>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* Tab Navigation */}
      {!hideNav && (
        <div className="max-w-[95%] mx-auto px-3">
          <div className="overflow-x-auto">
            <div className="grid grid-cols-6 min-w-full bg-secondary rounded my-2 border border-border-prominent">
              <Link 
                to="/fx-trade"
              className={`flex-shrink-0 py-1.5 px-0.5 sm:px-2 text-center text-[8px] sm:text-[10px] transition-all whitespace-nowrap touch-manipulation font-medium tracking-tight ${
                location.pathname === "/fx-trade" 
                  ? "bg-background text-foreground border border-border-prominent" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Trade
            </Link>
            <Link 
              to="/fx-save" 
              className={`flex-shrink-0 py-1.5 px-0.5 sm:px-2 text-center text-[8px] sm:text-[10px] transition-all whitespace-nowrap touch-manipulation font-medium tracking-tight ${
                location.pathname === "/fx-save" 
                  ? "bg-background text-foreground border border-border-prominent" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              fxSAVE
            </Link>
            <Link 
              to="/fx-mint" 
              className={`flex-shrink-0 py-1.5 px-0.5 sm:px-2 text-center text-[8px] sm:text-[10px] transition-all whitespace-nowrap touch-manipulation font-medium tracking-tight ${
                location.pathname === "/fx-mint" 
                  ? "bg-background text-foreground border border-border-prominent" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              fxMINT
            </Link>
            <Link 
              to="/fx-earn"
              className={`flex-shrink-0 py-1.5 px-0.5 sm:px-2 text-center text-[8px] sm:text-[10px] transition-all whitespace-nowrap touch-manipulation font-medium tracking-tight ${
                location.pathname === "/fx-earn" 
                  ? "bg-background text-foreground border border-border-prominent" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Earn
            </Link>
            <Link 
              to="/fx-lock" 
              className={`flex-shrink-0 py-1.5 px-0.5 sm:px-2 text-center text-[8px] sm:text-[10px] transition-all whitespace-nowrap touch-manipulation font-medium tracking-tight ${
                location.pathname === "/fx-lock" 
                  ? "bg-background text-foreground border border-border-prominent" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Lock FXN
            </Link>
            <Link 
              to="/fx-leaderboard" 
              className={`flex-shrink-0 py-1.5 px-0.5 sm:px-2 text-center text-[8px] sm:text-[10px] transition-all whitespace-nowrap touch-manipulation font-medium tracking-tight ${
                location.pathname === "/fx-leaderboard" 
                  ? "bg-background text-foreground border border-border-prominent" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              Leaderboard
            </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default FX_Header;