import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { User, Mail, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface Feedback {
  id: string;
  name: string;
  email: string;
  message: string;
  type: string;
  createdAt: Date;
}

interface FeedbackListProps {
  feedbacks: Feedback[];
}

const typeColors = {
  positivo: "bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0",
  construtivo: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0",
  sugestao: "bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0",
  reconhecimento: "bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0",
};

const typeLabels = {
  positivo: "✨ Positivo",
  construtivo: "💡 Construtivo",
  sugestao: "🚀 Sugestão",
  reconhecimento: "🌟 Reconhecimento",
};

export function FeedbackList({ feedbacks }: FeedbackListProps) {
  if (feedbacks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="w-full border-0 shadow-xl bg-gradient-to-br from-white to-purple-50/30 dark:from-gray-800 dark:to-gray-900">
          <CardContent className="pt-12 pb-12">
            <div className="text-center space-y-3">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block text-6xl"
              >
                💬
              </motion.div>
              <p className="text-lg text-muted-foreground">
                Nenhum feedback registrado ainda. Seja o primeiro!
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {feedbacks.map((feedback, index) => (
        <motion.div
          key={feedback.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="w-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-gray-900">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className="p-2 rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
                      <User className="size-4 text-white" />
                    </div>
                    {feedback.name}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground pl-10">
                    <Mail className="size-3" />
                    {feedback.email}
                  </div>
                </div>
                <Badge
                  className={
                    typeColors[feedback.type as keyof typeof typeColors] ||
                    "bg-gradient-to-r from-gray-500 to-gray-600 text-white border-0"
                  }
                >
                  {typeLabels[feedback.type as keyof typeof typeLabels] || feedback.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4 leading-relaxed">{feedback.message}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 w-fit">
                <Calendar className="size-3" />
                {new Date(feedback.createdAt).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}