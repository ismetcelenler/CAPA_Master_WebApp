import { Card } from "@/components/ui/card";

export default function WhatYouLearn() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-primary-foreground mb-4" data-testid="text-page-title">
            What do You Learn?
          </h1>
          <p className="text-xl text-primary-foreground/90">
            Comprehensive curriculum and competencies
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Basic Competencies */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-basic-competencies">
            Basic Competencies
          </h2>
          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">CB6 - Knowledge Foundation</p>
              <p className="text-muted-foreground">Possess and understand knowledge that provides a basis or opportunity to be original in the development and/or application of ideas, often in a research context.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">CB7 - Applied Knowledge</p>
              <p className="text-muted-foreground">Know how to apply acquired knowledge and problem-solving capacity in new or little-known environments within broader (or multidisciplinary) contexts related to their area of study.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">CB8 - Critical Judgment</p>
              <p className="text-muted-foreground">Able to integrate knowledge and face the complexity of formulating judgments from information that includes reflections on social and ethical responsibilities linked to the application of their knowledge and judgments.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">CB9 - Communication Skills</p>
              <p className="text-muted-foreground">Know how to communicate conclusions and knowledge to specialized and non-specialized audiences in a clear and unambiguous way.</p>
            </div>
            
            <div className="border-l-4 border-primary pl-4">
              <p className="font-semibold text-foreground">CB10 - Autonomous Learning</p>
              <p className="text-muted-foreground">Possess learning skills that allow them to continue studying in a way that will have to be largely self-directed or autonomous.</p>
            </div>
          </div>
        </Card>

        {/* General Competencies */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-general-competencies">
            General Competencies
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-secondary rounded-lg p-4">
              <p className="font-semibold text-foreground mb-2">CG01 - Scientific Training</p>
              <p className="text-muted-foreground text-sm">Acquire a high degree of scientific and technical training that allows them to contribute to the development of science and technology.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-4">
              <p className="font-semibold text-foreground mb-2">CG02 - Technical Analysis</p>
              <p className="text-muted-foreground text-sm">Understand scientific-technical reports and articles, assess their relevance and synthesize their content.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-4">
              <p className="font-semibold text-foreground mb-2">CG03 - Scientific Writing</p>
              <p className="text-muted-foreground text-sm">Write rigorously all types of scientific and technical documents.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-4">
              <p className="font-semibold text-foreground mb-2">CG04 - Problem Solving</p>
              <p className="text-muted-foreground text-sm">Pose and solve complex problems in a creative and rigorous way, applying their knowledge to other fields.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-4">
              <p className="font-semibold text-foreground mb-2">CG05 - Work Organization</p>
              <p className="text-muted-foreground text-sm">Organize, plan and carry out scientific-technical work autonomously.</p>
            </div>
            
            <div className="bg-secondary rounded-lg p-4">
              <p className="font-semibold text-foreground mb-2">CG06 - ICT Skills</p>
              <p className="text-muted-foreground text-sm">Acquire skills in the use of Information and Communication Technologies (ICTs) to express, communicate and disseminate ideas and results.</p>
            </div>
          </div>
        </Card>

        {/* Transversal Competencies */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-transversal-competencies">
            Transversal Competencies
          </h2>
          <div className="space-y-4">
            <div className="border-l-4 border-accent pl-4">
              <p className="font-semibold text-foreground">CT01 - Information Management</p>
              <p className="text-muted-foreground">Learn to search and manage information: bibliographic resources, databases and other digital resources.</p>
            </div>
            
            <div className="border-l-4 border-accent pl-4">
              <p className="font-semibold text-foreground">CT02 - Teamwork</p>
              <p className="text-muted-foreground">Know how to integrate and work in work teams: plan and distribute tasks, take initiatives, assume responsibilities, or participate in debates, collaborating actively in common objectives.</p>
            </div>
            
            <div className="border-l-4 border-accent pl-4">
              <p className="font-semibold text-foreground">CT03 - Social and Ethical Responsibility</p>
              <p className="text-muted-foreground">Be able to develop their professional activity with social and ethical responsibility, following principles of universal character based on the value of the person, fundamental rights, equal opportunities and the values of a culture of peace and democratic values.</p>
            </div>
          </div>
        </Card>

        {/* Specific Competencies */}
        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-specific-competencies">
            Specific Competencies
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">1</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE01 - Doctoral Preparation</p>
                <p className="text-muted-foreground">Able to initiate a Doctoral Thesis in the fields of Cosmology, Astrophysics, Particles and Astroparticles.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">2</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE02 - Research Integration</p>
                <p className="text-muted-foreground">Able to integrate as qualified researchers or technicians in research teams in the fields of Cosmology, Astrophysics, Particles and Astroparticles.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">3</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE03 - Computer Modeling</p>
                <p className="text-muted-foreground">Learn to use computer modeling, simulation and data analysis techniques and tools most common in the fields of the Degree.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">4</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE04 - Data Analysis</p>
                <p className="text-muted-foreground">Know how to analyze, treat and interpret experimental data obtained in experiments in the fields of the Degree.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">5</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE05 - Theoretical Development</p>
                <p className="text-muted-foreground">Able to face problems and theoretical developments in the fields of the Degree.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">6</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE06 - Experimental Methods</p>
                <p className="text-muted-foreground">Learn to handle the instruments and experimental methods used in the field of the Degree.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">7</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE07 - Software Development</p>
                <p className="text-muted-foreground">Able to develop and work collaboratively on software projects related to the theme of the Degree.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm font-bold">8</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">CE08 - Research Specialization</p>
                <p className="text-muted-foreground">Able to delve into a research topic and know the most recent advances and current research lines in the fields of Cosmology, Astrophysics, Particles and Astroparticles.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
