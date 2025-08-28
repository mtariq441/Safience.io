import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import StatsWidget from "@/components/StatsWidget";
import ProductCard from "@/components/ProductCard";
import BlogCard from "@/components/BlogCard";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { usePartnerStats } from "@/hooks/useStats";
import { api } from "@/lib/api";
import { Link } from "wouter";
import { MapPin, Users, Shield, Clock, Lock, Rocket, Phone, Mail } from "lucide-react";

const products = [
  {
    id: "umbra",
    name: "UMbRA",
    description: "Advanced identity verification system providing real-time threat assessment and comprehensive background screening for critical security decisions.",
    icon: "fas fa-user-shield",
    features: [
      "Real-time identity verification",
      "Multi-source data aggregation", 
      "Risk assessment algorithms",
      "API integration ready"
    ],
    gradient: "bg-gradient-to-br from-primary to-blue-600",
    buttonColor: "bg-primary hover:bg-primary/90"
  },
  {
    id: "emotive",
    name: "eMotive", 
    description: "Emotional intelligence and behavioral analysis platform that enhances threat detection through psychological profiling and pattern recognition.",
    icon: "fas fa-brain",
    features: [
      "Behavioral pattern analysis",
      "Emotional state assessment",
      "Predictive threat modeling", 
      "Machine learning insights"
    ],
    gradient: "bg-gradient-to-br from-accent to-green-600",
    buttonColor: "bg-accent hover:bg-accent/90"
  },
  {
    id: "rtis",
    name: "RTIS/RVIS",
    description: "Real-Time Intelligence System and Real-Time Victim Identification System providing instant alerts and comprehensive victim support workflows.",
    icon: "fas fa-eye",
    features: [
      "Real-time monitoring",
      "Instant alert system",
      "Victim identification tools",
      "Case management integration"
    ],
    gradient: "bg-gradient-to-br from-purple-600 to-pink-600", 
    buttonColor: "bg-purple-600 hover:bg-purple-700"
  }
];

export default function Home() {
  const { data: partnerStats } = usePartnerStats();
  const { data: blogPosts } = useQuery({
    queryKey: ['/api/blog'],
    queryFn: () => api.blog.getAll(3),
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <HeroSection />

      {/* Real-time Stats Dashboard */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-purple-50/30 to-pink-50/30"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 fade-in">
            <div className="inline-flex items-center px-4 py-2 mb-6 glass-card rounded-full">
              <span className="text-sm font-semibold text-muted-foreground">⚡ Live Data Updates</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-gradient">Real-Time Crime Intelligence</h2>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Access live crime statistics, threat assessments, and victim data to make informed decisions 
              and protect your community.
            </p>
          </div>

          <div className="mb-16">
            <StatsWidget />
          </div>

          {/* Interactive Map Placeholder */}
          <div className="floating-card p-12">
            <h3 className="text-3xl font-bold mb-8 text-center">Geographic Threat Distribution</h3>
            <div className="bg-gradient-to-br from-blue-100/50 via-purple-100/50 to-pink-100/50 rounded-3xl h-[500px] flex items-center justify-center border border-white/30 backdrop-blur-sm">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 glass-card rounded-full flex items-center justify-center">
                  <MapPin className="h-12 w-12 text-primary" />
                </div>
                <p className="text-2xl font-semibold text-muted-foreground mb-2">Interactive Crime Statistics Map</p>
                <p className="text-lg text-muted-foreground">Real-time visualization of threats by jurisdiction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section id="products" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/20 via-pink-50/20 to-blue-50/20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 fade-in">
            <div className="inline-flex items-center px-4 py-2 mb-6 glass-card rounded-full">
              <span className="text-sm font-semibold text-muted-foreground">🛡️ Enterprise Solutions</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-gradient">Our Solutions</h2>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Comprehensive identity management tools designed for law enforcement professionals 
              and family safety advocates.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Partners/Jurisdictions */}
      <section id="solutions" className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Trusted by Law Enforcement Nationwide</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join hundreds of agencies and jurisdictions already using Safience to protect their communities.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Interactive Map Placeholder */}
            <Card className="glass-card">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg h-96 flex items-center justify-center border-2 border-dashed border-border">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-muted-foreground mb-4 mx-auto" />
                    <p className="text-lg font-medium text-muted-foreground">Interactive Partners Map</p>
                    <p className="text-sm text-muted-foreground">Click to explore partner jurisdictions</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Partner Information */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">State Partners</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-primary" data-testid="stat-partner-states">
                        {partnerStats?.states || 47}
                      </div>
                      <div className="text-sm text-muted-foreground">States</div>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold text-accent" data-testid="stat-partner-counties">
                        {partnerStats?.counties || 1247}
                      </div>
                      <div className="text-sm text-muted-foreground">Counties</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4">Agency Types</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Police Departments</span>
                      <span className="text-sm font-medium" data-testid="stat-agencies-police">
                        {partnerStats?.agencies?.police || 284}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Sheriff's Offices</span>
                      <span className="text-sm font-medium" data-testid="stat-agencies-sheriff">
                        {partnerStats?.agencies?.sheriff || 156}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Federal Agencies</span>
                      <span className="text-sm font-medium" data-testid="stat-agencies-federal">
                        {partnerStats?.agencies?.federal || 23}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Task Forces</span>
                      <span className="text-sm font-medium" data-testid="stat-agencies-taskforce">
                        {partnerStats?.agencies?.taskforce || 67}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button className="w-full" data-testid="button-become-partner">
                Become a Partner
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section id="blog" className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Latest Insights</h2>
              <p className="text-xl text-muted-foreground">
                Stay informed with industry trends, case studies, and best practices.
              </p>
            </div>
            <Link href="/blog">
              <Button 
                variant="outline" 
                className="hidden sm:block"
                data-testid="button-view-all-posts"
              >
                View All Posts
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts?.map((post: any) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          <div className="text-center mt-12 sm:hidden">
            <Link href="/blog">
              <Button variant="outline" data-testid="mobile-button-view-all-posts">
                View All Posts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact/Sales Form */}
      <section id="contact" className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Secure Your Community?</h2>
              <p className="text-xl text-muted-foreground">
                Connect with our security experts to learn how Safience can enhance your 
                identity management and threat detection capabilities.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <Phone className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">Phone</div>
                        <div className="text-muted-foreground">1-800-SAFIENCE</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                        <Mail className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">Email</div>
                        <div className="text-muted-foreground">contact@safience.com</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                        <Clock className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">Support Hours</div>
                        <div className="text-muted-foreground">24/7 Emergency Response</div>
                      </div>
                    </div>
                  </div>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-bold mb-4">Why Choose Safience?</h4>
                    <ul className="space-y-3">
                      <li className="flex items-center">
                        <Shield className="text-accent mr-3 h-4 w-4" />
                        <span className="text-sm">SOC 2 Type II Certified</span>
                      </li>
                      <li className="flex items-center">
                        <Lock className="text-accent mr-3 h-4 w-4" />
                        <span className="text-sm">End-to-end encryption</span>
                      </li>
                      <li className="flex items-center">
                        <Users className="text-accent mr-3 h-4 w-4" />
                        <span className="text-sm">Dedicated support team</span>
                      </li>
                      <li className="flex items-center">
                        <Rocket className="text-accent mr-3 h-4 w-4" />
                        <span className="text-sm">Rapid deployment</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card>
                <CardContent className="p-8">
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
