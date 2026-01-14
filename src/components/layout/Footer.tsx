const Footer = () => {
  return (
    <footer className="bg-card border-t border-border-prominent mt-auto">
      <div className="max-w-[95%] mx-auto px-3 py-2">
        <div className="flex flex-col md:flex-row justify-center items-center gap-1.5">
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors font-medium">
              Privacy Policy
            </a>
            <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors font-medium">
              Terms of Service
            </a>
            <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors font-medium">
              Support
            </a>
            <a href="#" className="text-[10px] text-muted-foreground hover:text-foreground transition-colors font-medium">
              Documentation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;