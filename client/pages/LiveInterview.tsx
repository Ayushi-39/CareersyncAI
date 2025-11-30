import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Video,
  Upload,
  Play,
  RotateCcw,
  Settings,
  MessageSquare,
  Zap,
  CheckCircle2,
} from "lucide-react";

interface Feedback {
  category: string;
  score: number;
  comment: string;
}

const COMPANIES = [
  { id: "google", name: "Google", culture: "Innovation & Tech Excellence" },
  { id: "meta", name: "Meta", culture: "Move Fast & Break Things" },
  { id: "apple", name: "Apple", culture: "Design & User Experience" },
  { id: "amazon", name: "Amazon", culture: "Customer Obsession" },
  { id: "microsoft", name: "Microsoft", culture: "Growth Mindset" },
];

const QUESTIONS = [
  "Tell me about a time you had to learn something new quickly?",
  "Describe a challenging project and how you overcame obstacles.",
  "How do you handle disagreement with team members?",
  "What attracted you to our company?",
  "Where do you see yourself in 5 years?",
];

const SAMPLE_FEEDBACK: Feedback[] = [
  {
    category: "Eye Contact",
    score: 85,
    comment:
      "Good engagement with the camera. Try to maintain consistent eye contact throughout.",
  },
  {
    category: "Clarity",
    score: 78,
    comment:
      "Clear articulation but some filler words detected. Practice removing 'um' and 'uh'.",
  },
  {
    category: "Confidence",
    score: 82,
    comment: "Strong confidence shown. Speak a bit slower for better impact.",
  },
  {
    category: "Company Fit",
    score: 88,
    comment:
      "Excellent alignment with company values. Strong understanding of Google's culture.",
  },
];

export default function LiveInterview() {
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [responses, setResponses] = useState<string[]>([]);

  const handleStartInterview = () => {
    setIsRecording(true);
  };

  const handleStopInterview = () => {
    setIsRecording(false);
    setShowFeedback(true);
    setResponses([...responses, `Response to question ${currentQuestion + 1}`]);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowFeedback(false);
    }
  };

  const handleResetInterview = () => {
    setCurrentQuestion(0);
    setShowFeedback(false);
    setIsRecording(false);
    setResponses([]);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">
            Live Mock Interview
          </h1>
          <p className="text-lg text-muted-foreground">
            Practice with AI-powered real-time feedback tailored to your target company
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Interview Section */}
          <div className="lg:col-span-2">
            {/* Company Selection */}
            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Select Target Company
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {COMPANIES.map((company) => (
                  <button
                    key={company.id}
                    onClick={() => {
                      setSelectedCompany(company);
                      handleResetInterview();
                    }}
                    className={`p-4 rounded-lg border-2 transition font-medium text-sm text-center ${
                      selectedCompany.id === company.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-foreground hover:border-primary/50"
                    }`}
                  >
                    {company.name}
                  </button>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">
                    {selectedCompany.name} Culture:
                  </span>{" "}
                  {selectedCompany.culture}
                </p>
              </div>
            </div>

            {/* Video Recording Area */}
            <div className="bg-card border border-border rounded-xl p-8 mb-6">
              <div className="bg-slate-900 rounded-lg aspect-video mb-6 flex items-center justify-center relative overflow-hidden">
                {isRecording ? (
                  <div className="text-center w-full">
                    <div className="w-20 h-20 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                    <p className="text-white font-semibold">Recording in progress...</p>
                    <p className="text-red-400 text-sm mt-2">
                      Answer the question clearly and naturally
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Video className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-300 font-medium">
                      Camera feed will appear here
                    </p>
                    <p className="text-slate-400 text-sm mt-2">
                      Make sure your webcam is enabled
                    </p>
                  </div>
                )}
              </div>

              {/* Current Question */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-6 border border-primary/20">
                <p className="text-sm font-semibold text-primary mb-2">
                  Question {currentQuestion + 1} of {QUESTIONS.length}
                </p>
                <p className="text-lg font-semibold text-foreground">
                  {QUESTIONS[currentQuestion]}
                </p>
              </div>

              {/* Controls */}
              <div className="flex gap-3 flex-wrap">
                {!isRecording ? (
                  <Button
                    onClick={handleStartInterview}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Recording
                  </Button>
                ) : (
                  <Button
                    onClick={handleStopInterview}
                    variant="destructive"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Stop Recording
                  </Button>
                )}

                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Video
                </Button>

                <Button
                  variant="outline"
                  onClick={handleResetInterview}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>

                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>

            {/* Navigation */}
            {showFeedback && currentQuestion < QUESTIONS.length - 1 && (
              <Button
                onClick={handleNextQuestion}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Next Question
              </Button>
            )}
          </div>

          {/* Sidebar - Feedback */}
          <div className="lg:col-span-1">
            {/* Interview Stats */}
            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Real-Time Feedback
              </h3>

              {!showFeedback ? (
                <div className="text-center py-8">
                  <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">
                    Start recording to get real-time AI feedback
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {SAMPLE_FEEDBACK.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-primary/20"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-foreground text-sm">
                          {item.category}
                        </p>
                        <span className="text-primary font-bold">
                          {item.score}%
                        </span>
                      </div>
                      <div className="w-full bg-border rounded-full h-2 mb-3">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${item.score}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {item.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Progress */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Progress
              </h3>
              <div className="space-y-3">
                {QUESTIONS.map((_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        idx < responses.length
                          ? "bg-primary text-primary-foreground"
                          : idx === currentQuestion
                            ? "border-2 border-primary"
                            : "bg-muted"
                      }`}
                    >
                      {idx < responses.length ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <span className="text-xs font-semibold">{idx + 1}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        Question {idx + 1}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {idx < responses.length ? "Completed" : "Pending"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
