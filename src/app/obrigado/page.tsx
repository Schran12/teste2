import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, ArrowLeft, MessageCircle } from 'lucide-react'

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <Card>
            <CardHeader>
              <div className="flex justify-center mb-6">
                <CheckCircle className="h-20 w-20 text-green-500" />
              </div>
              <CardTitle className="text-3xl md:text-4xl">
                Mensagem Enviada com Sucesso!
              </CardTitle>
              <CardDescription className="text-lg">
                Obrigado pelo seu contato. Nossa equipe entrará em contato em breve.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">O que acontece agora?</h3>
                <div className="text-left space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <p className="text-muted-foreground">
                      Nossa equipe analisará sua solicitação em até 24 horas
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <p className="text-muted-foreground">
                      Entraremos em contato para agendar uma conversa
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <p className="text-muted-foreground">
                      Apresentaremos uma proposta personalizada para seu negócio
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t">
                <p className="text-sm text-muted-foreground mb-4">
                  Precisa de uma resposta mais rápida? Fale conosco pelo WhatsApp:
                </p>
                <Button asChild variant="outline" className="w-full">
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Conversar no WhatsApp
                  </a>
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Voltar ao Início
                  </Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link href="/produtos">
                    Ver Nossos Produtos
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
