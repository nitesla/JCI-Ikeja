import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle, Calendar, Users, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { BaseCrudService } from '@/integrations';
import Header from '@/components/Header';

const MONTHS = [
  'January GA',
  'February GA',
  'March GA',
  'April GA',
  'May GA',
  'June GA',
  'July GA',
  'August GA',
  'September GA',
  'October GA',
  'November GA',
  'December GA'
];

export default function AttendancePage() {
  const [formData, setFormData] = useState({
    memberName: '',
    email: '',
    gaMonth: '',
    gaYear: new Date().getFullYear().toString()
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
      if (!formData.memberName || !formData.email || !formData.gaMonth || !formData.gaYear) {
        setSubmissionError('Please fill in all required fields.');
        setIsSubmitting(false);
        return;
      }

      const attendanceRecord = {
        _id: crypto.randomUUID(),
        fullName: formData.memberName,
        email: formData.email,
        phoneNumber: '',
        occupation: '',
        reasonForInterest: `General Assembly Attendance - ${formData.gaMonth} ${formData.gaYear}`,
        preferredContactMethod: 'email',
        submissionDate: new Date().toISOString()
      };

      await BaseCrudService.create('newmemberinterests', attendanceRecord);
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
              <h1 className="font-heading text-4xl text-foreground mb-4">GA Attendance Recorded!</h1>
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

        {/* Benefits Section */}
        <section className="py-20">
          <div className="max-w-[100rem] mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl text-foreground mb-6">Why Track GA Attendance?</h2>
              <p className="font-paragraph text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Recording your General Assembly attendance helps us recognize active members and strengthen our community.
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
                  <Users className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-4">Member Recognition</h3>
                <p className="font-paragraph text-foreground/80 leading-relaxed">
                  Active members are recognized and celebrated for their commitment to the General Assembly.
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
                  <Calendar className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-4">Monthly Tracking</h3>
                <p className="font-paragraph text-foreground/80 leading-relaxed">
                  Track your attendance across all monthly General Assembly meetings throughout the year.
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
                  <Clock className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="font-heading text-2xl text-foreground mb-4">Engagement History</h3>
                <p className="font-paragraph text-foreground/80 leading-relaxed">
                  Monitor your participation history and stay connected with the JCI Ikeja community.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Attendance Form Section */}
        <section className="bg-secondary py-20">
          <div className="max-w-[100rem] mx-auto px-6">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-heading text-4xl text-secondary-foreground mb-6">
                  Record Your GA Attendance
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
                        <Label htmlFor="gaMonth" className="font-paragraph text-foreground mb-2 block">
                          General Assembly Month *
                        </Label>
                        <select
                          id="gaMonth"
                          value={formData.gaMonth}
                          onChange={(e) => handleInputChange('gaMonth', e.target.value)}
                          required
                          className="w-full px-3 py-2 border border-bordersubtle rounded-md font-paragraph bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="">Select a month</option>
                          {MONTHS.map((month) => (
                            <option key={month} value={month}>
                              {month}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="gaYear" className="font-paragraph text-foreground mb-2 block">
                          Year *
                        </Label>
                        <Input
                          id="gaYear"
                          type="number"
                          value={formData.gaYear}
                          onChange={(e) => handleInputChange('gaYear', e.target.value)}
                          required
                          className="font-paragraph"
                          placeholder="Enter year"
                          min="2020"
                          max={new Date().getFullYear() + 1}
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
                      disabled={isSubmitting || !formData.memberName || !formData.email || !formData.gaMonth || !formData.gaYear}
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
