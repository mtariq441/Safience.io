import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, Clock, MapPin, Shield, Lock, Users, Rocket } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="pt-24 pb-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">Contact Our Security Experts</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Ready to enhance your identity management and threat detection capabilities? 
                Our team is here to help you secure your community.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium text-lg">Phone</div>
                        <div className="text-muted-foreground">1-800-SAFIENCE (1-800-723-4362)</div>
                        <div className="text-sm text-muted-foreground mt-1">Available 24/7 for emergencies</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium text-lg">Email</div>
                        <div className="text-muted-foreground">contact@safience.com</div>
                        <div className="text-sm text-muted-foreground mt-1">Response within 2 hours during business hours</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium text-lg">Support Hours</div>
                        <div className="text-muted-foreground">24/7 Emergency Response</div>
                        <div className="text-sm text-muted-foreground mt-1">Business hours: Mon-Fri 8AM-6PM EST</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-white h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium text-lg">Headquarters</div>
                        <div className="text-muted-foreground">Washington, DC Metro Area</div>
                        <div className="text-sm text-muted-foreground mt-1">Serving agencies nationwide</div>
                      </div>
                    </div>
                  </div>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-4">Why Choose Safience?</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex items-center">
                        <Shield className="text-accent mr-3 h-5 w-5" />
                        <div>
                          <div className="font-medium">SOC 2 Type II Certified</div>
                          <div className="text-sm text-muted-foreground">Highest security standards</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Lock className="text-accent mr-3 h-5 w-5" />
                        <div>
                          <div className="font-medium">End-to-end Encryption</div>
                          <div className="text-sm text-muted-foreground">Military-grade data protection</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Users className="text-accent mr-3 h-5 w-5" />
                        <div>
                          <div className="font-medium">Dedicated Support Team</div>
                          <div className="text-sm text-muted-foreground">Law enforcement specialists</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Rocket className="text-accent mr-3 h-5 w-5" />
                        <div>
                          <div className="font-medium">Rapid Deployment</div>
                          <div className="text-sm text-muted-foreground">Up and running in 24-48 hours</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-4">Trusted by 500+ Agencies</h3>
                    <div className="text-sm text-muted-foreground space-y-2">
                      <p>"Safience has transformed how we approach threat assessment. The real-time capabilities have been game-changing for our operations."</p>
                      <p className="font-medium">— Chief Maria Rodriguez, Metro Police Department</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Request a Consultation</h2>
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
