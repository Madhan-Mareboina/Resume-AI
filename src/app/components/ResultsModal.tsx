import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Progress } from './ui/progress';
import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';

interface ResumeAnalysis {
  overallScore: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  scores: {
    formatting: number;
    content: number;
    impact: number;
    keywords: number;
    brevity: number;
    achievements: number;
  };
  detailedFeedback: {
    formatting: string;
    content: string;
    impact: string;
    keywords: string;
    brevity: string;
    achievements: string;
  };
  recommendations: string[];
}

interface ResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: ResumeAnalysis | null;
  fileName?: string;
}

export function ResultsModal({ isOpen, onClose, analysis, fileName }: ResultsModalProps) {
  if (!analysis) return null;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Resume Analysis Results</DialogTitle>
          {fileName && <p className="text-sm text-slate-500 mt-1">{fileName}</p>}
          <DialogDescription className="text-sm text-slate-500 mt-1">Detailed analysis of your resume to help you improve.</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {/* Overall Score */}
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <div className="text-6xl font-bold mb-2">
              <span className={getScoreColor(analysis.overallScore)}>
                {analysis.overallScore}
              </span>
              <span className="text-2xl text-slate-400">/100</span>
            </div>
            <p className="text-slate-600 max-w-2xl mx-auto">{analysis.summary}</p>
          </div>

          {/* Category Scores */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(analysis.scores).map(([category, score]) => (
              <div key={category} className="p-4 bg-slate-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium capitalize">{category}</span>
                  <span className={`text-lg font-bold ${getScoreColor(score)}`}>
                    {score}
                  </span>
                </div>
                <Progress value={score} className="h-2" />
              </div>
            ))}
          </div>

          {/* Strengths */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <CheckCircle2 className="text-green-600" />
              Strengths
            </h3>
            <ul className="space-y-2">
              {analysis.strengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                  <span className="text-green-600 mt-0.5">✓</span>
                  <span className="text-slate-700">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas for Improvement */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <AlertCircle className="text-yellow-600" />
              Areas for Improvement
            </h3>
            <ul className="space-y-2">
              {analysis.improvements.map((improvement, index) => (
                <li key={index} className="flex items-start gap-2 p-3 bg-yellow-50 rounded-lg">
                  <span className="text-yellow-600 mt-0.5">!</span>
                  <span className="text-slate-700">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Detailed Feedback */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Detailed Feedback</h3>
            <div className="space-y-3">
              {Object.entries(analysis.detailedFeedback).map(([category, feedback]) => (
                <div key={category} className="p-4 bg-slate-50 rounded-lg">
                  <h4 className="font-semibold capitalize mb-2 text-blue-600">{category}</h4>
                  <p className="text-sm text-slate-700">{feedback}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="text-blue-600" />
              Actionable Recommendations
            </h3>
            <ol className="space-y-2">
              {analysis.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-slate-700">{recommendation}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={onClose} variant="outline" className="flex-1">
              Close
            </Button>
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
              Download Full Report
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}