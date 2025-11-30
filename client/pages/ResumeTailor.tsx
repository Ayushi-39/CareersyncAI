import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Upload,
  FileText,
  Zap,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Download,
} from "lucide-react";

interface Suggestion {
  type: "improvement" | "strength" | "warning";
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
}

const JOB_ROLES = [
  { id: "frontend", name: "Frontend Engineer" },
  { id: "backend", name: "Backend Engineer" },
  { id: "fullstack", name: "Full Stack Engineer" },
  { id: "product", name: "Product Manager" },
  { id: "designer", name: "UX/UI Designer" },
  { id: "data", name: "Data Scientist" },
];

const SAMPLE_SUGGESTIONS: Suggestion[] = [
  {
    type: "improvement",
    title: "Add Quantifiable Metrics",
    description:
      "Include specific numbers for your achievements. Instead of 'improved performance,' try 'improved performance by 40%'.",
    impact: "high",
  },
  {
    type: "strength",
    title: "Strong Technical Skills Section",
    description:
      "Your technical skills are well-organized and relevant to the role. This is a strength!",
    impact: "high",
  },
  {
    type: "improvement",
    title: "Expand on Leadership Experience",
    description:
      "Add more details about how you led teams or projects. This is valuable for senior roles.",
    impact: "medium",
  },
  {
    type: "warning",
    title: "Outdated Technologies Listed",
    description:
      "Consider removing or updating technologies that are less relevant to modern positions.",
    impact: "medium",
  },
  {
    type: "improvement",
    title: "Use Action Verbs",
    description:
      "Start bullet points with strong action verbs like 'Spearheaded', 'Architected', or 'Optimized' instead of generic ones.",
    impact: "low",
  },
];

export default function ResumeTailor() {
  const [selectedRole, setSelectedRole] = useState(JOB_ROLES[0]);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [overallScore, setOverallScore] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setResumeUploaded(true);
      setIsAnalyzing(true);

      // Simulate analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisComplete(true);
        setOverallScore(78);
      }, 2000);
    }
  };

  const handleRoleChange = (roleId: string) => {
    const role = JOB_ROLES.find((r) => r.id === roleId);
    if (role) {
      setSelectedRole(role);
      setAnalysisComplete(false);
      setOverallScore(0);
    }
  };

  const handleReset = () => {
    setResumeUploaded(false);
    setAnalysisComplete(false);
    setIsAnalyzing(false);
    setOverallScore(0);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">
            Resume Tailor
          </h1>
          <p className="text-lg text-muted-foreground">
            Get AI-powered recommendations to optimize your resume for specific job roles
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Job Role Selection */}
            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Target Job Role
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {JOB_ROLES.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleChange(role.id)}
                    disabled={isAnalyzing}
                    className={`p-4 rounded-lg border-2 transition font-medium text-sm text-center disabled:opacity-50 ${
                      selectedRole.id === role.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-foreground hover:border-primary/50"
                    }`}
                  >
                    {role.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Section */}
            <div className="bg-card border border-border rounded-xl p-8 mb-6">
              {!resumeUploaded ? (
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-6">
                    Upload Your Resume
                  </h3>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition cursor-pointer">
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="resume-upload"
                    />
                    <label
                      htmlFor="resume-upload"
                      className="cursor-pointer flex flex-col items-center"
                    >
                      <Upload className="w-12 h-12 text-muted-foreground/40 mb-4" />
                      <p className="text-lg font-semibold text-foreground mb-2">
                        Drop your resume here
                      </p>
                      <p className="text-sm text-muted-foreground">
                        or click to select a file (PDF, DOC, DOCX)
                      </p>
                    </label>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    Your resume is processed locally and never stored on our servers.
                  </p>
                </div>
              ) : isAnalyzing ? (
                <div className="text-center py-12">
                  <div className="inline-block">
                    <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
                  </div>
                  <p className="text-lg font-semibold text-foreground mb-2">
                    Analyzing your resume...
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Our AI is reviewing your resume for the {selectedRole.name} role
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <FileText className="w-8 h-8 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">
                          Your Resume
                        </p>
                        <p className="text-sm text-muted-foreground">
                          resume.pdf
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleReset}
                    >
                      Change
                    </Button>
                  </div>

                  {/* Overall Score */}
                  <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-6 border border-primary/20 mb-6">
                    <p className="text-sm font-semibold text-muted-foreground mb-3">
                      RESUME SCORE FOR {selectedRole.name.toUpperCase()}
                    </p>
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <div className="text-5xl font-bold text-primary mb-3">
                          {overallScore}
                        </div>
                        <div className="w-full bg-border rounded-full h-3">
                          <div
                            className="bg-primary h-3 rounded-full transition-all"
                            style={{ width: `${overallScore}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground mb-2">
                          Good Match
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {overallScore > 80
                            ? "Excellent alignment"
                            : "Room for improvement"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Suggestions */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  AI Recommendations
                </h3>

                {!analysisComplete ? (
                  <div className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      Upload and analyze your resume to see personalized recommendations
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                    {SAMPLE_SUGGESTIONS.map((suggestion, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border ${
                          suggestion.type === "improvement"
                            ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900/50"
                            : suggestion.type === "warning"
                              ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/50"
                              : "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/50"
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 mt-0.5">
                            {suggestion.type === "strength" ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                            ) : suggestion.type === "warning" ? (
                              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                            ) : (
                              <TrendingUp className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold text-sm text-foreground">
                                {suggestion.title}
                              </p>
                              <span
                                className={`text-xs font-semibold px-2 py-0.5 rounded whitespace-nowrap ${
                                  suggestion.impact === "high"
                                    ? "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300"
                                    : suggestion.impact === "medium"
                                      ? "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300"
                                      : "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
                                }`}
                              >
                                {suggestion.impact.charAt(0).toUpperCase() +
                                  suggestion.impact.slice(1)}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {suggestion.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {analysisComplete && (
                <Button
                  className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
