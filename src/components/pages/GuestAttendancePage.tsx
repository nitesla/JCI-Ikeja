import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { BaseCrudService } from '@/integrations';
import Header from '@/components/Header';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

export default function GuestAttendancePage() {
  const currentDate = new Date();
  const currentMonth = MONTHS[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear().toString();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    birthday: '',
    occupationBusiness: '',
    localGovernment: '',
    wantsToJoinJci: false,
    observationsComments: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setSubmissionError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionError('');

    try {
      if (!formData.fullName || !formData.email || !formData.phoneNumber) {
        setSubmissionError('Please fill in all required fields (Full Name, Email, Phone Number).');
        setIsSubmitting(false);
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setSubmissionError('Please enter a valid email address.');
        setIsSubmitting(false);
        return;
      }

      // Phone number validation (basic)
      if (formData.phoneNumber.replace(/\D/g, '').length < 10) {
        setSubmissionError('Please enter a valid phone number.');
        setIsSubmitting(false);
        return;
      }

      // Check for duplicate attendance in current month
      const allAttendance = await BaseCrudService.getAll('guestattendance');
      const currentMonthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
      const currentMonthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

      const isDuplicate = allAttendance.items.some(record => {
        const recordEmail = record.email?.toLowerCase() === formData.email.toLowerCase();
        const recordDate = new Date(record.attendanceDate || '');
        const isCurrentMonth = recordDate >= currentMonthStart && recordDate <= currentMonthEnd;
        return recordEmail && isCurrentMonth;
      });

      if (isDuplicate) {
        setSubmissionError(`You have already recorded your attendance for ${currentMonth}. You can only record attendance once per month.`);
        setIsSubmitting(false);
        return;
      }

      const attendanceRecord = {
        _id: crypto.randomUUID(),
        fullName: formData.fullName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        birthday: formData.birthday ? new Date(formData.birthday) : undefined,
        occupationBusiness: formData.occupationBusiness,
        localGovernment: formData.localGovernment,
        wantsToJoinJci: formData.wantsToJoinJci,
        observationsComments: formData.observationsComments,
        attendanceDate: new Date()
      };

      await BaseCrudService.create('guestattendance', attendanceRecord);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error recording guest attendance:', error);
      setSubmissionError('There was an error recording your attendance. Please try again or contact support.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background overflow-x-hidden">
        <Header />

        <div className="pt-20 md:pt-24">
          <div className="min-h-[80vh] flex items-center justify-center px-6">
            <div className="text-center max-w-2xl">
              <CheckCircle className="h-16 w-16 text-cyan-400 mx-auto mb-6" />
              <h1 className="font-heading text-4xl text-foreground mb-4">{currentMonth} Guest Attendance Recorded!</h1>
              <p className="font-paragraph text-xl text-foreground/80 mb-8 leading-relaxed">
                Thank you for attending our General Assembly meeting. We appreciate your participation and look forward to seeing you at future events.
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

        <footer className="bg-primary py-12">
          <div className="max-w-[100rem] mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-heading text-xl text-primary-foreground mb-4">JCI Ikeja</h3>
                <p className="font-paragraph text-primary-foreground/80 leading-relaxed">
                  Empowering young leaders to create positive change in Ikeja and beyond through community service and professional development.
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
      <Header />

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
              Guest
              <span className="block italic">Attendance</span>
            </motion.h1>
            <motion.p 
              className="font-paragraph text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Thank you for joining us at JCI Ikeja's General Assembly meeting. Please fill out this form to register your attendance and let us know more about you.
            </motion.p>
          </div>
        </section>

        {/* Attendance Form Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-[100rem] mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-heading text-4xl text-secondary-foreground mb-6">
                  Register Your {currentMonth} Guest Attendance
                </h2>
                <p className="font-paragraph text-lg text-secondary-foreground/80 leading-relaxed">
                  Fill out the form below to register your attendance at our General Assembly meeting. We'd love to learn more about you.
                </p>
              </div>

              <Card className="bg-background border-bordersubtle">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Information */}
                    <div>
                      <h3 className="font-heading text-xl text-foreground mb-4">Basic Information</h3>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="fullName" className="font-paragraph text-foreground mb-2 block">
                            Full Name *
                          </Label>
                          <Input
                            id="fullName"
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => handleInputChange('fullName', e.target.value)}
                            required
                            className="font-paragraph"
                            placeholder="Enter your full name"
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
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
                          <div>
                            <Label htmlFor="phoneNumber" className="font-paragraph text-foreground mb-2 block">
                              Phone Number *
                            </Label>
                            <Input
                              id="phoneNumber"
                              type="tel"
                              value={formData.phoneNumber}
                              onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                              required
                              className="font-paragraph"
                              placeholder="Enter your phone number"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Personal Details */}
                    <div className="border-t border-bordersubtle pt-6">
                      <h3 className="font-heading text-xl text-foreground mb-4">Personal Details</h3>
                      <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="birthday" className="font-paragraph text-foreground mb-2 block">
                              Birthday
                            </Label>
                            <Input
                              id="birthday"
                              type="date"
                              value={formData.birthday}
                              onChange={(e) => handleInputChange('birthday', e.target.value)}
                              className="font-paragraph"
                            />
                          </div>
                          <div>
                            <Label htmlFor="occupationBusiness" className="font-paragraph text-foreground mb-2 block">
                              Occupation / Name of Business
                            </Label>
                            <Input
                              id="occupationBusiness"
                              type="text"
                              value={formData.occupationBusiness}
                              onChange={(e) => handleInputChange('occupationBusiness', e.target.value)}
                              className="font-paragraph"
                              placeholder="Enter your occupation or business name"
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="localGovernment" className="font-paragraph text-foreground mb-2 block">
                            Local Government of Residence
                          </Label>
                          <Input
                            id="localGovernment"
                            type="text"
                            value={formData.localGovernment}
                            onChange={(e) => handleInputChange('localGovernment', e.target.value)}
                            className="font-paragraph"
                            placeholder="Enter your local government area"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Interest Section */}
                    <div className="border-t border-bordersubtle pt-6">
                      <h3 className="font-heading text-xl text-foreground mb-4">Interest</h3>
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          id="wantsToJoinJci"
                          checked={formData.wantsToJoinJci}
                          onCheckedChange={(checked) => handleInputChange('wantsToJoinJci', checked === true)}
                        />
                        <Label htmlFor="wantsToJoinJci" className="font-paragraph text-foreground cursor-pointer">
                          I am interested in joining JCI IKEJA
                        </Label>
                      </div>
                    </div>

                    {/* Additional Comments */}
                    <div className="border-t border-bordersubtle pt-6">
                      <h3 className="font-heading text-xl text-foreground mb-4">Additional Information</h3>
                      <div>
                        <Label htmlFor="observationsComments" className="font-paragraph text-foreground mb-2 block">
                          Observations / Comments
                        </Label>
                        <textarea
                          id="observationsComments"
                          value={formData.observationsComments}
                          onChange={(e) => handleInputChange('observationsComments', e.target.value)}
                          className="font-paragraph w-full px-4 py-2 border border-bordersubtle rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Share any additional comments or observations..."
                          rows={4}
                        />
                      </div>
                    </div>

                    {submissionError && (
                      <div className="bg-red-50 border border-red-200 p-4 rounded-lg flex gap-3">
                        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="font-paragraph text-sm text-red-700">
                          {submissionError}
                        </p>
                      </div>
                    )}

                    <Button 
                      type="submit" 
                      disabled={isSubmitting || !formData.fullName || !formData.email || !formData.phoneNumber}
                      className="w-full bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90 py-3"
                    >
                      {isSubmitting ? 'Recording Attendance...' : 'Record Attendance'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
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
                  Empowering young leaders to create positive change in Ikeja and beyond through community service and professional development.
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
