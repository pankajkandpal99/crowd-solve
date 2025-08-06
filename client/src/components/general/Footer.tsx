const Footer = () => {
  return (
    <footer className="border bg-card py-12 border-t border-border">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <span className="ml-3 text-2xl text-primary font-bold">
              CrowdSolve
            </span>
          </div>

          <div className="flex items-center space-x-6 text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Contact
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
          <p>&copy; 2024 CrowdSolve. Made with ❤️ for the community.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
