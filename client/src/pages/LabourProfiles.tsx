import { Card } from "@/components/ui/card";
import { GraduationCap, Users } from "lucide-react";

export default function LabourProfiles() {
  return (
    <div>
      <div className="bg-gradient-to-r from-accent to-accent/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-white mb-4" data-testid="text-page-title">
            Labour Profiles
          </h1>
          <p className="text-xl text-white/90">
            Career opportunities and professional development
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-graduate-title">
            Graduate Opportunities
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            At the end of their studies, graduates will be able to:
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
                <GraduationCap className="text-2xl text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Start a Doctoral Thesis</h3>
              <p className="text-muted-foreground">
                Begin advanced research in the fields of Cosmology, Astrophysics, Particles and Astroparticles leading to a PhD.
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
                <Users className="text-2xl text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Join Research Teams</h3>
              <p className="text-muted-foreground">
                Integrate as qualified researchers or technicians in research teams in specialized physics fields.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-environment-title">
            Professional and Social Environment
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="mb-6">
              Progress in the disciplines of the degree has increased their deep interconnections and suggests synergy between specialists and the encouragement of cross-sectional research profiles that allow addressing the aforementioned challenges.
            </p>
            
            <p className="mb-6">
              Aragon has leading researchers, groups scientists of excellence and unique facilities in the field of Cosmology, Astrophysics, Astronomy, Astroparticles and Physics of Particles, internationally known. The Center for Astroparticles and High Energy Physics (CAPA) is a common framework for this type of research and specialized training.
            </p>
            
            <h3 className="text-xl font-semibold text-foreground mb-4">Partner Institutions</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              <li><a href="https://capa.unizar.es/" className="text-primary hover:underline" data-testid="link-capa">Centro de Astropartículas y Física de Altas Energías (CAPA)</a></li>
              <li><a href="https://lsc-canfranc.es/" className="text-primary hover:underline" data-testid="link-lsc">Laboratorio Subterráneo de Canfranc (LSC)</a></li>
              <li><a href="http://cefca.es/" className="text-primary hover:underline" data-testid="link-cefca">Centro de Estudios de Física del Cosmos de Aragón (CEFCA)</a></li>
              <li>Other national and international institutes</li>
            </ul>
            
            <h3 className="text-xl font-semibold text-foreground mb-4">Research Lines</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Dark matter, axion physics and neutrino physics</li>
              <li>Low background techniques and detector development</li>
              <li>Lattice gauge theory and field theory applications</li>
              <li>Standard Model extensions and quantum gravity</li>
              <li>Observational astrophysics and cosmology</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}
