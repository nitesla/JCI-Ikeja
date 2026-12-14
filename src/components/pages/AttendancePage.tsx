import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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

export default function AttendancePage() {
  const currentDate = new Date();
  const currentMonth = MONTHS[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear().toString();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  const handleInputChange = (field: string, value: string) => {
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
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phoneNumber) {
        setSubmissionError('Please fill in all required fields.');
        setIsSubmitting(false);
        return;
      }

      // Check for duplicate attendance in current month
      const allAttendance = await BaseCrudService.getAll('generalassemblyattendance');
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
        fullName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        attendanceDate: new Date(),
        notes: `General Assembly Attendance - ${currentMonth} ${currentYear}`
      };

      await BaseCrudService.create('generalassemblyattendance', attendanceRecord);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error recording attendance:', error);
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
              <h1 className="font-heading text-4xl text-foreground mb-4">{currentMonth} General Assembly Attendance Recorded!</h1>
              <p className="font-paragraph text-xl text-foreground/80 mb-8 leading-relaxed">
                Thank you for recording your General Assembly attendance. Your participation has been noted and will help us track member engagement.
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
              General Assembly
              <span className="block italic">Attendance</span>
            </motion.h1>
            <motion.p 
              className="font-paragraph text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Track your participation in JCI Ikeja's monthly General Assembly meetings. Recording your attendance helps us maintain accurate member engagement records and recognize active participants.
            </motion.p>
          </div>
        </section>



        {/* Attendance Form Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-[100rem] mx-auto px-6">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-heading text-4xl text-secondary-foreground mb-6">
                  Record Your {currentMonth} General Assembly Attendance
                </h2>
                <p className="font-paragraph text-lg text-secondary-foreground/80 leading-relaxed">
                  Fill out the form below to record your attendance at a JCI Ikeja General Assembly meeting.
                </p>
              </div>

              <Card className="bg-background border-bordersubtle">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName" className="font-paragraph text-foreground mb-2 block">
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          required
                          className="font-paragraph"
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="font-paragraph text-foreground mb-2 block">
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          required
                          className="font-paragraph"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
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
                      disabled={isSubmitting || !formData.firstName || !formData.lastName || !formData.email || !formData.phoneNumber}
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
