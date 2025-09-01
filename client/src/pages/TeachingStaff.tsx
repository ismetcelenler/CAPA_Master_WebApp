import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Atom, Microscope, GitBranch, Infinity, Telescope, TrendingUp } from "lucide-react";

export default function TeachingStaff() {
  return (
    <div>
      <div className="bg-gradient-to-r from-accent to-accent/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-white mb-4" data-testid="text-page-title">
            Teaching Staff
          </h1>
          <p className="text-xl text-white/90">
            World-class faculty and research expertise
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-faculty-title">
            Faculty Excellence
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed mb-6">
            <p className="mb-6">
              A good number of professors and researchers from different areas of knowledge of the University of Zaragoza, the Canfranc Underground Laboratory and the Center for Studies of Physics of the Cosmos of Aragon participate in teaching or directing TFMs, practices and other activities. This is faculty of great excellence both at the teaching and research level.
            </p>
            
            <p className="mb-6">
              At the teaching level, these professors have years of experience in undergraduate, master's and doctoral studies modalities, being responsible for numerous subjects taught in the Faculty of Sciences, as well as directing final degree projects, final master's projects and doctoral theses. In a commitment to quality, the UZ professors involved in this project participate in Quality Evaluation and Quality Assurance Commissions for different degrees of the Faculty. Students generally have a very positive evaluation of the teaching staff.
            </p>
            
            <p>
              There is also great concern for teaching and teaching innovation, which is why teaching training activities have been carried out, and teaching innovation projects have been coordinated and participated in, which has been reflected in teaching publications and presentations at conferences.
            </p>
          </div>
          
          <div className="bg-secondary rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-3">Tutorials and Academic Support</h3>
            <p className="text-muted-foreground mb-4">
              Access personalized academic guidance through our tutorial system:
            </p>
            <Button asChild data-testid="button-schedule-tutorials">
              <a href="https://directorio.unizar.es/#/tutoria?colectivo=PDI&codCentro=100" className="inline-flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Tutorials
              </a>
            </Button>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-research-title">
            Research Expertise Areas
          </h2>
          <p className="text-muted-foreground mb-6">
            Our faculty members are leading researchers in cutting-edge physics fields with international recognition:
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Atom className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Particle Physics</h3>
              <p className="text-muted-foreground text-sm">Dark matter, axion physics, and neutrino physics research</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Microscope className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Detector Development</h3>
              <p className="text-muted-foreground text-sm">Low background techniques and advanced detector systems</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <GitBranch className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Theoretical Physics</h3>
              <p className="text-muted-foreground text-sm">Lattice gauge theory and field theory applications</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Infinity className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Quantum Gravity</h3>
              <p className="text-muted-foreground text-sm">Standard Model extensions and quantum gravity research</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Telescope className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Astrophysics</h3>
              <p className="text-muted-foreground text-sm">Observational astrophysics and cosmology studies</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Data Analysis</h3>
              <p className="text-muted-foreground text-sm">Advanced computational and statistical methods</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-xl font-semibold text-foreground mb-4">Affiliated Institutions</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <h4 className="font-semibold text-foreground mb-2">University of Zaragoza</h4>
                <p className="text-muted-foreground text-sm">Faculty of Sciences and various research departments</p>
              </div>
              
              <div className="text-center">
                <h4 className="font-semibold text-foreground mb-2">Canfranc Underground Laboratory (LSC)</h4>
                <p className="text-muted-foreground text-sm">Leading underground research facility</p>
              </div>
              
              <div className="text-center">
                <h4 className="font-semibold text-foreground mb-2">Center for Studies of Physics of the Cosmos of Aragon (CEFCA)</h4>
                <p className="text-muted-foreground text-sm">Astrophysics and cosmology research center</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
