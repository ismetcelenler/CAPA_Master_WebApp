import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Tag, RotateCcw, FileText, Shield } from "lucide-react";

export default function Quality() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-primary-foreground mb-4" data-testid="text-page-title">
            Quality
          </h1>
          <p className="text-xl text-primary-foreground/90">
            Academic excellence and continuous improvement
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-assurance-title">
            Quality Assurance
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Our program maintains the highest standards of academic quality through continuous monitoring and improvement processes.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Tag className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Accreditation</h3>
              <p className="text-muted-foreground">
                Fully accredited by Spanish university quality assurance agencies and meets European Higher Education Area standards.
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <RotateCcw className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Continuous Improvement</h3>
              <p className="text-muted-foreground">
                Regular review and updating of curriculum based on industry needs and academic research advances.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-commission-title">
            Quality Assurance Commission
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="mb-4">
              The Quality Assurance Commission evaluates applications and may propose completion of training complements according to each particular case. This commission ensures that all students meet the necessary academic standards for successful completion of the program.
            </p>
            
            <p className="mb-4">
              The commission also studies and decides on individual proposals for students from related qualifications, ensuring fair and appropriate access to the program.
            </p>
            
            <div className="bg-primary/10 rounded-lg p-4 mt-6">
              <p className="text-foreground font-medium mb-2">Key Responsibilities:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Evaluation of student applications and academic backgrounds</li>
                <li>Recommendation of supplementary training when needed</li>
                <li>Individual assessment of non-standard applications</li>
                <li>Maintenance of academic quality standards</li>
                <li>Regular review of program curriculum and outcomes</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-documentation-title">
            Documentation and Standards
          </h2>
          <p className="text-muted-foreground mb-6">
            Access important quality documents and verification reports:
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="border border-border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <FileText className="w-8 h-8 text-primary mr-3" />
                <h3 className="font-semibold text-foreground">Verification Report</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-3">
                Official program verification documentation available in the Quality section.
              </p>
              <p className="text-sm text-muted-foreground">
                Location: Quality → Documents → Verification report
              </p>
            </div>
            
            <div className="border border-border rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-accent mr-3" />
                <h3 className="font-semibold text-foreground">Academic Regulations</h3>
              </div>
              <p className="text-muted-foreground text-sm mb-3">
                Complete academic regulations and legislation for the program.
              </p>
              <Button variant="outline" asChild data-testid="button-regulations">
                <a href="https://academico.unizar.es/grado-y-master/legislacion/legislacion" className="inline-flex items-center">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Academic Regulation/Legislation
                </a>
              </Button>
            </div>
          </div>

          <div className="bg-secondary rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">Quality Metrics</h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">100%</div>
                <p className="text-sm text-muted-foreground">Faculty with PhD</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">15:1</div>
                <p className="text-sm text-muted-foreground">Student-Faculty Ratio</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">85%</div>
                <p className="text-sm text-muted-foreground">Research Active Faculty</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">4.6/5</div>
                <p className="text-sm text-muted-foreground">Teaching Quality Rating</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
