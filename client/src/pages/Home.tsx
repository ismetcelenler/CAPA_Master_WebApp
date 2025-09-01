import { Card } from "@/components/ui/card";
import { Microscope, Cog, Globe, GraduationCap, Users, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-96 bg-gradient-to-r from-primary to-primary/80 overflow-hidden hero-background">
        <div className="absolute inset-0 bg-primary/70"></div>
        <div className="relative z-10 h-full flex items-center justify-center text-center text-primary-foreground p-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4" data-testid="text-hero-title">
              Master's Degree in Physics of the Universe
            </h1>
            <p className="text-xl lg:text-2xl font-medium" data-testid="text-hero-subtitle">
              Cosmology, Astrophysics, Particles and Astroparticles
            </p>
            <p className="text-lg mt-4 opacity-90" data-testid="text-hero-year">
              2025–2026 Academic Year
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Presentation Card */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-presentation-title">
            Presentación
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="mb-6">
              The training offered by the Master's degree is framed in a privileged area of unique and excellent research. In the national and international context, Aragon stands out for this line of research: <a href="https://capa.unizar.es/" className="text-primary hover:underline">the Centre of Astroparticles and High Energy Physics</a> (CAPA), <a href="https://lsc-canfranc.es/" className="text-primary hover:underline">the Canfranc Underground Laboratory</a> (LSC), and <a href="https://www.cefca.es/" className="text-primary hover:underline">the Centre of Physics of the Cosmos of Aragon</a> (CEFCA) have researchers and leading technologists in the lines of study of the title.
            </p>
            
            <p className="mb-6">
              Projects, national and international awards, and distinctions, are a sample of the level of excellence of the groups. Therefore, a high-quality knowledge is offered, distinct from other national and international master titles. The University of Zaragoza is a reference center for training in high-energy physics, cosmology, astronomy, astrophysics and astroparticles.
            </p>
            
            <p>
              The Title offers a blended learning, which combines a face-to-face traditional training with online resources, to adapt the courses to the needs of the students anytime. For the same reasons, all the courses have an English/Spanish bilingual format.
            </p>
          </div>
        </Card>

        {/* Why Study This Degree */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-why-study-title">
            Why Study This Degree
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Microscope className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Learning in Leading Research Centers</h3>
              <p className="text-muted-foreground text-sm">Access to world-class research facilities and cutting-edge technology.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Cog className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Theoretical-Phenomenological or Experimental-Technological Formation</h3>
              <p className="text-muted-foreground text-sm">Choose your path between theoretical research and experimental work.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">International Research Environment</h3>
              <p className="text-muted-foreground text-sm">Collaborate with researchers from around the world.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">International Agreements for Master Thesis</h3>
              <p className="text-muted-foreground text-sm">Work on your thesis with international institutions.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Users className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Participation in Training, Research and Dissemination Activities</h3>
              <p className="text-muted-foreground text-sm">Engage in comprehensive academic and research activities.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Rocket className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Possibility of Starting Research Grants</h3>
              <p className="text-muted-foreground text-sm">Access to funding opportunities for your research.</p>
            </div>
          </div>
        </Card>

        {/* Recommended Profile */}
        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-profile-title">
            Recommended Profile
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <p className="text-lg">
              <strong className="text-foreground">Recommended entry profile:</strong> Graduate in Physics
            </p>
            <p>
              Other university graduates in the field of engineering or mathematics, with a solid background in physics and mathematics, will also be considered.
            </p>
            <p>
              The completion of additional training credits could be indicated.
            </p>
            <p>
              <strong className="text-foreground">Language requirement:</strong> Being able to communicate in English and/or Spanish
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
