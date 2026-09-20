import { Play } from "lucide-react";

const VideoSection = () => {
  return (
    <section id="como-funciona" className="section-shell py-24 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Veja como funciona o{" "}
            <span className="text-gradient">Elite TV Play</span> na prática
          </h2>
          <p className="text-muted-foreground">
            Descubra a experiência completa de streaming
          </p>
        </div>

        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
          
          <div className="relative bg-card rounded-2xl overflow-hidden card-glow">
            <div className="aspect-[9/16] md:aspect-video max-w-md mx-auto md:max-w-full">
              <iframe
                src="https://www.youtube.com/embed/bqwQQMQFuVM"
                title="Elite TV Play - Como Funciona"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
