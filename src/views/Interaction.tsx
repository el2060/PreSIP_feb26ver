import { useState, useEffect } from 'react';
import { Mic, Send, Volume2, ArrowLeft, CheckCircle, AlertCircle, RefreshCw, Play, Square, ArrowRight, Keyboard } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useSpeech } from '../hooks/useSpeech';
import { geminiService, Scenario, InteractionFeedback } from '../services/gemini';
import { PREDEFINED_SCENARIOS } from '../data/scenarios';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

type Step = 'setup' | 'scenario' | 'roleplay' | 'feedback';

export const Interaction = ({ onBack }: { onBack: () => void }) => {
  const [step, setStep] = useState<Step>('setup');
  const [config, setConfig] = useState({ audience: 'Children', language: 'Mandarin' as 'English' | 'Mandarin' });
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [userResponse, setUserResponse] = useState('');
  const [feedback, setFeedback] = useState<InteractionFeedback | null>(null);
  const [loading, setLoading] = useState(false);

  const { isListening, transcript, interimTranscript, startListening, stopListening, resetTranscript, speak, isSpeaking, stopSpeaking, hasRecognitionSupport } = useSpeech(config.language);

  // Sync transcript to userResponse
  useEffect(() => {
    setUserResponse(transcript + (interimTranscript ? ' ' + interimTranscript : ''));
  }, [transcript, interimTranscript]);

  const handleGenerateScenario = async () => {
    setLoading(true);
    try {
      const data = await geminiService.generateScenario(config.audience, config.language);
      setScenario(data);
      setStep('scenario');
    } catch (error) {
      console.error("Failed to generate scenario", error);
      alert("Failed to generate scenario. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectScenario = (selected: Scenario) => {
    setScenario(selected);
    setStep('scenario');
  };

  const handleRetry = () => {
    resetTranscript();
    setUserResponse('');
  };

  const handleSubmitResponse = async () => {
    if (!scenario || !userResponse.trim()) return;
    setLoading(true);
    try {
      const data = await geminiService.evaluateInteraction(scenario, userResponse, config.language);
      setFeedback(data);
      setStep('feedback');
    } catch (error) {
      console.error("Failed to evaluate response", error);
      alert("Failed to evaluate response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep('setup');
    setScenario(null);
    setUserResponse('');
    setFeedback(null);
    resetTranscript();
  };

  // Filter scenarios based on current selection
  const availableScenarios = PREDEFINED_SCENARIOS.filter(
    s => s.audience === config.audience && s.language === config.language
  );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="text-2xl font-bold">Interaction Practice</h2>
      </div>

      <AnimatePresence mode="wait">
        {step === 'setup' && (
          <motion.div 
            key="setup"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Card>
              <h3 className="text-lg font-semibold mb-4">Configure Session</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-niec-text/70">Audience</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Children', 'Parents', 'Teachers'].map((aud) => (
                      <button
                        key={aud}
                        onClick={() => setConfig({ ...config, audience: aud })}
                        className={`p-4 rounded-xl border-2 transition-all font-medium ${
                          config.audience === aud 
                            ? 'border-niec-accent bg-niec-accent/5 text-niec-accent' 
                            : 'border-transparent bg-gray-50 hover:bg-gray-100 text-gray-600'
                        }`}
                      >
                        {aud}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-niec-text/70">Language</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['English', 'Mandarin'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setConfig({ ...config, language: lang as 'English' | 'Mandarin' })}
                        className={`p-4 rounded-xl border-2 transition-all font-medium ${
                          config.language === lang 
                            ? 'border-niec-green bg-niec-green/20 text-green-800' 
                            : 'border-transparent bg-gray-50 hover:bg-gray-100 text-gray-600'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Select a Scenario</h3>
              <div className="grid gap-4">
                {availableScenarios.map((s) => (
                  <Card 
                    key={s.id} 
                    hover 
                    onClick={() => handleSelectScenario(s)}
                    className="border-l-4 border-l-niec-green"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg">{s.title}</h4>
                        <p className="text-sm text-niec-text/60 mt-1 line-clamp-2">{s.description}</p>
                      </div>
                      <div className="flex gap-2">
                        {s.inputType === 'voice' ? (
                          <Mic className="w-4 h-4 text-niec-text/40" />
                        ) : (
                          <Keyboard className="w-4 h-4 text-niec-text/40" />
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
                
                <Card 
                  hover 
                  onClick={handleGenerateScenario}
                  className="border-2 border-dashed border-niec-text/20 bg-transparent flex items-center justify-center p-8"
                >
                  <div className="text-center">
                    <RefreshCw className="w-6 h-6 mx-auto mb-2 text-niec-text/40" />
                    <span className="font-medium text-niec-text/60">Generate Random Scenario</span>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'scenario' && scenario && (
          <motion.div 
            key="scenario"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Card className="bg-white border-l-4 border-l-niec-accent">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40">Scenario</span>
                  <h3 className="text-xl font-bold mt-1">{scenario.title}</h3>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => isSpeaking ? stopSpeaking() : speak(scenario.description + ". " + scenario.initialPrompt)}
                >
                  {isSpeaking ? <Square className="w-5 h-5 fill-current" /> : <Volume2 className="w-5 h-5" />}
                </Button>
              </div>
              
              <p className="text-niec-text/80 mb-6 leading-relaxed">{scenario.description}</p>
              
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40 block mb-2">Context</span>
                <p className="text-sm text-niec-text/70">{scenario.context}</p>
              </div>

              <div className="mt-6 p-4 bg-niec-accent/10 rounded-xl border border-niec-accent/20">
                <span className="text-xs font-bold uppercase tracking-wider text-niec-accent block mb-2">
                  {scenario.inputType === 'text' ? 'Task Instruction:' : 'They say:'}
                </span>
                <p className="text-lg font-medium text-niec-text italic">"{scenario.initialPrompt}"</p>
              </div>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => setStep('roleplay')}>
                {scenario.inputType === 'text' ? 'Start Writing' : 'Respond Now'} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 'roleplay' && scenario && (
          <motion.div 
            key="roleplay"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <Card className="min-h-[300px] flex flex-col">
              <div className="flex-1 space-y-4">
                <label className="block text-sm font-medium text-niec-text/70">
                  {scenario.inputType === 'voice' ? `Your Spoken Response (${config.language})` : `Your Written Response (${config.language})`}
                </label>
                
                {scenario.inputType === 'voice' ? (
                  <div className="w-full h-40 p-4 rounded-xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center text-center overflow-y-auto relative">
                    {userResponse ? (
                      <>
                        <p className="text-lg text-niec-text">{userResponse}</p>
                        {!isListening && (
                          <button 
                            onClick={handleRetry}
                            className="absolute top-2 right-2 text-xs text-niec-text/60 hover:text-niec-text flex items-center gap-1 bg-white px-2 py-1 rounded shadow-sm border border-gray-200 transition-colors"
                          >
                            <RefreshCw className="w-3 h-3" /> Retry
                          </button>
                        )}
                      </>
                    ) : (
                      <p className="text-niec-text/40 italic">
                        {isListening ? "Listening..." : "Tap the microphone to start speaking..."}
                      </p>
                    )}
                  </div>
                ) : (
                  <textarea
                    value={userResponse}
                    onChange={(e) => setUserResponse(e.target.value)}
                    placeholder="Type your written response here..."
                    className="w-full h-40 p-4 rounded-xl bg-gray-50 border-transparent focus:border-niec-accent focus:bg-white focus:ring-0 transition-all resize-none text-lg"
                  />
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                {scenario.inputType === 'voice' && (
                  hasRecognitionSupport ? (
                    <button
                      onClick={isListening ? stopListening : startListening}
                      className={`flex items-center justify-center w-16 h-16 rounded-full transition-all ${
                        isListening 
                          ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/30' 
                          : 'bg-niec-text/5 text-niec-text hover:bg-niec-text/10'
                      }`}
                    >
                      {isListening ? <Square className="w-6 h-6 fill-current" /> : <Mic className="w-8 h-8" />}
                    </button>
                  ) : (
                    <div className="text-sm text-red-500">Microphone not supported in this browser.</div>
                  )
                )}

                <Button 
                  onClick={handleSubmitResponse} 
                  disabled={!userResponse.trim() || loading || (scenario.inputType === 'voice' && isListening)}
                  className="flex-1 h-16 text-lg"
                >
                  {loading ? 'Analyzing...' : 'Submit Response'} <Send className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {step === 'feedback' && feedback && (
          <motion.div 
            key="feedback"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6 pb-20"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-green-50/50 border-green-100">
                <div className="flex items-center gap-2 mb-4 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <h3 className="font-bold">What Went Well</h3>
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
                  <h3 className="font-bold">Areas for Improvement</h3>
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
              <h3 className="font-bold mb-4">Analysis</h3>
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40">Tone</span>
                  <p className="text-sm mt-1">{feedback.toneAnalysis}</p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-niec-text/40">NEL Alignment</span>
                  <p className="text-sm mt-1">{feedback.nelAlignment}</p>
                </div>
              </div>
            </Card>

            <Card className="bg-niec-accent/5 border-niec-accent/10">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-niec-accent">Suggested Refinement</h3>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-niec-accent hover:bg-niec-accent/10"
                  onClick={() => isSpeaking ? stopSpeaking() : speak(feedback.refinedVersion)}
                >
                  {isSpeaking ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4" />}
                </Button>
              </div>
              <div className="prose prose-sm max-w-none text-niec-text/80">
                <ReactMarkdown>{feedback.refinedVersion}</ReactMarkdown>
              </div>
            </Card>

            <div className="flex justify-center pt-6">
              <Button variant="outline" onClick={handleReset}>
                <RefreshCw className="w-4 h-4 mr-2" /> Start New Scenario
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
