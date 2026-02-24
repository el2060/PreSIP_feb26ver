import { useState } from 'react';
import { ArrowLeft, Send, CheckCircle, AlertCircle, RefreshCw, FileText } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { geminiService, PlanningFeedback } from '../services/gemini';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

export const Planning = ({ onBack }: { onBack: () => void }) => {
  const [activityIdea, setActivityIdea] = useState('');
  const [language, setLanguage] = useState<'English' | 'Mandarin'>('Mandarin');
  const [feedback, setFeedback] = useState<PlanningFeedback | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!activityIdea.trim()) return;
    setLoading(true);
    try {
      const data = await geminiService.evaluatePlanning(activityIdea, language);
      setFeedback(data);
    } catch (error) {
      console.error("Failed to evaluate planning", error);
      alert("Failed to evaluate planning. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setActivityIdea('');
    setFeedback(null);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="text-2xl font-bold">Activity Planning</h2>
      </div>

      <AnimatePresence mode="wait">
        {!feedback ? (
          <motion.div 
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <Card>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Describe Your Activity</h3>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  {['English', 'Mandarin'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang as 'English' | 'Mandarin')}
                      className={`px-3 py-1 text-sm font-medium rounded-md transition-all ${
                        language === lang 
                          ? 'bg-white text-niec-text shadow-sm' 
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-sm text-niec-text/60 mb-6">
                Describe the activity you plan to conduct. Include the target age group, learning objectives, materials needed, and the steps involved.
              </p>
              
              <textarea
                value={activityIdea}
                onChange={(e) => setActivityIdea(e.target.value)}
                placeholder={language === 'Mandarin' ? "例如：针对N2幼儿的水感官游戏。目标是探索浮沉..." : "e.g., 'Sensory play with water for N2 children. Objective is to explore floating and sinking...'"}
                className="w-full h-64 p-4 rounded-xl bg-gray-50 border-transparent focus:border-niec-green focus:bg-white focus:ring-0 transition-all resize-none text-base"
              />

              <div className="mt-6 flex justify-end">
                <Button 
                  onClick={handleSubmit} 
                  disabled={!activityIdea.trim() || loading}
                  className="w-full md:w-auto bg-niec-green text-green-900 hover:bg-niec-green/80"
                >
                  {loading ? 'Analyzing...' : 'Evaluate Plan'} <Send className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div 
            key="feedback"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6 pb-20"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-green-50/50 border-green-100">
                <div className="flex items-center gap-2 mb-4 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <h3 className="font-bold">Strengths</h3>
                </div>
                <ul className="space-y-2">
                  {feedback.strengths.map((point, i) => (
                    <li key={i} className="flex gap-2 text-sm text-green-800">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="bg-amber-50/50 border-amber-100">
                <div className="flex items-center gap-2 mb-4 text-amber-700">
                  <AlertCircle className="w-5 h-5" />
                  <h3 className="font-bold">Improvements</h3>
                </div>
                <ul className="space-y-2">
                  {feedback.improvements.map((point, i) => (
                    <li key={i} className="flex gap-2 text-sm text-amber-800">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card>
              <h3 className="font-bold mb-4">Detailed Analysis</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40">Age Appropriateness</span>
                  <p className="text-sm mt-1">{feedback.ageAppropriateness}</p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40">Objectives Clarity</span>
                  <p className="text-sm mt-1">{feedback.objectivesClear}</p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40">Engagement</span>
                  <p className="text-sm mt-1">{feedback.engaging}</p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40">Language Modelling</span>
                  <p className="text-sm mt-1">{feedback.languageModelling}</p>
                </div>
              </div>
            </Card>

            <Card className="bg-blue-50/50 border-blue-100">
              <div className="flex items-center gap-2 mb-4 text-blue-700">
                <FileText className="w-5 h-5" />
                <h3 className="font-bold">Refined Sample Plan</h3>
              </div>
              <div className="prose prose-sm max-w-none text-niec-text/80">
                <ReactMarkdown>{feedback.refinedSample}</ReactMarkdown>
              </div>
            </Card>

            <div className="flex justify-center pt-6">
              <Button variant="outline" onClick={handleReset}>
                <RefreshCw className="w-4 h-4 mr-2" /> Plan Another Activity
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
