import { Card } from "@/components/ui/card";
import { Star, GraduationCap, Briefcase, TrendingUp, Users, Building, ThumbsUp } from "lucide-react";

export default function SurveysResults() {
  return (
    <div>
      <div className="bg-gradient-to-r from-accent to-accent/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-white mb-4" data-testid="text-page-title">
            Surveys and Results
          </h1>
          <p className="text-xl text-white/90">
            Student feedback and program outcomes
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-satisfaction-title">
            Student Satisfaction
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            We continuously monitor and evaluate our program through comprehensive student feedback and outcome assessments.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="text-3xl text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">High Satisfaction</h3>
              <p className="text-muted-foreground">
                Student surveys consistently show high satisfaction with program quality
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Excellent Outcomes</h3>
              <p className="text-muted-foreground">
                High percentage of graduates continuing to doctoral studies
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="text-3xl text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Career Success</h3>
              <p className="text-muted-foreground">
                Strong employment rates in research institutions and industry
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-feedback-title">
            Feedback Mechanisms
          </h2>
          <div className="space-y-6">
            <div className="bg-secondary rounded-lg p-6">
              <div className="flex items-center mb-3">
                <TrendingUp className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-xl font-semibold text-foreground">Course Evaluation Surveys</h3>
              </div>
              <p className="text-muted-foreground">
                Regular surveys conducted at the end of each semester to assess teaching quality, course content, and overall student experience.
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="flex items-center mb-3">
                <Users className="w-6 h-6 text-accent mr-3" />
                <h3 className="text-xl font-semibold text-foreground">Graduate Follow-up Studies</h3>
              </div>
              <p className="text-muted-foreground">
                Long-term tracking of graduate outcomes to measure program effectiveness and career progression of alumni.
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <div className="flex items-center mb-3">
                <Building className="w-6 h-6 text-primary mr-3" />
                <h3 className="text-xl font-semibold text-foreground">Employer Feedback</h3>
              </div>
              <p className="text-muted-foreground">
                Regular consultation with research institutions and industry partners to ensure graduates meet market demands.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-metrics-title">
            Program Metrics
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-primary/10 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <p className="text-muted-foreground text-sm">Completion Rate</p>
            </div>
            
            <div className="bg-accent/10 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">88%</div>
              <p className="text-muted-foreground text-sm">PhD Continuation</p>
            </div>
            
            <div className="bg-primary/10 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">92%</div>
              <p className="text-muted-foreground text-sm">Employment Rate</p>
            </div>
            
            <div className="bg-accent/10 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">4.7/5</div>
              <p className="text-muted-foreground text-sm">Student Satisfaction</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Student Feedback Highlights</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <ThumbsUp className="w-4 h-4 text-primary mr-2" />
                  Excellent research opportunities
                </li>
                <li className="flex items-center">
                  <ThumbsUp className="w-4 h-4 text-primary mr-2" />
                  High-quality faculty mentorship
                </li>
                <li className="flex items-center">
                  <ThumbsUp className="w-4 h-4 text-primary mr-2" />
                  International collaboration opportunities
                </li>
                <li className="flex items-center">
                  <ThumbsUp className="w-4 h-4 text-primary mr-2" />
                  State-of-the-art research facilities
                </li>
                <li className="flex items-center">
                  <ThumbsUp className="w-4 h-4 text-primary mr-2" />
                  Strong career preparation
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Alumni Achievements</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• PhD placements at top international universities</li>
                <li>• Research positions at CERN, ESA, and NASA</li>
                <li>• Industry roles in technology and finance</li>
                <li>• Academic careers at prestigious institutions</li>
                <li>• Leadership positions in research organizations</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
