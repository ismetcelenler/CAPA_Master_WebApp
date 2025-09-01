import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function AccessAdmission() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-primary-foreground mb-4" data-testid="text-page-title">
            Access and Admission
          </h1>
          <p className="text-xl text-primary-foreground/90">
            Requirements and procedures for joining our program
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Access Requirements */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-access-title">
            Access Requirements
          </h2>
          <p className="text-muted-foreground mb-6">
            Access to official University Master's courses at the University of Zaragoza is achieved by meeting certain of the following requirements:
          </p>
          
          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">a) Spanish University Degree</p>
              <p className="text-muted-foreground">Having an official Spanish university degree or another Spanish Master's Degree.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">b) Previous Curricula</p>
              <p className="text-muted-foreground">Having an official Spanish university degree obtained under curricula previous to the current organization of university education: Bachelor, Architect, Engineer, Diploma, Technical Architect or Technical Engineer.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">c) Foreign Qualification</p>
              <p className="text-muted-foreground">Having a foreign tertiary education qualification analogous to an official Spanish university degree or declared equivalent to a Bachelor's or Master's Degree by the Ministry of Education and Vocational Training.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">d) EHEA Degree</p>
              <p className="text-muted-foreground">Having a Bachelor's or Master's degree from universities or higher education institutions from a country in the European Higher Education Area (EHEA), which allows access to Master's studies in that country.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">e) Non-EHEA Qualification</p>
              <p className="text-muted-foreground">Having a foreign higher education qualification obtained from an education system outside the European Higher Education Area (EHEA) that is equivalent to the Bachelor's degree, with authorized access from University of Zaragoza.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">f) Current Spanish Students</p>
              <p className="text-muted-foreground">People studying an official university degree in the Spanish University System with all registered credits necessary for completion and having a maximum of 9 ECTS and the Final Degree Project left.</p>
            </div>
          </div>
        </Card>

        {/* Language Requirements */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-language-title">
            Language Requirements
          </h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              If applying for admission to a Master's Degree taught in Spanish at the University of Zaragoza and your mother tongue is not Spanish, you must present documents attesting to sufficient knowledge of the Spanish language to follow the classes. An interview may be held to verify your Spanish language ability.
            </p>
            <p>
              In those University Master's degrees that are taught totally or partially in languages other than Spanish, applicants must provide documents accrediting the level of knowledge of the languages required in the verification report for the Master's course.
            </p>
          </div>
        </Card>

        {/* Application Process */}
        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-application-title">
            Application Process
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Application for Admission</h3>
              <p className="text-muted-foreground mb-4">
                Application for admission to University Master's studies will be made through the Internet, filling out the online form:
              </p>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  <a href="http://www.unizar.es" className="text-primary hover:underline" data-testid="link-unizar">www.unizar.es</a> → 
                  <a href="http://academico.unizar.es/secretaria-virtual" className="text-primary hover:underline" data-testid="link-secretaria">Secretaría virtual</a> → 
                  Solicitud de admisión
                </p>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Registration</h3>
              <p className="text-muted-foreground mb-4">
                Application for registration to University Master's studies will be made through the Internet:
              </p>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  <a href="http://www.unizar.es" className="text-primary hover:underline" data-testid="link-unizar-reg">www.unizar.es</a> → 
                  <a href="http://academico.unizar.es/secretaria-virtual" className="text-primary hover:underline" data-testid="link-secretaria-reg">Secretaría virtual</a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-xl font-semibold text-foreground mb-4">Additional Information</h3>
            <div className="space-y-3">
              <Button variant="outline" asChild data-testid="button-more-access">
                <a href="https://academico.unizar.es/grado-y-master-master/acceso-y-admision/acceso-master-universitario" className="inline-flex items-center">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  More information about access and admission
                </a>
              </Button>
              <Button variant="outline" asChild data-testid="button-more-registration">
                <a href="https://academico.unizar.es/grado-y-master/matricula/matricula-home" className="inline-flex items-center">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  More information about registration
                </a>
              </Button>
              <Button variant="outline" asChild data-testid="button-regulations">
                <a href="https://academico.unizar.es/grado-y-master/legislacion/legislacion" className="inline-flex items-center">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Academic Regulation/Legislation
                </a>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
