import { Parallax } from 'react-scroll-parallax';

export const ParallaxBand: React.FC = () => {
  return (
    <section className="relative h-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg" />
      
      {/* Parallax Shapes */}
      <Parallax speed={-8} className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary-300 bg-opacity-20 rounded-full blur-xl animate-blob" />
      </Parallax>
      
      <Parallax speed={-4} className="absolute inset-0">
        <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-purple-300 bg-opacity-20 rounded-full blur-xl animate-blob" style={{ animationDelay: '1s' }} />
      </Parallax>
      
      <Parallax speed={-6} className="absolute inset-0">
        <div className="absolute bottom-1/4 left-1/2 w-20 h-20 bg-blue-300 bg-opacity-20 rounded-full blur-xl animate-blob" style={{ animationDelay: '2s' }} />
      </Parallax>
      
      <Parallax speed={-2} className="absolute inset-0">
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-green-300 bg-opacity-20 rounded-full blur-xl animate-blob" style={{ animationDelay: '3s' }} />
      </Parallax>
      
      {/* Decorative Lines */}
      <Parallax speed={-3} className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M0,50 Q25,30 50,50 T100,50"
            stroke="rgba(59, 163, 248, 0.1)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
        </svg>
      </Parallax>
      
      <Parallax speed={-5} className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M0,60 Q25,40 50,60 T100,60"
            stroke="rgba(168, 85, 247, 0.1)"
            strokeWidth="1"
            fill="none"
            className="animate-pulse"
            style={{ animationDelay: '1s' }}
          />
        </svg>
      </Parallax>
    </section>
  );
};
