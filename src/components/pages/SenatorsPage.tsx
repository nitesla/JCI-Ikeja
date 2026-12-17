import { useState, useEffect } from 'react';
import { BaseCrudService } from '@/integrations';
import { Senators } from '@/entities/index';
import { Image } from '@/components/ui/image';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SenatorsPage() {
  const [senators, setSenators] = useState<Senators[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSenators = async () => {
      try {
        const result = await BaseCrudService.getAll<Senators>('senators');
        setSenators(result.items || []);
      } catch (error) {
        console.error('Error loading senators:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSenators();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-[100rem] mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="font-heading text-6xl mb-4 text-primary">Senators</h1>
            <p className="font-paragraph text-lg text-secondary-foreground">
              Meet our distinguished senators
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center min-h-96">
              <LoadingSpinner />
            </div>
          ) : senators.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {senators.map((senator) => (
                <div key={senator._id} className="flex flex-col">
                  {senator.portrait && (
                    <div className="mb-4 overflow-hidden rounded-lg bg-secondary h-96">
                      <Image
                        src={senator.portrait}
                        alt={senator.name || 'Senator'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <h2 className="font-heading text-2xl text-primary mb-2">
                    {senator.name}
                  </h2>
                  {senator.stateRepresented && (
                    <p className="font-paragraph text-sm text-secondary-foreground mb-2">
                      {senator.stateRepresented}
                    </p>
                  )}
                  {senator.politicalParty && (
                    <p className="font-paragraph text-sm text-secondary-foreground mb-2">
                      Party: {senator.politicalParty}
                    </p>
                  )}
                  {senator.biographyUrl && (
                    <a
                      href={senator.biographyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-paragraph text-primary hover:underline mt-2"
                    >
                      View Biography
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="font-paragraph text-lg text-secondary-foreground">
                No senators found.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
