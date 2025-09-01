import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Users, Globe, Trophy, Rocket, Clock, ThumbsUp } from "lucide-react";

export default function GraphicInformation() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-primary-foreground mb-4" data-testid="text-page-title">
            Graphic Information
          </h1>
          <p className="text-xl text-primary-foreground/90">
            Visual data and program statistics
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-overview-title">
            Statistical Overview
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Comprehensive visual representation of program data and student outcomes.
          </p>
          
          <div className="bg-secondary rounded-lg p-6">
            <h3 className="text-xl font-semibold text-foreground mb-3">Official Program Statistics</h3>
            <p className="text-muted-foreground mb-4">
              Access detailed graphical information about the study program including enrollment trends, demographic data, and academic outcomes:
            </p>
            <Button asChild data-testid="button-graphic-system">
              <a href="https://segeda.unizar.es/titulaciones_estcen.html?estudio=719" className="inline-flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Graphic Information System
              </a>
            </Button>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-indicators-title">
            Key Program Indicators
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Users className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Enrollment Trends</h3>
              <p className="text-muted-foreground text-sm">
                Historical data on student admissions and enrollment patterns
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">International Students</h3>
              <p className="text-muted-foreground text-sm">
                Geographic distribution and demographics of international participants
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Trophy className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Academic Performance</h3>
              <p className="text-muted-foreground text-sm">
                Grade distributions and academic achievement metrics
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <Rocket className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Career Outcomes</h3>
              <p className="text-muted-foreground text-sm">
                Employment statistics and career progression data
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <Clock className="text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Time to Completion</h3>
              <p className="text-muted-foreground text-sm">
                Average program duration and completion timeline analysis
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <ThumbsUp className="text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Satisfaction Metrics</h3>
              <p className="text-muted-foreground text-sm">
                Student and employer satisfaction survey results
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-xl font-semibold text-foreground mb-6">Data Visualization Categories</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-foreground mb-3">Academic Data</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>• Student enrollment by academic year</li>
                  <li>• Grade point average distributions</li>
                  <li>• Course completion rates</li>
                  <li>• Thesis defense success rates</li>
                  <li>• Academic progression timelines</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-3">Demographic Data</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>• Gender distribution trends</li>
                  <li>• International vs. domestic students</li>
                  <li>• Age demographics</li>
                  <li>• Previous educational backgrounds</li>
                  <li>• Regional representation</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-3">Outcome Metrics</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>• Employment rates post-graduation</li>
                  <li>• PhD program acceptance rates</li>
                  <li>• Industry placement statistics</li>
                  <li>• Salary progression data</li>
                  <li>• Alumni career trajectories</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-3">Quality Indicators</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>• Student satisfaction scores</li>
                  <li>• Teaching evaluation ratings</li>
                  <li>• Research output metrics</li>
                  <li>• Employer feedback scores</li>
                  <li>• Alumni recommendation rates</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
