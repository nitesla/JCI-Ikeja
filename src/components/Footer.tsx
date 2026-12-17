import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Instagram, Linkedin } from 'lucide-react';
import { Image } from '@/components/ui/image';

export default function Footer() {
  return (
    <footer className="bg-primary py-12">
      <div className="max-w-[100rem] mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading text-xl text-primary-foreground mb-4">JCI Ikeja</h3>
            <p className="font-paragraph text-primary-foreground/80 leading-relaxed">
              Empowering young leaders to create positive change in Ikeja and beyond through
              community service and professional development.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/about" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                About Us
              </Link>
              <Link to="/board" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Board of Directors
              </Link>
              <Link to="/events" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Events & Projects
              </Link>
              <Link to="/join" className="block font-paragraph text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Join Us
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4">Connect</h4>
            <p className="font-paragraph text-primary-foreground/80 mb-4">
              Ready to make a difference? Join our community of young leaders today.
            </p>
            <Link to="/join" className="inline-block mb-6">
              <Button className="bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90">
                Get Involved
              </Button>
            </Link>
            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/jci.ikeja/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/company/jci-ikeja/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://x.com/jciikeja"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="X"
              >
                <Image 
                  src="https://static.wixstatic.com/media/eafe55_39ab1a643050488c88af209f17da69ff~mv2.jpg"
                  alt="X Logo"
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
              </a>
              <a
                href="https://www.tiktok.com/@jciikeja"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="TikTok"
              >
                <Image 
                  src="https://static.wixstatic.com/media/eafe55_02937613dbc646e98c33dd1d549f62ee~mv2.png"
                  alt="TikTok Logo"
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="font-paragraph text-primary-foreground/60">
            © 2026 Junior Chamber International Ikeja. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
