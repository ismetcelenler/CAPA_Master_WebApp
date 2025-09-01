import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Star } from "lucide-react";

export default function StudyPlan() {
  return (
    <div>
      <div className="bg-gradient-to-r from-accent to-accent/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-white mb-4" data-testid="text-page-title">
            Study Plan
          </h1>
          <p className="text-xl text-white/90">
            Comprehensive curriculum structure and subjects
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-overview-title">
            Program Overview
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="mb-6">
              The study plan combines theoretical, experimental and instrumental knowledge, necessary for the training of scientists and technologists in fields such as High Energy Physics, Cosmology, Astronomy, Astrophysics and Astroparticle Physics, as well as the necessary instruments for these investigations.
            </p>
            
            <p className="mb-6">
              It adapts not only to student preferences but also to their experience and prior training from Physics, Mathematics or Engineering degrees.
            </p>
            
            <p>
              The mandatory subjects aim to provide the student with a set of knowledge and tools essential to approach the field of research in the lines proposed by the Master's. The elective subjects allow the student to enter cutting-edge research fields today from the hand of experts of recognized prestige in areas such as gravitation, cosmology, dark matter and energy, neutrinos, standard model phenomenology, galaxy formation and evolution, stellar physics, observational astrophysics, instrumentation, etc. Both the Master's Final Project and external practices and other activities involve real immersion in research.
            </p>
          </div>
        </Card>

        {/* External Internship Program */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-internship-title">
            External Internship Program
          </h2>
          <div className="bg-primary/10 rounded-lg p-6 mb-6">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mr-4">
                <Star className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Program Strength</h3>
            </div>
            <p className="text-muted-foreground">
              The external internship program is one of the strengths of the Master's and its importance is reflected in the structure of the degree itself: a) assigning 12 mandatory ECTS to external practices, and b) adapting the temporal distribution of subjects.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-secondary rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-3">12 Mandatory ECTS External Practices</h3>
              <p className="text-muted-foreground">About 300 hours (8 weeks full-time) together with the 18 ECTS of the TFM (about 12 weeks full-time) imply more than 5 months of immersion in a real work environment in which the professional career as a technologist or researcher effectively begins.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-3">18 ECTS Master's Final Project</h3>
              <p className="text-muted-foreground">The Master's Final Project involves carrying out personal research work, directed and tutored, but where the student is responsible. They must be able to face the resolution of a problem within the chosen research line with certain autonomy and independence, within a work team.</p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-accent/10 rounded-lg">
            <p className="text-muted-foreground">
              <strong className="text-foreground">Total immersion:</strong> More than 5 months of immersion in a real work environment where the profession is developed, allowing the student to choose their future work orientation and providing a first contact with the working world and their future career path.
            </p>
          </div>
        </Card>

        {/* ECTS Distribution */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-ects-title">
            ECTS Distribution
          </h2>
          <p className="text-muted-foreground mb-6">The study plan consists of 90 ECTS distributed as follows:</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-primary/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary mb-2">12</div>
              <p className="text-sm text-muted-foreground">Mandatory ECTS<br/>(2 subjects of 6 ECTS each)</p>
            </div>
            
            <div className="bg-accent/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-accent mb-2">48</div>
              <p className="text-sm text-muted-foreground">Elective ECTS<br/>(8 subjects of 6 ECTS each from 16 available)</p>
            </div>
            
            <div className="bg-primary/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary mb-2">12</div>
              <p className="text-sm text-muted-foreground">External Practices<br/>(4 ECTS can be complementary activities)</p>
            </div>
            
            <div className="bg-accent/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-accent mb-2">18</div>
              <p className="text-sm text-muted-foreground">Master's Final Project</p>
            </div>
          </div>
        </Card>

        {/* Schedule Information */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-schedule-title">
            Academic Schedule
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The 60 ECTS corresponding to subjects will be taught from September to June, distributed in two semesters.
            </p>
            <p>
              Although the TFM may be presented in any of the 3 calls provided by the UZ, the months from June to December are freed from classes to be able to carry out full-time stays in practices and the TFM.
            </p>
          </div>
        </Card>

        {/* Subjects Link */}
        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-subjects-title">
            Course Subjects
          </h2>
          <p className="text-muted-foreground mb-6">
            For detailed information about specific subjects and course content:
          </p>
          <Button asChild data-testid="button-view-subjects">
            <a href="https://estudios.unizar.es/estudio/asignaturas?anyo_academico=2025&estudio_id=20250719&centro_id=100&plan_id_nk=628&sort=curso" className="inline-flex items-center">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Subjects of Plan 628
            </a>
          </Button>

          <div className="mt-6 pt-6 border-t border-border">
            <Button variant="outline" asChild data-testid="button-view-tutorials">
              <a href="https://directorio.unizar.es/#/tutoria?colectivo=PDI&codCentro=100" className="inline-flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                Schedule Tutorials
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
