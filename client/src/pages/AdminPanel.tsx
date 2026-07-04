import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface LoginAttempt {
  id: number;
  documento: string;
  senha: string;
  lembrar: string;
  createdAt: Date;
}

export default function AdminPanel() {
  const [, setLocation] = useLocation();
  const [attempts, setAttempts] = useState<LoginAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const listAttemptsQuery = trpc.login.listAttempts.useQuery();

  useEffect(() => {
    if (listAttemptsQuery.isLoading) {
      setLoading(true);
      return;
    }

    if (listAttemptsQuery.error) {
      setError("Erro ao carregar dados");
      setLoading(false);
      return;
    }

    if (listAttemptsQuery.data) {
      setAttempts(listAttemptsQuery.data as LoginAttempt[]);
      setLoading(false);
      setError(null);
    }
  }, [listAttemptsQuery.data, listAttemptsQuery.isLoading, listAttemptsQuery.error]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Erro</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={() => setLocation("/")}>Voltar para Login</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Painel de Administração</CardTitle>
            <CardDescription>
              Visualize todas as tentativas de login capturadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            {attempts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">Nenhuma tentativa de login registrada ainda.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>CNPJ/CPF</TableHead>
                      <TableHead>Senha</TableHead>
                      <TableHead>Manter Conectado</TableHead>
                      <TableHead>Data/Hora</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attempts.map((attempt) => (
                      <TableRow key={attempt.id}>
                        <TableCell className="font-medium">{attempt.id}</TableCell>
                        <TableCell>{attempt.documento}</TableCell>
                        <TableCell className="font-mono text-sm">{attempt.senha}</TableCell>
                        <TableCell>{attempt.lembrar === "true" ? "Sim" : "Não"}</TableCell>
                        <TableCell>
                          {new Date(attempt.createdAt).toLocaleString("pt-BR")}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            <div className="mt-6 flex gap-4">
              <Button
                variant="outline"
                onClick={() => setLocation("/")}
              >
                Voltar para Login
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
              >
                Atualizar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
