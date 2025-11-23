import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Play, Star, Users, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Chat App',
      description: 'A real-time chat application with features like text messaging, voice/video calls, and file sharing',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      tags: ['Flutter', 'Firebase', 'Real-time', 'Voice/Video Calls'],
      features: ['Text messaging', 'Voice/video calls', 'File sharing', 'Real-time sync'],
      status: 'Completed',
      github: '#',
      demo: 'https://chat-frontend-one-phi.vercel.app/',
      impact: 'Real-time Communication'
    },
    {
      title: 'Photo Organizer',
      description: 'A Python script that intelligently groups photos based on faces using DeepFace and DBSCAN clustering',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop',
      tags: ['Python', 'OpenCV', 'DeepFace', 'DBSCAN', 'Machine Learning'],
      features: ['Face detection', 'Smart clustering', 'Batch processing', 'Web interface'],
      status: 'Completed',
      github: '#',
      demo: 'https://faceapp-client.vercel.app/',
      impact: 'AI-Powered Organization'
    },
    {
      title: 'Previous Year Papers Portal',
      description: 'A web portal for college students to access previous year question papers from various universities',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop',
      tags: ['React', 'Node.js', 'Express', 'Database'],
      features: ['University-wise papers', 'Search functionality', 'Download system', 'User-friendly interface'],
      status: 'Completed',
      github: '#',
      demo: 'https://edu-papers.netlify.app',
      impact: 'Student Resource Hub'
    },
    {
      title: 'Grievance Redressal System',
      description: 'A secure, citizen-first platform to file and track complaints related to roads, food, electricity, and education, aligned with SDG 16',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop',
      tags: ['React', 'Django', 'PostgreSQL', 'SDG 16'],
      features: ['Complaint filing', 'Status tracking', 'Multi-category support', 'Secure platform'],
      status: 'Completed',
      github: '#',
      demo: 'https://grievancehub.netlify.app/',
      impact: 'Citizen Empowerment'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-muted text-foreground';
      case 'In Development': return 'bg-muted text-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 fade-in-up animate">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Featured Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing innovative solutions that bridge technology and real-world problems.
            Each project represents a journey of learning, creativity, and impact.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="project-card overflow-hidden fade-in-up animate"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-image w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4" />
                    <span>{project.impact}</span>
                  </div>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                <p className="text-muted-foreground">{project.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Tech Stack */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Technology Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="tech-item">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Key Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Zap className="h-3 w-3 text-foreground" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button 
                    className="bg-foreground text-background hover:bg-muted hover:text-foreground border border-border flex-1"
                    onClick={() => window.open(project.demo, '_blank')}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                  <Button variant="outline" className="border-foreground text-foreground hover:bg-foreground hover:text-background">
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 fade-in-up animate" style={{ animationDelay: '0.8s' }}>
          <Card className="border border-border p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-foreground">More Projects Coming Soon!</h3>
            <p className="text-muted-foreground mb-6">
              I'm constantly working on new projects and learning new technologies. 
              Check out my GitHub for the latest updates and contributions.
            </p>
            <Button className="bg-foreground text-background hover:bg-muted hover:text-foreground border border-border px-8 py-3">
              <Github className="mr-2 h-5 w-5" />
              View All on GitHub
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;