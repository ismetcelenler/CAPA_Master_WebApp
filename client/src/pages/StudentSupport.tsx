import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Book, Users, Building, Briefcase } from "lucide-react";

export default function StudentSupport() {
  return (
    <div>
      <div className="bg-gradient-to-r from-primary to-primary/80 py-16">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-4xl font-bold text-primary-foreground mb-4" data-testid="text-page-title">
            Student Support
          </h1>
          <p className="text-xl text-primary-foreground/90">
            Comprehensive support services for academic success
          </p>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Academic Guidance */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-academic-title">
            Academic Orientation and Support
          </h2>
          <div className="space-y-6">
            <div className="bg-secondary rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Course Coordinator</h3>
              <p className="text-muted-foreground">
                The course coordinator is the key figure for any query, clarification or problem that may arise during the academic year. The coordinator is in regular contact with the students and their representatives and provides support and set up the necessary actions to support the student's learning process.
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Individual Lecturer-Tutor</h3>
              <p className="text-muted-foreground">
                Each student is assigned an individual lecturer-tutor, who will be responsible for offering academic advice on aspects related to the student's integration and adaptation to the work expected to be completed in each degree. The academic tutor will also provide advice on the most suitable academic options as well as guidance on personal or professional academic interests.
              </p>
            </div>
          </div>
        </Card>

        {/* Language Center */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-language-title">
            Language Support
          </h2>
          <p className="text-muted-foreground mb-6">
            The University of Zaragoza has a <Button variant="link" asChild className="p-0 h-auto text-primary">
              <a href="http://culm.unizar.es/" data-testid="link-language-center">University Centre for Modern Languages</a>
            </Button> where international languages classes are offered.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Available Languages</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• German</li>
                <li>• Arabic</li>
                <li>• French</li>
                <li>• Modern Greek</li>
                <li>• English</li>
                <li>• Italian</li>
                <li>• Portuguese</li>
                <li>• Russian</li>
                <li>• Chinese</li>
                <li>• Japanese</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-foreground mb-3">Course Types</h3>
              <ul className="text-muted-foreground space-y-1">
                <li>• Year-long General & Specific Courses</li>
                <li>• Intensive Summer Courses (July & September)</li>
                <li>• Single-term Self-Study & Conversation Courses</li>
                <li>• English, French & German specializations</li>
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <Button variant="outline" asChild data-testid="button-summer-courses">
              <a href="https://cursosextraordinarios.unizar.es/" className="inline-flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                Summer Courses
              </a>
            </Button>
          </div>
        </Card>

        {/* Libraries and Study Resources */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-libraries-title">
            Libraries & Study Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Book className="text-2xl text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">4,803 Reading Seats</h3>
              <p className="text-muted-foreground text-sm">Across libraries and study rooms</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="text-2xl text-white" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">22 Libraries</h3>
              <p className="text-muted-foreground text-sm">Main library plus 21 in various centers</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-2xl text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">1M+ Books</h3>
              <p className="text-muted-foreground text-sm">Plus 33,500 different journals</p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-secondary rounded-lg">
            <p className="text-muted-foreground">
              Library staff supports first-year students with an online course on Information and ICT skills, plus other training courses on information skills at various levels, including the Guide to Tools and Guidelines for preparing the undergraduate/master's dissertation.
            </p>
          </div>

          <div className="mt-6 space-x-4">
            <Button variant="outline" asChild data-testid="button-libraries">
              <a href="http://biblioteca.unizar.es/" className="inline-flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                Libraries
              </a>
            </Button>
            <Button variant="outline" asChild data-testid="button-study-rooms">
              <a href="http://www.unizar.es/salas-de-estudio" className="inline-flex items-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                Study Rooms
              </a>
            </Button>
          </div>
        </Card>

        {/* Career Services */}
        <Card className="p-8 mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-career-title">
            Career Services
          </h2>
          <div className="space-y-6">
            <div className="bg-secondary rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">UNIVERSA - Guidance and Employment Office</h3>
              <p className="text-muted-foreground">
                The main goal of this University Employment Observatory is to provide specific information, guidance and training to facilitate professional integration among university students, in addition to overseeing voluntary work placement for final year students. Courses are offered to both students and recent graduates to improve their training in professional skills, job seeking strategies, etc.
              </p>
            </div>
            
            <div className="bg-secondary rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Job Fair (EMPZAR)</h3>
              <p className="text-muted-foreground">
                Annual event providing students with the possibility to contact directly with companies, gain first-hand knowledge of the labour market demand, get advice on how to prepare a CV, and more.
              </p>
            </div>
          </div>
        </Card>

        {/* Additional Services */}
        <Card className="p-8">
          <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="text-additional-title">
            Additional Support Services
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Accommodation & Living</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• University Halls of Residence</li>
                <li>• Private accommodation assistance</li>
                <li>• Zaragoza Council programs for students</li>
                <li>• Pedro Cerbuna University Hall (250 rooms)</li>
                <li>• Santa Isabel CMU (192 rooms)</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Counselling & Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Four free and anonymous counselling services</li>
                <li>• Academic, legal, sexual and psychological advice</li>
                <li>• Student Diversity Office (OUAD)</li>
                <li>• International Relations Office support</li>
                <li>• University Information & Appeals Centre</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <h3 className="text-xl font-semibold text-foreground mb-4">IT & Campus Services</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Information and Communications Service</h4>
                <p className="text-muted-foreground text-sm mb-4">All computers on campus are connected to the Internet. WiFi is available in all the buildings. Any student may use the University of Zaragoza IT services.</p>
                <Button variant="outline" asChild data-testid="button-it-services">
                  <a href="http://sicuz.unizar.es/" className="inline-flex items-center text-sm">
                    <ExternalLink className="w-3 h-3 mr-2" />
                    IT Services
                  </a>
                </Button>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">Vehicle Management</h4>
                <p className="text-muted-foreground text-sm mb-4">A permit is required so that a member of the university community can park their vehicles in the car parks available in the different campuses.</p>
                <Button variant="outline" asChild data-testid="button-parking">
                  <a href="http://www.unizar.es/trafico/" className="inline-flex items-center text-sm">
                    <ExternalLink className="w-3 h-3 mr-2" />
                    Vehicle Management
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
