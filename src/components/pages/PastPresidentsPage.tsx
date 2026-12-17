import { useState, useEffect } from 'react';
import { BaseCrudService } from '@/integrations';
import { PastPresidents } from '@/entities/index';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PastPresidentsPage() {
  const [presidents, setPresidents] = useState<PastPresidents[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPresidents = async () => {
      try {
        const result = await BaseCrudService.getAll<PastPresidents>('pastpresidents');
        const sortedPresidents = (result.items || []).sort((a, b) => {
          const yearA = a.yearOfPresidency || 0;
          const yearB = b.yearOfPresidency || 0;
          return yearB - yearA;
        });
        setPresidents(sortedPresidents);
      } catch (error) {
        console.error('Error loading past presidents:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPresidents();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-[100rem] mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="font-heading text-6xl mb-4 text-primary">Past Presidents</h1>
            <p className="font-paragraph text-lg text-secondary-foreground">
              Honoring the leaders who have guided our organization
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center min-h-96">
              <LoadingSpinner />
            </div>
          ) : presidents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {presidents.map((president) => (
                <div key={president._id} className="flex flex-col">
                  {president.portraitPicture && (
                    <div className="mb-4 overflow-hidden rounded-lg bg-secondary h-96">
                      <Image
                        src={president.portraitPicture}
                        alt={president.presidentName || 'President'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <h2 className="font-heading text-2xl text-primary mb-2">
                    {president.presidentName}
                  </h2>
                  {president.yearOfPresidency && (
                    <p className="font-paragraph text-sm text-secondary-foreground mb-2">
                      Year: {president.yearOfPresidency}
                    </p>
                  )}
                  {president.shortDescription && (
                    <p className="font-paragraph text-base text-secondary-foreground">
                      {president.shortDescription}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-paragraph text-lg text-secondary-foreground">
                No past presidents found.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
