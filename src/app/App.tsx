import { useState } from "react";
import { FeedbackForm } from "./components/FeedbackForm";
import { FeedbackList } from "./components/FeedbackList";
import { StatsCards } from "./components/StatsCards";
import { Toaster } from "./components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Heart, MessageSquare, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

interface Feedback {
  id: string;
  name: string;
  email: string;
  message: string;
  type: string;
  createdAt: Date;
}

export default function App() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);

  const handleSubmitFeedback = (feedbackData: { name: string; email: string; message: string; type: string }) => {
    const newFeedback: Feedback = {
      id: Date.now().toString(),
      ...feedbackData,
      createdAt: new Date(),
    };
    
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-40 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-400/20 rounded-full blur-3xl"
          animate={{
            x: [0, 40, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 9, repeat: Infinity }}
        />
      </div>

      <Toaster />
      
      {/* Header */}
      <header className="border-b border-white/20 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <motion.div
                className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/50"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Heart className="size-8 text-white" />
              </motion.div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Sistema de Gestão de RH
                </h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Sparkles className="size-3" />
                  Feedbacks contínuos para uma cultura de melhoria
                </p>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
            >
              <TrendingUp className="size-4" />
              <span className="font-semibold">{feedbacks.length} Feedbacks</span>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative z-10 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Cultura de Feedback Contínuo
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Promova o crescimento e desenvolvimento da sua equipe através de feedbacks constantes, construtivos e valorizadores.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium shadow-lg">
                  💬 Comunicação Aberta
                </div>
                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium shadow-lg">
                  🚀 Crescimento Contínuo
                </div>
                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-medium shadow-lg">
                  ⭐ Reconhecimento
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 dark:border-gray-700/50">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NzI4NjYzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Equipe colaborando"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 relative z-10">
        <div className="space-y-8">
          {/* Stats */}
          <StatsCards feedbacks={feedbacks} />

          {/* Tabs */}
          <Tabs defaultValue="new" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 h-12 p-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg">
              <TabsTrigger 
                value="new" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all"
              >
                <MessageSquare className="size-4" />
                Novo Feedback
              </TabsTrigger>
              <TabsTrigger 
                value="history" 
                className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white transition-all"
              >
                <Heart className="size-4" />
                Histórico ({feedbacks.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="new" className="mt-8">
              <div className="max-w-2xl mx-auto">
                <FeedbackForm onSubmit={handleSubmitFeedback} />
              </div>
            </TabsContent>

            <TabsContent value="history" className="mt-8">
              <div className="max-w-4xl mx-auto">
                <FeedbackList feedbacks={feedbacks} />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/20 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <Heart className="size-5 text-pink-500" />
              <p className="text-sm font-medium text-muted-foreground">
                Sistema de Gestão de RH © 2026
              </p>
            </div>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Feedbacks constantes para crescimento contínuo e uma cultura organizacional forte
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}