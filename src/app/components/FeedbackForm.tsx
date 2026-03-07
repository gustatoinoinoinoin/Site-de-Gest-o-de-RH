import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { toast } from "sonner";
import { motion } from "motion/react";
import { Send, Sparkles } from "lucide-react";

interface FeedbackFormProps {
  onSubmit: (feedback: { name: string; email: string; message: string; type: string }) => void;
}

export function FeedbackForm({ onSubmit }: FeedbackFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("positivo");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !message) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Por favor, insira um email válido");
      return;
    }

    onSubmit({ name, email, message, type });
    
    // Limpar formulário
    setName("");
    setEmail("");
    setMessage("");
    setType("positivo");
    
    toast.success("Feedback registrado com sucesso!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="w-full border-0 shadow-2xl bg-gradient-to-br from-white to-blue-50/50 dark:from-gray-800 dark:to-gray-900">
        <CardHeader className="space-y-1 pb-6">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Sparkles className="size-6 text-purple-500" />
            </motion.div>
            <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Registrar Feedback
            </CardTitle>
          </div>
          <CardDescription className="text-base">
            Compartilhe sua opinião ou sugestão com nossa equipe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">Nome</Label>
              <Input
                id="name"
                type="text"
                placeholder="Seu nome completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 border-2 focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu.email@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 border-2 focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type" className="text-sm font-medium">Tipo de Feedback</Label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="flex h-11 w-full rounded-md border-2 border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-hidden focus:border-pink-500 transition-colors"
              >
                <option value="positivo">✨ Positivo</option>
                <option value="construtivo">💡 Construtivo</option>
                <option value="sugestao">🚀 Sugestão</option>
                <option value="reconhecimento">🌟 Reconhecimento</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-medium">Mensagem</Label>
              <Textarea
                id="message"
                placeholder="Descreva seu feedback em detalhes..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="border-2 focus:border-indigo-500 transition-colors resize-none"
              />
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                type="submit" 
                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all"
              >
                <Send className="size-4 mr-2" />
                Enviar Feedback
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}