import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MessageSquare, TrendingUp, Users, Star } from "lucide-react";
import { motion } from "motion/react";

interface Feedback {
  type: string;
}

interface StatsCardsProps {
  feedbacks: Feedback[];
}

export function StatsCards({ feedbacks }: StatsCardsProps) {
  const totalFeedbacks = feedbacks.length;
  const positiveFeedbacks = feedbacks.filter(f => f.type === "positivo" || f.type === "reconhecimento").length;
  const constructiveFeedbacks = feedbacks.filter(f => f.type === "construtivo").length;
  const suggestionFeedbacks = feedbacks.filter(f => f.type === "sugestao").length;

  const stats = [
    {
      title: "Total de Feedbacks",
      value: totalFeedbacks,
      icon: MessageSquare,
      gradient: "from-blue-500 to-cyan-500",
      shadow: "shadow-blue-500/50",
    },
    {
      title: "Positivos",
      value: positiveFeedbacks,
      icon: Star,
      gradient: "from-green-500 to-emerald-500",
      shadow: "shadow-green-500/50",
    },
    {
      title: "Construtivos",
      value: constructiveFeedbacks,
      icon: TrendingUp,
      gradient: "from-orange-500 to-pink-500",
      shadow: "shadow-orange-500/50",
    },
    {
      title: "Sugestões",
      value: suggestionFeedbacks,
      icon: Users,
      gradient: "from-purple-500 to-indigo-500",
      shadow: "shadow-purple-500/50",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-10`} />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <motion.div
                  className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg ${stat.shadow}`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="size-5 text-white" />
                </motion.div>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className={`text-3xl font-bold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}