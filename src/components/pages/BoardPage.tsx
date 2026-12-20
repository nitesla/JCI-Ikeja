import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, User } from 'lucide-react';
import { BaseCrudService } from '@/integrations';
import { BoardofDirectors } from '@/entities';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function BoardPage() {
  const [boardMembers, setBoardMembers] = useState<BoardofDirectors[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBoardMembers = async () => {
      try {
        const { items } = await BaseCrudService.getAll<BoardofDirectors>('boardofdirectors');
        // Sort by sortId in ascending order
        const sortedItems = items.sort((a, b) => {
          const sortIdA = a.sortId ?? Infinity;
          const sortIdB = b.sortId ?? Infinity;
          return sortIdA - sortIdB;
        });
        setBoardMembers(sortedItems);
      } catch (error) {
        console.error('Error fetching board members:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBoardMembers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="font-paragraph text-foreground/80">Loading board members...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Add padding to account for fixed navbar */}
      <div className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="bg-primary py-20">
        <div className="max-w-[100rem] mx-auto px-6 text-center">
          <h1 className="font-heading text-5xl md:text-6xl text-primary-foreground mb-6 leading-tight">
            Board of
            <span className="block italic">Directors</span>
          </h1>
          <p className="font-paragraph text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Meet our dedicated leadership team committed to driving positive change and 
            empowering young professionals in the Ikeja community.
          </p>
        </div>
      </section>

      {/* Board Members Grid */}
      <section className="py-20">
        <div className="max-w-[100rem] mx-auto px-6">
          {boardMembers.length === 0 ? (
            <div className="text-center py-16">
              <User className="h-16 w-16 text-foreground/40 mx-auto mb-4" />
              <h3 className="font-heading text-2xl text-foreground mb-2">No Board Members Found</h3>
              <p className="font-paragraph text-foreground/80">
                Board member information will be available soon.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {boardMembers.map((member) => (
                <Card key={member._id} className="bg-secondary border-bordersubtle overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square overflow-hidden">
                    {member.memberImage ? (
                      <Image 
                        src={member.memberImage}
                        alt={member.memberName || 'Board member'}
                        width={400}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-softaccent flex items-center justify-center">
                        <User className="h-16 w-16 text-secondary-foreground/60" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-heading text-xl text-secondary-foreground mb-2">
                      {member.memberName || 'Board Member'}
                    </h3>
                    <p className="font-paragraph text-lg text-secondary-foreground/80 mb-4">
                      {member.memberRole || 'Position'}
                    </p>
                    {member.memberBio && (
                      <p className="font-paragraph text-secondary-foreground/70 mb-4 leading-relaxed line-clamp-3">
                        {member.memberBio}
                      </p>
                    )}
                    {member.memberPortfolio && (
                      <a 
                        href={member.memberPortfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center font-paragraph text-sm text-secondary-foreground hover:text-secondary-foreground/80 transition-colors"
                      >
                        View Portfolio
                        <ExternalLink className="h-4 w-4 ml-1" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Leadership Philosophy */}
      <section className="bg-secondary py-20">
        <div className="max-w-[100rem] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl text-secondary-foreground mb-6">
              Our Leadership Philosophy
            </h2>
            <p className="font-paragraph text-xl text-secondary-foreground/90 max-w-3xl mx-auto leading-relaxed">
              Our board members embody the values of servant leadership, working collaboratively 
              to create opportunities for growth and positive impact in our community.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="font-heading text-2xl text-secondary-foreground mb-4">Collaborative</h3>
              <p className="font-paragraph text-secondary-foreground/80 leading-relaxed">
                We believe in the power of teamwork and collective decision-making to achieve 
                our shared goals and vision.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading text-2xl text-secondary-foreground mb-4">Innovative</h3>
              <p className="font-paragraph text-secondary-foreground/80 leading-relaxed">
                Our leaders embrace new ideas and creative solutions to address community 
                challenges and opportunities.
              </p>
            </div>
            <div className="text-center">
              <h3 className="font-heading text-2xl text-secondary-foreground mb-4">Accountable</h3>
              <p className="font-paragraph text-secondary-foreground/80 leading-relaxed">
                We hold ourselves to the highest standards of integrity and transparency 
                in all our actions and decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary py-20">
        <div className="max-w-[100rem] mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl text-primary-foreground mb-6">
            Interested in Leadership?
          </h2>
          <p className="font-paragraph text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join our local organization and develop your leadership skills while making a positive impact 
            in your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/join">
              <Button className="bg-buttonbackground text-buttonforeground hover:bg-buttonbackground/90 px-8 py-3">
                Become a Member
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
      </div>
    </div>
  );
}