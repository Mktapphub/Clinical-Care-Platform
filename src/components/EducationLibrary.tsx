import React, { useState } from 'react';
import { BookOpenText, Play, Volume2, BookOpen, Clock, Heart, Award, ChevronRight, HelpCircle, Check, Sparkles, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EducationMedia } from '../types';

interface EducationLibraryProps {
  educationData: EducationMedia[];
}

export default function EducationLibrary({ educationData }: EducationLibraryProps) {
  const [selectedMedia, setSelectedMedia] = useState<EducationMedia | null>(educationData[0]);
  const [languageMode, setLanguageMode] = useState<'bn' | 'en'>('bn');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(35);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const quizQuestion = {
    q: "কতদিন অন্তর রক্তচাপ (Blood Pressure) নিয়মিত পরিমাপ করা উচিত?",
    options: [
      "প্রতিদিন অথবা চিকিৎসকের নির্দেশ অনুযায়ী",
      "বছরে একবার",
      "জ্বর বা মাথাব্যথা হলে কেবল",
      "মাপার কোনো প্রয়োজন নেই"
    ],
    correct: 0,
    ex: "উচ্চ রক্তচাপ একটি নীরব ঘাতক। নিয়মিত পরিমাপ না করলে এটি জানা অসম্ভব।"
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === quizQuestion.correct) {
      setQuizScore(1);
    } else {
      setQuizScore(0);
    }
  };

  const handleResetQuiz = () => {
    setQuizScore(null);
    setSelectedAnswer(null);
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-display font-extrabold text-slate-800 tracking-tight">
            Bengali Health Education Academy
          </h1>
          <p className="text-xs text-slate-400">
            Interactive medical guides, audio courses, and physician-approved advisory media in Bengali.
          </p>
        </div>

        {/* Translation Mode selector */}
        <button
          onClick={() => setLanguageMode(languageMode === 'bn' ? 'en' : 'bn')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 text-xs font-semibold border border-sky-100/40 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Languages className="w-4 h-4 text-sky-600" />
          <span>{languageMode === 'bn' ? 'Translate English summaries' : 'বাংলায় পড়ুন'}</span>
        </button>
      </div>

      {/* Grid: Player & Side list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Player Deck */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {selectedMedia && (
              <motion.div
                key={selectedMedia.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-5"
              >
                {/* Media Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-100/40 uppercase">
                    {selectedMedia.category}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{selectedMedia.duration}</span>
                    <span>•</span>
                    <span className="font-semibold text-slate-500 uppercase">{selectedMedia.type} Mode</span>
                  </div>
                </div>

                <h2 className="text-base font-display font-extrabold text-slate-800 tracking-tight">
                  {languageMode === 'bn' ? selectedMedia.titleBn : selectedMedia.title}
                </h2>

                {/* Simulated Media Sandbox Player */}
                {selectedMedia.type === 'video' ? (
                  <div className="relative aspect-video w-full rounded-2xl bg-slate-900 overflow-hidden group flex items-center justify-center border border-slate-800">
                    {isPlaying ? (
                      <video 
                        src={selectedMedia.videoUrl} 
                        className="w-full h-full object-cover" 
                        controls 
                        autoPlay
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent z-10" />
                        <img 
                          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" 
                          alt="Video Cover" 
                          className="absolute inset-0 w-full h-full object-cover opacity-50 blur-[1px]"
                        />
                        <button 
                          onClick={() => setIsPlaying(true)}
                          className="relative z-20 w-16 h-16 rounded-full bg-sky-600 hover:bg-sky-500 hover:scale-105 text-white flex items-center justify-center shadow-lg shadow-sky-600/30 transition-all cursor-pointer"
                        >
                          <Play className="w-6 h-6 fill-white ml-1" />
                        </button>
                      </>
                    )}
                  </div>
                ) : selectedMedia.type === 'audio' ? (
                  <div className="p-5 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-12 h-12 rounded-full bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center shadow-md shadow-sky-600/10 cursor-pointer"
                      >
                        {isPlaying ? (
                          <span className="font-bold text-xs">❚❚</span>
                        ) : (
                          <Play className="w-5 h-5 fill-white ml-0.5" />
                        )}
                      </button>
                      
                      {/* Audio waveform visualization simulation */}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-end justify-between gap-1 h-8">
                          {[30, 45, 60, 20, 80, 50, 40, 90, 70, 35, 65, 55, 85, 20, 40, 75, 50, 90, 60, 30].map((val, idx) => (
                            <div 
                              key={idx} 
                              className={`flex-1 rounded-full transition-all duration-300 ${
                                isPlaying ? 'bg-sky-500' : 'bg-slate-200'
                              }`} 
                              style={{ 
                                height: isPlaying ? `${Math.sin(idx + playbackProgress) * 15 + val / 2 + 15}px` : `${val / 3}px`
                              }} 
                            />
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                          <span>{isPlaying ? '0:45' : '0:00'}</span>
                          <span>{selectedMedia.duration}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500 pt-1">
                      <div className="flex items-center gap-1.5">
                        <Volume2 className="w-4 h-4 text-slate-400" />
                        <span className="font-medium">Audio Narration Enabled</span>
                      </div>
                      <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-bold uppercase">
                        Male voice summary
                      </span>
                    </div>
                  </div>
                ) : (
                  // Article preview decorative header
                  <div className="h-32 rounded-2xl bg-gradient-to-r from-sky-500/10 to-teal-500/10 flex items-center justify-center p-6 border border-slate-100/40 relative overflow-hidden">
                    <BookOpen className="w-12 h-12 text-sky-600/30 absolute right-6 bottom-4" />
                    <div className="space-y-1 text-center">
                      <span className="text-[10px] text-sky-700 font-bold uppercase tracking-wide">Physician Advisory Note</span>
                      <p className="text-xs text-slate-600">Review medical recommendations compiled by medical board.</p>
                    </div>
                  </div>
                )}

                {/* Primary Bengali Advisory Text */}
                <div className="space-y-4">
                  <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100/80 leading-relaxed text-xs text-slate-700 whitespace-pre-line font-medium">
                    {languageMode === 'bn' ? selectedMedia.contentBn : selectedMedia.summary}
                  </div>

                  {/* Physician Endorsement Signature Card */}
                  <div className="flex items-center justify-between p-4 border border-slate-100 bg-white rounded-2xl shadow-inner-sm">
                    <div className="space-y-0.5">
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">Endorsed Specialist</span>
                      <span className="text-xs font-bold text-slate-800">{selectedMedia.author}</span>
                      <span className="text-[10px] text-slate-500 block">{selectedMedia.authorDesignation}</span>
                    </div>
                    <div className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold border border-emerald-100/60 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>BMDC Verified</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Side library select directory & IQ quiz widget */}
        <div className="space-y-6">
          
          {/* Bengali Health IQ quiz */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center gap-1.5 text-sky-800">
              <Award className="w-4 h-4 text-sky-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider">
                Clinical Health Literacy IQ
              </h3>
            </div>

            <p className="text-xs font-semibold text-slate-700 leading-normal">
              {quizQuestion.q}
            </p>

            {quizScore === null ? (
              <div className="space-y-2">
                {quizQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedAnswer(idx)}
                    className={`w-full p-3 rounded-xl text-left text-xs transition-all border cursor-pointer ${
                      selectedAnswer === idx
                        ? 'bg-slate-800 border-slate-800 text-white font-semibold'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-100 text-slate-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                
                <button
                  onClick={handleQuizSubmit}
                  disabled={selectedAnswer === null}
                  className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all disabled:bg-slate-100 disabled:text-slate-400 cursor-pointer"
                >
                  Submit Health IQ Answer
                </button>
              </div>
            ) : (
              <div className="space-y-3.5 text-center">
                {quizScore === 1 ? (
                  <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
                    <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-1 shadow-sm">
                      <Check className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="text-xs font-bold text-emerald-800">সঠিক উত্তর! (Correct)</h4>
                  </div>
                ) : (
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl">
                    <h4 className="text-xs font-bold text-rose-800">ভুল উত্তর (Incorrect)</h4>
                  </div>
                )}
                
                <p className="text-[11px] text-slate-500 leading-relaxed px-1">
                  {quizQuestion.ex}
                </p>

                <button
                  onClick={handleResetQuiz}
                  className="text-xs text-sky-600 hover:text-sky-700 font-semibold cursor-pointer"
                >
                  Try Another Question
                </button>
              </div>
            )}
          </div>

          {/* Video / Audio Directory playlist cards */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Academy Lectures
            </h3>
            
            <div className="space-y-2.5">
              {educationData.map((media) => (
                <button
                  key={media.id}
                  onClick={() => {
                    setSelectedMedia(media);
                    setIsPlaying(false);
                  }}
                  className={`w-full p-3 rounded-2xl border text-left transition-all flex gap-3.5 items-start cursor-pointer ${
                    selectedMedia?.id === media.id 
                      ? 'bg-sky-50/50 border-sky-300 ring-1 ring-sky-300/20' 
                      : 'bg-white border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    media.type === 'video' ? 'bg-sky-100 text-sky-700' : 'bg-teal-100 text-teal-700'
                  }`}>
                    <BookOpenText className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wide">
                      {media.category}
                    </span>
                    <span className="text-xs font-bold text-slate-800 block truncate">
                      {languageMode === 'bn' ? media.titleBn : media.title}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-medium">
                      Duration: {media.duration} • {media.type}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
