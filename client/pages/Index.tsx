import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import {
  Video,
  Zap,
  Users,
  FileText,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-blue-50 dark:to-slate-900">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Master Your Next Interview with
              <span className="text-primary block mt-2">AI-Powered Coaching</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Get personalized interview preparation and resume optimization for your dream role. Our AI learns your target company's culture and interview style to give you real-time feedback.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/interview">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Start Live Interview
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/resume">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  Tailor Your Resume
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Users Trained</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-primary">95%</p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Companies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Two Powerful Tools for Interview Success
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Eliminate culture fit concerns and stand out with targeted preparation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Live Interview Feature Card */}
          <Link
            to="/interview"
            className="group cursor-pointer animate-slide-up"
          >
            <div className="bg-card border border-border rounded-xl p-8 hover:border-primary transition-all h-full hover:shadow-lg hover:shadow-primary/10">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition">
                <Video className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-4">
                Live Mock Interview
              </h3>

              <p className="text-muted-foreground mb-8">
                Experience real-time AI-powered interviews tailored to your target company's culture and interview style.
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Real-time AI feedback during the interview
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Video upload & analysis for progress tracking
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Company-specific coaching on culture & values
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Personalized improvement suggestions
                  </span>
                </li>
              </ul>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Start Interview Practice
              </Button>
            </div>
          </Link>

          {/* Resume Tailor Feature Card */}
          <Link to="/resume" className="group cursor-pointer animate-slide-up">
            <div className="bg-card border border-border rounded-xl p-8 hover:border-primary transition-all h-full hover:shadow-lg hover:shadow-primary/10">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition">
                <FileText className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-4">
                Resume Tailor
              </h3>

              <p className="text-muted-foreground mb-8">
                Optimize your resume for specific job roles with AI-powered analysis and recommendations.
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Intelligent resume scanning & analysis
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Job-role specific improvement suggestions
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    Highlight key skills & achievements
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">
                    ATS-optimized formatting recommendations
                  </span>
                </li>
              </ul>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Analyze Your Resume
              </Button>
            </div>
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-blue-50 dark:bg-slate-900/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <Zap className="w-10 h-10 text-primary mx-auto mb-4" />
              <h4 className="font-semibold text-foreground mb-2">
                Instant Feedback
              </h4>
              <p className="text-sm text-muted-foreground">
                Get real-time AI feedback as you practice
              </p>
            </div>
            <div className="text-center">
              <Users className="w-10 h-10 text-primary mx-auto mb-4" />
              <h4 className="font-semibold text-foreground mb-2">
                Company Culture
              </h4>
              <p className="text-sm text-muted-foreground">
                Train on your target company's values
              </p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-10 h-10 text-primary mx-auto mb-4" />
              <h4 className="font-semibold text-foreground mb-2">
                Track Progress
              </h4>
              <p className="text-sm text-muted-foreground">
                Monitor your improvement over time
              </p>
            </div>
            <div className="text-center">
              <FileText className="w-10 h-10 text-primary mx-auto mb-4" />
              <h4 className="font-semibold text-foreground mb-2">
                Resume Ready
              </h4>
              <p className="text-sm text-muted-foreground">
                Get ATS-optimized resume suggestions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 p-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of successful candidates who've used InterviewPro to master their interviews and secure their ideal roles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/interview">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Start Free Practice
              </Button>
            </Link>
            <Link to="/resume">
              <Button size="lg" variant="outline">
                Optimize Resume
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
