import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ChevronDown } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMembershipOpen, setIsMembershipOpen] = useState(false);
  const [isHallOfFameOpen, setIsHallOfFameOpen] = useState(false);

  return (
    <nav className="w-full px-4 md:px-6 py-4 flex justify-between items-center bg-primary shadow-lg z-[9999]">
      <div className="flex items-center space-x-4 md:space-x-8">
        <Link to="/" className="flex items-center flex-shrink-0">
          <Image 
            src="https://static.wixstatic.com/media/eafe55_c874b02a5aa242219db0106b6bff4e8b~mv2.png"
            alt="JCI Ikeja Logo"
            width={200}
            className="h-16 md:h-20 w-auto"
          />
        </Link>
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
            About
          </Link>
          <Link to="/board" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
            Board
          </Link>
          <Link to="/gallery" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
            Gallery
          </Link>
          <Link to="/events" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
            Events
          </Link>
          
          {/* Hall of Fame Dropdown */}
          <div className="relative group">
            <button className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors flex items-center gap-1">
              Hall of Fame
              <ChevronDown className="h-4 w-4" />
            </button>
            <div className="absolute left-0 mt-0 w-48 bg-primary-foreground text-primary rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-[9999]">
              <Link to="/past-presidents" className="block px-4 py-2 hover:bg-primary-foreground/90 font-paragraph text-sm transition-colors">
                Past Presidents
              </Link>
              <Link to="/senators" className="block px-4 py-2 hover:bg-primary-foreground/90 font-paragraph text-sm transition-colors">
                Senators
              </Link>
            </div>
          </div>
          
          <Link to="/newsletter" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
            Newsletter
          </Link>
          
          {/* Membership Dropdown */}
          <div className="relative group">
            <button className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors flex items-center gap-1">
              Membership
              <ChevronDown className="h-4 w-4" />
            </button>
            <div className="absolute left-0 mt-0 w-48 bg-primary-foreground text-primary rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-[9999]">
              {/* <Link to="/dues" className="block px-4 py-2 hover:bg-primary-foreground/90 font-paragraph text-sm transition-colors">
                Annual Dues
              </Link> */}
              <Link to="/attendance" className="block px-4 py-2 hover:bg-primary-foreground/90 font-paragraph text-sm transition-colors">
                Attendance
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Join Button */}
      <Link to="/join" className="hidden md:block">
        <Button className="bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90">
          Join Us
        </Button>
      </Link>

      {/* Mobile Menu Button */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon" className="text-cyan-400 hover:bg-primary-foreground/10 hover:text-cyan-300 transition-colors">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-64 bg-primary border-l border-primary-foreground/20 p-0 overflow-y-auto">
          <div className="flex flex-col">
            {/* Menu Items */}
            <div className="flex flex-col space-y-6 px-6 pb-8 pt-20">
              <Link 
                to="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
              >
                About
              </Link>
              <Link 
                to="/board" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
              >
                Board
              </Link>
              <Link 
                to="/gallery" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
              >
                Gallery
              </Link>
              <Link 
                to="/events" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
              >
                Events
              </Link>
              
              {/* Mobile Hall of Fame Section */}
              <div className="border-t border-primary-foreground/20 pt-6">
                <button 
                  onClick={() => setIsHallOfFameOpen(!isHallOfFameOpen)}
                  className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors flex items-center gap-2 w-full"
                >
                  Hall of Fame
                  <ChevronDown className={`h-4 w-4 transition-transform ${isHallOfFameOpen ? 'rotate-180' : ''}`} />
                </button>
                {isHallOfFameOpen && (
                  <div className="flex flex-col space-y-3 mt-3 pl-4 border-l border-primary-foreground/20">
                    <Link 
                      to="/past-presidents" 
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsHallOfFameOpen(false);
                      }}
                      className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors"
                    >
                      Past Presidents
                    </Link>
                    <Link 
                      to="/senators" 
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsHallOfFameOpen(false);
                      }}
                      className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors"
                    >
                      Senators
                    </Link>
                  </div>
                )}
              </div>
              
              <Link 
                to="/newsletter" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
              >
                Newsletter
              </Link>
              
              {/* Mobile Membership Section */}
              <div className="border-t border-primary-foreground/20 pt-6">
                <button 
                  onClick={() => setIsMembershipOpen(!isMembershipOpen)}
                  className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors flex items-center gap-2 w-full"
                >
                  Membership
                  <ChevronDown className={`h-4 w-4 transition-transform ${isMembershipOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMembershipOpen && (
                  <div className="flex flex-col space-y-3 mt-3 pl-4 border-l border-primary-foreground/20">
                    {/* <Link 
                      to="/dues" 
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsMembershipOpen(false);
                      }}
                      className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors"
                    >
                      Annual Dues
                    </Link> */}
                    <Link 
                      to="/attendance" 
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsMembershipOpen(false);
                      }}
                      className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors"
                    >
                      Attendance
                    </Link>
                  </div>
                )}
              </div>

              <div className="border-t border-primary-foreground/20 pt-6">
                <Link 
                  to="/join" 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90">
                    Join Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
