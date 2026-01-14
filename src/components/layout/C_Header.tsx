import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import concentratorLogo from "@/assets/concentrator-logo.svg";
import { ChevronDown } from "lucide-react";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

const C_Header = ({ hideNav = false }: { hideNav?: boolean }) => {
  const location = useLocation();
  const isLandingPage = location.pathname === "/concentrator";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAladdinOpen, setMobileAladdinOpen] = useState(false);
  const [chainDropdownOpen, setChainDropdownOpen] = useState(false);
  const [selectedChain, setSelectedChain] = useState("Ethereum");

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
          <Link to="/concentrator" className="flex items-center min-w-0">
            <img src={concentratorLogo} alt="Concentrator Logo" className="w-[34.5px] h-[34.5px] flex-shrink-0" />
            <span className="text-lg font-bold text-white -ml-3">oncentrator</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-4">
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
                <a href="https://docs.aladdin.club/concentrator" target="_blank" rel="noopener noreferrer" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap font-medium">Docs</a>
                <Link to="/c-vault">
                  <button className="bg-background text-white border border-[#60a5fa] rounded font-semibold hover:bg-[#60a5fa]/10 transition-colors px-3 py-1.5 text-[10px] whitespace-nowrap">
                    Start Auto-Compounding
                  </button>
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
              {isLandingPage && (
              <>
                  <div>
                    <button 
                      onClick={() => setMobileAladdinOpen(!mobileAladdinOpen)}
                      className="w-full flex items-center justify-between text-[10px] text-muted-foreground hover:text-foreground py-2 px-2 rounded transition-colors touch-manipulation font-medium"
                    >
                      Aladdin Ecosystem
                      <svg 
                        className={`w-3 h-3 transition-transform duration-300 ${mobileAladdinOpen ? 'rotate-180' : ''}`} 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6"/>
                      </svg>
                    </button>
                    {mobileAladdinOpen && (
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
                  <a href="https://docs.aladdin.club/concentrator" target="_blank" rel="noopener noreferrer" className="block w-full text-left px-3 py-2 text-[10px] text-muted-foreground hover:text-foreground hover:bg-primary transition-colors touch-manipulation font-medium">
                    Docs
                  </a>
                  <Link to="/c-vault" className="block w-full">
                    <button className="w-full bg-primary text-primary-foreground px-3 py-2 rounded text-[10px] mt-1.5 touch-manipulation hover:opacity-90 transition-opacity font-medium">
                      Start Auto-Compounding
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
};

export default C_Header;
