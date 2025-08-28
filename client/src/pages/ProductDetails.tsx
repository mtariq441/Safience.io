import { useRoute } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, ArrowRight, Shield, Zap, Users, BarChart3, Brain, Eye } from "lucide-react";

const productData = {
  umbra: {
    name: "UMbRA",
    fullName: "Universal Multi-biometric Risk Assessment",
    description: "Advanced identity verification system providing real-time threat assessment and comprehensive background screening for critical security decisions.",
    icon: Shield,
    hero: "Comprehensive Identity Verification & Risk Assessment",
    features: [
      "Real-time identity verification across multiple databases",
      "Multi-source data aggregation from government and private sources", 
      "Advanced risk assessment algorithms with ML-powered scoring",
      "RESTful API integration for seamless system connectivity",
      "Biometric matching with 99.7% accuracy rate",
      "Automated background screening with instant results",
      "Customizable risk scoring based on agency requirements",
      "24/7 monitoring and alerting capabilities"
    ],
    capabilities: [
      {
        title: "Multi-Database Search",
        description: "Simultaneously search across federal, state, and local databases for comprehensive results.",
        icon: BarChart3
      },
      {
        title: "Risk Scoring Engine", 
        description: "AI-powered algorithms assess threat levels based on multiple risk factors.",
        icon: Zap
      },
      {
        title: "Real-time Alerts",
        description: "Instant notifications when new information becomes available about monitored subjects.",
        icon: Shield
      }
    ],
    benefits: [
      "Reduce investigation time by 75%",
      "Increase case closure rates",
      "Minimize false positives with advanced AI",
      "Ensure compliance with federal regulations"
    ],
    useCases: [
      "Background checks for employment screening",
      "Pre-trial risk assessment", 
      "Officer safety during traffic stops",
      "Threat assessment for VIP protection",
      "Immigration and border security"
    ]
  },
  emotive: {
    name: "eMotive",
    fullName: "Emotional Intelligence & Behavioral Analysis Platform",
    description: "Emotional intelligence and behavioral analysis platform that enhances threat detection through psychological profiling and pattern recognition.",
    icon: Brain,
    hero: "Advanced Behavioral Analysis & Emotional Intelligence",
    features: [
      "Behavioral pattern analysis using machine learning",
      "Emotional state assessment through multiple indicators",
      "Predictive threat modeling based on psychological profiles", 
      "Machine learning insights from historical data",
      "Real-time stress and deception detection",
      "Communication pattern analysis",
      "Risk escalation prediction algorithms",
      "Integration with interview and interrogation systems"
    ],
    capabilities: [
      {
        title: "Emotional State Analysis",
        description: "Analyze emotional indicators to assess subject stability and potential risk.",
        icon: Brain
      },
      {
        title: "Behavioral Profiling", 
        description: "Create comprehensive behavioral profiles based on historical patterns.",
        icon: Users
      },
      {
        title: "Predictive Modeling",
        description: "Predict potential threats before they escalate using advanced algorithms.",
        icon: BarChart3
      }
    ],
    benefits: [
      "Early threat detection and prevention",
      "Improved interview and interrogation outcomes",
      "Enhanced officer safety through risk prediction",
      "Better resource allocation based on threat levels"
    ],
    useCases: [
      "Interview and interrogation support",
      "Threat assessment for domestic violence cases",
      "Employee screening for sensitive positions",
      "Behavioral monitoring for probation/parole",
      "Crisis intervention planning"
    ]
  },
  rtis: {
    name: "RTIS/RVIS",
    fullName: "Real-Time Intelligence & Victim Identification System",
    description: "Real-Time Intelligence System and Real-Time Victim Identification System providing instant alerts and comprehensive victim support workflows.",
    icon: Eye,
    hero: "Real-Time Intelligence & Victim Support Platform",
    features: [
      "Real-time monitoring of multiple intelligence feeds",
      "Instant alert system with customizable notification rules",
      "Advanced victim identification tools and databases",
      "Case management integration with existing systems",
      "Geographic tracking and location services",
      "Multi-agency coordination and information sharing",
      "Automated evidence collection and preservation",
      "Victim support workflow automation"
    ],
    capabilities: [
      {
        title: "Real-time Monitoring",
        description: "Continuous monitoring of intelligence feeds for immediate threat detection.",
        icon: Eye
      },
      {
        title: "Victim Identification", 
        description: "Advanced tools for rapid victim identification and support coordination.",
        icon: Users
      },
      {
        title: "Intelligence Sharing",
        description: "Secure multi-agency information sharing and collaboration platform.",
        icon: Shield
      }
    ],
    benefits: [
      "Faster response times to critical incidents",
      "Improved victim identification and support",
      "Enhanced inter-agency collaboration",
      "Real-time situational awareness"
    ],
    useCases: [
      "Human trafficking investigation",
      "Missing persons cases",
      "Child exploitation investigations",
      "Multi-agency task force operations",
      "Emergency response coordination"
    ]
  }
};

export default function ProductDetails() {
  const [, params] = useRoute("/products/:product");
  const productId = params?.product;
  
  if (!productId || !productData[productId as keyof typeof productData]) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <section className="pt-24 pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground">The requested product could not be found.</p>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const product = productData[productId as keyof typeof productData];
  const IconComponent = product.icon;

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-20 hero-gradient">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge className="mb-6 bg-white/20 text-white border-white/30" data-testid={`badge-${productId}`}>
              {product.name}
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {product.hero}
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-3xl mx-auto">
              {product.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-gray-50 font-semibold"
                data-testid={`button-request-demo-${productId}`}
              >
                Request Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary"
                data-testid={`button-start-trial-${productId}`}
              >
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Key Capabilities</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover what makes {product.name} the trusted choice for law enforcement agencies nationwide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {product.capabilities.map((capability, index) => {
              const CapIcon = capability.icon;
              return (
                <Card key={index} className="hover-lift">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                      <CapIcon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{capability.title}</h3>
                    <p className="text-muted-foreground">{capability.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Features */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Complete Feature Set</h2>
              <div className="space-y-4">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="text-accent mt-1 h-5 w-5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Key Benefits</h2>
              <Card className="mb-8">
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {product.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                        <span className="font-medium">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <h3 className="text-xl font-bold mb-4">Common Use Cases</h3>
              <div className="space-y-2">
                {product.useCases.map((useCase, index) => (
                  <div key={index} className="text-muted-foreground text-sm">
                    • {useCase}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-primary to-accent text-white">
            <CardContent className="p-12 text-center">
              <IconComponent className="h-16 w-16 mx-auto mb-6 text-white/90" />
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started with {product.name}?</h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Join hundreds of law enforcement agencies already using {product.name} to protect their communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-gray-50 font-semibold"
                  data-testid={`button-contact-sales-${productId}`}
                >
                  Contact Sales
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary"
                  data-testid={`button-view-demo-${productId}`}
                >
                  View Demo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
