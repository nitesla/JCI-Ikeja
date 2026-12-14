import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CheckCircle, CreditCard, DollarSign, Menu, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { BaseCrudService } from '@/integrations';

export default function DuesPage() {
  const [formData, setFormData] = useState({
    memberName: '',
    email: '',
    membershipYear: new Date().getFullYear().toString(),
    paymentMethod: '',
    amount: '50000'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setPaymentError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setPaymentError('');

    try {
      // Validate form data
      if (!formData.memberName || !formData.email || !formData.paymentMethod) {
        setPaymentError('Please fill in all required fields.');
        setIsSubmitting(false);
        return;
      }

      // Save payment record to database
      const paymentRecord = {
        _id: crypto.randomUUID(),
        fullName: formData.memberName,
        email: formData.email,
        membershipYear: formData.membershipYear,
        amount: parseInt(formData.amount),
        paymentMethod: formData.paymentMethod,
        submissionDate: new Date().toISOString(),
        status: 'pending'
      };

      // Store the payment record in the database
      await BaseCrudService.create('newmemberinterests', {
        _id: paymentRecord._id,
        fullName: formData.memberName,
        email: formData.email,
        phoneNumber: '',
        occupation: '',
        reasonForInterest: `Annual Dues Payment - ${formData.membershipYear} - ₦${parseInt(formData.amount).toLocaleString()} via ${formData.paymentMethod}`,
        preferredContactMethod: 'email',
        submissionDate: new Date().toISOString()
      });

      // Redirect to Paystack payment link with return URL
      // The return URL will redirect back to the dues page after payment
      const returnUrl = `${window.location.origin}/dues?payment_status=completed&member_id=${paymentRecord._id}`;
      const paystackUrl = `https://paystack.shop/pay/jciikeja-annual-due?redirect_url=${encodeURIComponent(returnUrl)}`;
      
      window.location.href = paystackUrl;
      
    } catch (error) {
      console.error('Error processing payment:', error);
      setPaymentError('There was an error processing your payment. Please try again or contact support.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background overflow-x-hidden">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 w-full px-4 md:px-6 py-4 flex justify-between items-center bg-primary shadow-lg z-50">
          <div className="flex items-center space-x-4 md:space-x-8">
            <Link to="/" className="flex items-center">
              <Image 
                src="https://static.wixstatic.com/media/eafe55_c874b02a5aa242219db0106b6bff4e8b~mv2.png"
                alt="JCI Ikeja Logo"
                width={160}
                className="h-12 md:h-16 w-auto"
              />
            </Link>
            <div className="hidden md:flex space-x-6">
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
              <Link to="/newsletter" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
                Newsletter
              </Link>
              <Link to="/dues" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
                Annual Dues
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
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
              <SheetContent side="right" className="w-64 bg-primary border-l border-primary-foreground/20 p-0">
                <div className="flex flex-col h-full">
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
                    <Link 
                      to="/newsletter" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
                    >
                      Newsletter
                    </Link>
                    <Link 
                      to="/dues" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
                    >
                      Annual Dues
                    </Link>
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
          </div>
        </nav>

        {/* Add padding to account for fixed navbar */}
        <div className="pt-20 md:pt-24">
          {/* Success Message */}
          <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="text-center max-w-2xl">
              <CheckCircle className="h-16 w-16 text-cyan-400 mx-auto mb-6" />
              <h1 className="font-heading text-4xl text-foreground mb-4">Payment Successful!</h1>
              <p className="font-paragraph text-xl text-foreground/80 mb-8 leading-relaxed">
                Thank you for paying your annual dues. Your membership is now active and you have full access to all JCI Ikeja benefits and activities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/">
                  <Button className="bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90 px-8 py-3">
                    Return Home
                  </Button>
                </Link>
                <Link to="/events">
                  <Button variant="outline" className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-3">
                    View Events
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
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
                <p className="font-paragraph text-primary-foreground/80">
                  Ready to make a difference? Join our community of young leaders today.
                </p>
                <Link to="/join" className="inline-block mt-4">
                  <Button className="bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90">
                    Get Involved
                  </Button>
                </Link>
              </div>
            </div>
            <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
              <p className="font-paragraph text-primary-foreground/60">
                © 2026 Junior Chamber International Ikeja. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 w-full px-4 md:px-6 py-4 flex justify-between items-center bg-primary shadow-lg z-50">
        <div className="flex items-center space-x-4 md:space-x-8">
          <Link to="/" className="flex items-center">
            <Image 
              src="https://static.wixstatic.com/media/eafe55_c874b02a5aa242219db0106b6bff4e8b~mv2.png"
              alt="JCI Ikeja Logo"
              width={160}
              className="h-12 md:h-16 w-auto"
            />
          </Link>
          <div className="hidden md:flex space-x-6">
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
            <Link to="/newsletter" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
              Newsletter
            </Link>
            <Link to="/dues" className="text-primary-foreground/80 hover:text-primary-foreground font-paragraph text-sm transition-colors">
              Annual Dues
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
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
            <SheetContent side="right" className="w-64 bg-primary border-l border-primary-foreground/20 p-0">
              <div className="flex flex-col h-full">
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
                  <Link 
                    to="/newsletter" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
                  >
                    Newsletter
                  </Link>
                  <Link 
                    to="/dues" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-primary-foreground/90 hover:text-primary-foreground font-paragraph text-base transition-colors"
                  >
                    Annual Dues
                  </Link>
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
        </div>
      </nav>

      {/* Add padding to account for fixed navbar */}
      <div className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="bg-primary py-20">
          <div className="max-w-[100rem] mx-auto px-6 text-center">
            <motion.h1 
              className="font-heading text-5xl md:text-6xl text-primary-foreground mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Annual Membership
              <span className="block italic">Dues Payment</span>
            </motion.h1>
            <motion.p 
              className="font-paragraph text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Support JCI Ikeja's mission by paying your annual membership dues. Your contribution helps us continue our work in leadership development and community service.
            </motion.p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <div className="max-w-[100rem] mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl text-foreground mb-6">Membership Benefits</h2>
              <p className="font-paragraph text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Your annual dues support these exclusive member benefits:
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <div className="w-16 h-16 bg-softaccent rounded-full flex items-center justify-center mx-auto mb-6">
                  <CreditCard className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-4">Full Access</h3>
                <p className="font-paragraph text-foreground/80 leading-relaxed">
                  Access to all member-only events, training programs, and networking opportunities throughout the year.
                </p>
              </motion.div>
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <div className="w-16 h-16 bg-softaccent rounded-full flex items-center justify-center mx-auto mb-6">
                  <DollarSign className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-4">Voting Rights</h3>
                <p className="font-paragraph text-foreground/80 leading-relaxed">
                  Participate in organizational decisions and vote on important matters affecting JCI Ikeja's future.
                </p>
              </motion.div>
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <div className="w-16 h-16 bg-softaccent rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-4">Recognition</h3>
                <p className="font-paragraph text-foreground/80 leading-relaxed">
                  Be recognized as an active member and contribute to our community impact initiatives.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Payment Form Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-[100rem] mx-auto px-6">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-heading text-4xl text-secondary-foreground mb-6">
                  Pay Your Annual Dues
                </h2>
                <p className="font-paragraph text-lg text-secondary-foreground/80 leading-relaxed">
                  Complete the form below to process your annual membership dues payment. All transactions are secure and encrypted.
                </p>
              </div>

              <Card className="bg-background border-bordersubtle">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="memberName" className="font-paragraph text-foreground mb-2 block">
                          Full Name *
                        </Label>
                        <Input
                          id="memberName"
                          type="text"
                          value={formData.memberName}
                          onChange={(e) => handleInputChange('memberName', e.target.value)}
                          required
                          className="font-paragraph"
                          placeholder="Enter your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="font-paragraph text-foreground mb-2 block">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                          className="font-paragraph"
                          placeholder="Enter your email address"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="membershipYear" className="font-paragraph text-foreground mb-2 block">
                          Membership Year *
                        </Label>
                        <Select value={formData.membershipYear} onValueChange={(value) => handleInputChange('membershipYear', value)}>
                          <SelectTrigger className="font-paragraph">
                            <SelectValue placeholder="Select membership year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2024">2024</SelectItem>
                            <SelectItem value="2025">2025</SelectItem>
                            <SelectItem value="2026">2026</SelectItem>
                            <SelectItem value="2027">2027</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="amount" className="font-paragraph text-foreground mb-2 block">
                          Amount (NGN) *
                        </Label>
                        <Input
                          id="amount"
                          type="number"
                          value={formData.amount}
                          onChange={(e) => handleInputChange('amount', e.target.value)}
                          required
                          className="font-paragraph"
                          placeholder="50000"
                          disabled
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="paymentMethod" className="font-paragraph text-foreground mb-2 block">
                        Payment Method *
                      </Label>
                      <Select value={formData.paymentMethod} onValueChange={(value) => handleInputChange('paymentMethod', value)}>
                        <SelectTrigger className="font-paragraph">
                          <SelectValue placeholder="Select payment method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="card">Credit/Debit Card</SelectItem>
                          <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                          <SelectItem value="mobile_money">Mobile Money</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {paymentError && (
                      <div className="bg-red-50 border border-red-200 p-4 rounded-lg flex gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="font-paragraph text-sm text-red-700">
                          {paymentError}
                        </p>
                      </div>
                    )}

                    <div className="bg-softaccent p-4 rounded-lg">
                      <p className="font-paragraph text-sm text-foreground/80">
                        <span className="font-bold">Total Amount Due:</span> ₦{parseInt(formData.amount).toLocaleString()}
                      </p>
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting || !formData.paymentMethod || !formData.memberName || !formData.email}
                      className="w-full bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90 py-3"
                    >
                      {isSubmitting ? 'Processing Payment...' : 'Pay Annual Dues'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="mt-8 p-6 bg-softaccent rounded-lg">
                <h3 className="font-heading text-lg text-foreground mb-3">Payment Information</h3>
                <p className="font-paragraph text-sm text-foreground/80 mb-3">
                  Clicking "Pay Annual Dues" will redirect you to Paystack, our secure payment processor. You can pay using credit/debit card, bank transfer, or mobile money.
                </p>
                <p className="font-paragraph text-sm text-foreground/80 mb-2">
                  <span className="font-bold">Amount Due:</span> ₦50,000
                </p>
                <p className="font-paragraph text-sm text-foreground/80 mb-2">
                  <span className="font-bold">Payment Provider:</span> Paystack
                </p>
                <p className="font-paragraph text-sm text-foreground/80">
                  <span className="font-bold">Support:</span> For payment issues or questions, contact membership@jciikeja.org
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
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
                <p className="font-paragraph text-primary-foreground/80">
                  Ready to make a difference? Join our community of young leaders today.
                </p>
                <Link to="/join" className="inline-block mt-4">
                  <Button className="bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90">
                    Get Involved
                  </Button>
                </Link>
              </div>
            </div>
            <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
              <p className="font-paragraph text-primary-foreground/60">
                © 2026 Junior Chamber International Ikeja. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
