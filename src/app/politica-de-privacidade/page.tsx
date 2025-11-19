import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Hero } from '@/components/sections/Hero'
import { getHeroData } from '@/lib/seo-config.js'

export default function PoliticaPrivacidadePage() {
  const heroData = getHeroData('/politica-de-privacidade')
  
  return (
    <div className="min-h-screen">
      <Hero 
        badge="Política de Privacidade"
        title={(heroData as any).title}
        subtitle={(heroData as any).subtitle}
      />

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>1. Informações Gerais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Esta Política de Privacidade descreve como coletamos, usamos e protegemos 
                  suas informações pessoais quando você utiliza nossos serviços ou visita nosso site.
                </p>
                <p>
                  Ao utilizar nossos serviços, você concorda com a coleta e uso de informações 
                  de acordo com esta política.
                </p>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>2. Informações que Coletamos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <h3 className="font-semibold">2.1 Informações Fornecidas por Você</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Nome completo</li>
                  <li>Endereço de e-mail</li>
                  <li>Número de telefone</li>
                  <li>Informações da empresa</li>
                  <li>Mensagens e comunicações</li>
                </ul>

                <h3 className="font-semibold">2.2 Informações Coletadas Automaticamente</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Endereço IP</li>
                  <li>Tipo de navegador</li>
                  <li>Páginas visitadas</li>
                  <li>Tempo de permanência no site</li>
                  <li>Dados de cookies</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>3. Como Usamos suas Informações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>Utilizamos suas informações pessoais para:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Fornecer e melhorar nossos serviços</li>
                  <li>Responder às suas solicitações e dúvidas</li>
                  <li>Enviar comunicações relacionadas aos nossos serviços</li>
                  <li>Personalizar sua experiência em nosso site</li>
                  <li>Analisar o uso de nossos serviços</li>
                  <li>Cumprir obrigações legais</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>4. Compartilhamento de Informações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Não vendemos, alugamos ou compartilhamos suas informações pessoais com 
                  terceiros, exceto nas seguintes situações:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Com seu consentimento explícito</li>
                  <li>Para cumprir obrigações legais</li>
                  <li>Com prestadores de serviços que nos auxiliam (sob acordos de confidencialidade)</li>
                  <li>Em caso de fusão, aquisição ou venda de ativos</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>5. Segurança das Informações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Implementamos medidas de segurança técnicas e organizacionais apropriadas 
                  para proteger suas informações pessoais contra acesso não autorizado, 
                  alteração, divulgação ou destruição.
                </p>
                <p>
                  No entanto, nenhum método de transmissão pela internet ou armazenamento 
                  eletrônico é 100% seguro, e não podemos garantir segurança absoluta.
                </p>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>6. Seus Direitos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>Você tem os seguintes direitos em relação às suas informações pessoais:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Acesso às suas informações pessoais</li>
                  <li>Correção de informações incorretas</li>
                  <li>Exclusão de suas informações pessoais</li>
                  <li>Limitação do processamento</li>
                  <li>Portabilidade dos dados</li>
                  <li>Oposição ao processamento</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>7. Cookies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Utilizamos cookies e tecnologias similares para melhorar sua experiência 
                  em nosso site, analisar o tráfego e personalizar conteúdo.
                </p>
                <p>
                  Você pode controlar o uso de cookies através das configurações do seu navegador.
                </p>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>8. Alterações nesta Política</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Podemos atualizar esta Política de Privacidade periodicamente. 
                  Notificaremos sobre mudanças significativas através de nosso site 
                  ou por e-mail.
                </p>
                <p>
                  Recomendamos que você revise esta política regularmente para se manter 
                  informado sobre como protegemos suas informações.
                </p>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>9. Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Se você tiver dúvidas sobre esta Política de Privacidade ou sobre 
                  como tratamos suas informações pessoais, entre em contato conosco:
                </p>
                <div className="space-y-2">
                  <p><strong>E-mail:</strong> contato@suaagencia.com</p>
                  <p><strong>Telefone:</strong> +55 11 99999-9999</p>
                  <p><strong>Endereço:</strong> Rua Exemplo, 123 - São Paulo, SP</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
