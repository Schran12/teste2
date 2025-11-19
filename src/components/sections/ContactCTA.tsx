"use client"

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'

const schema = yup.object({
  name: yup.string().required('Nome é obrigatório'),
  phone: yup.string().required('Telefone é obrigatório'),
  subject: yup.string().required('Assunto é obrigatório'),
  message: yup.string().required('Mensagem é obrigatória'),
})

type FormData = yup.InferType<typeof schema>

export function ContactCTA() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Erro ao enviar mensagem')
      }

      setIsSubmitted(true)
      reset()
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      // Aqui você pode adicionar um toast de erro
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <div className="max-w-2xl mx-auto">
            <MessageCircle className="h-16 w-16 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mensagem Enviada com Sucesso!
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Obrigado pelo seu contato! Nossa equipe entrará em contato em breve.
            </p>
            <Button
              variant="secondary"
              onClick={() => setIsSubmitted(false)}
            >
              Enviar Nova Mensagem
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Entre em Contato
              </h2>
              <p className="text-lg opacity-90">
                Pronto para transformar seu negócio? Solicite um orçamento gratuito 
                e descubra como podemos ajudar você a alcançar seus objetivos.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Input
                    {...register('name')}
                    placeholder="Seu nome completo"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                  {errors.name && (
                    <p className="text-red-300 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Input
                    {...register('phone')}
                    placeholder="Seu telefone"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                  {errors.phone && (
                    <p className="text-red-300 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Input
                  {...register('subject')}
                  placeholder="Assunto da mensagem"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                />
                {errors.subject && (
                  <p className="text-red-300 text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <Textarea
                  {...register('message')}
                  placeholder="Sua mensagem"
                  rows={5}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                />
                {errors.message && (
                  <p className="text-red-300 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
              <div className="space-y-6">
                {siteConfig.links.email && (
                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">E-mail</h4>
                      <a
                        href={`mailto:${siteConfig.links.email}`}
                        className="opacity-90 hover:opacity-100 transition-opacity"
                      >
                        {siteConfig.links.email}
                      </a>
                    </div>
                  </div>
                )}

                {siteConfig.links.phone && (
                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Telefone</h4>
                      <a
                        href={`tel:${siteConfig.links.phoneLink}`}
                        className="opacity-90 hover:opacity-100 transition-opacity"
                      >
                        {siteConfig.links.phone}
                      </a>
                    </div>
                  </div>
                )}

                {siteConfig.links.address && (
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Endereço</h4>
                      <p className="opacity-90">{siteConfig.links.address}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {siteConfig.links.whatsappLink && (
              <Card className="bg-white/10 border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">WhatsApp</CardTitle>
                  <CardDescription className="text-white/80">
                    Fale conosco diretamente pelo WhatsApp
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    asChild
                    variant="secondary"
                    className="w-full"
                  >
                    <a
                      href={siteConfig.links.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Conversar no WhatsApp
                    </a>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
