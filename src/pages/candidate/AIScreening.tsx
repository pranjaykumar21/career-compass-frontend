import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { screeningQuestions } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface Message {
  id: number;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}

export default function AIScreening() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your AI screening assistant. I'll be asking you a few questions to assess your fit for the ML Intern position. Let's begin!",
      timestamp: new Date(),
    },
    {
      id: 2,
      type: 'bot',
      content: screeningQuestions['ml-intern'][0],
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const totalQuestions = 5;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      setIsTyping(false);
      
      if (currentQuestion < totalQuestions) {
        const botMessage: Message = {
          id: messages.length + 2,
          type: 'bot',
          content: `Great answer! ${screeningQuestions['ml-intern'][currentQuestion]}`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setCurrentQuestion((prev) => prev + 1);
      } else {
        const completionMessage: Message = {
          id: messages.length + 2,
          type: 'bot',
          content: "Excellent! You've completed the screening. Your responses have been recorded and will be analyzed. You can now view your skill gap analysis and career recommendations.",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, completionMessage]);
      }
    }, 1500);
  };

  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Screening Interview</h1>
        <p className="text-muted-foreground mt-1">Answer the questions to complete your screening</p>
      </div>

      {/* Progress Card */}
      <Card className="shadow-card">
        <CardContent className="py-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Question {currentQuestion} of {totalQuestions}</span>
            </div>
            <span className="text-sm font-medium text-primary">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Chat Container */}
      <Card className="shadow-card">
        <CardHeader className="border-b border-border">
          <CardTitle className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg">TalentAI Screener</span>
              <p className="text-sm font-normal text-muted-foreground">ML Intern Position</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {/* Messages */}
          <div className="h-[400px] overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3 animate-slide-up",
                  message.type === 'user' && "flex-row-reverse"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                  message.type === 'bot' ? "gradient-primary" : "bg-secondary"
                )}>
                  {message.type === 'bot' ? (
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  ) : (
                    <User className="w-4 h-4 text-secondary-foreground" />
                  )}
                </div>
                <div className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-3",
                  message.type === 'bot' 
                    ? "bg-secondary text-secondary-foreground rounded-tl-none" 
                    : "gradient-primary text-primary-foreground rounded-tr-none"
                )}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p className={cn(
                    "text-xs mt-1",
                    message.type === 'bot' ? "text-muted-foreground" : "text-primary-foreground/70"
                  )}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="bg-secondary rounded-2xl rounded-tl-none px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your answer..."
                className="flex-1"
                disabled={currentQuestion > totalQuestions}
              />
              <Button 
                onClick={handleSend} 
                disabled={!input.trim() || currentQuestion > totalQuestions}
                className="gradient-primary text-primary-foreground"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tips Card */}
      <Card className="shadow-card bg-accent/5 border-accent/20">
        <CardContent className="py-4">
          <h4 className="font-semibold text-accent mb-2">💡 Tips for better answers</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Be specific and provide examples from your experience</li>
            <li>• Structure your answers clearly (Problem → Approach → Result)</li>
            <li>• Don't worry about perfect grammar - focus on content</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
