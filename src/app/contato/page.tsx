"use client"

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Hero } from '@/components/sections/Hero'
import { Mail, Phone, MapPin, MessageCircle, Clock, CheckCircle } from 'lucide-react'
import { siteConfig } from '@/lib/site-config'
import { useSEO } from '@/lib/hooks/useSEO'

const schema = yup.object({
  name: yup.string().required('Nome é obrigatório'),
  email: yup.string().email('E-mail inválido').required('E-mail é obrigatório'),
  phone: yup.string().required('Telefone é obrigatório'),
  subject: yup.string().required('Assunto é obrigatório'),
  message: yup.string().required('Mensagem é obrigatória'),
})

type FormData = yup.InferType<typeof schema>

export default function ContatoPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { hero } = useSEO()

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
      <div className="min-h-screen py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
              <h1 className="text-4xl font-bold mb-4">Mensagem Enviada!</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Obrigado pelo seu contato! Nossa equipe entrará em contato em breve.
              </p>
            </div>
            <Button onClick={() => setIsSubmitted(false)}>
              Enviar Nova Mensagem
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Hero 
        badge="Contato"
        title={hero.title}
        subtitle={hero.subtitle}
      />

      {/* Contact Section */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Envie sua Mensagem</h2>
              <p className="text-muted-foreground mb-8">
                Preencha o formulário abaixo e nossa equipe entrará em contato em até 24 horas.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      {...register('name')}
                      placeholder="Seu nome completo"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      {...register('email')}
                      type="email"
                      placeholder="Seu e-mail"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      {...register('phone')}
                      placeholder="Seu telefone"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      {...register('subject')}
                      placeholder="Assunto da mensagem"
                    />
                    {errors.subject && (
                      <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <Textarea
                    {...register('message')}
                    placeholder="Sua mensagem"
                    rows={6}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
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
                <h2 className="text-3xl font-bold mb-6">Informações de Contato</h2>
                <p className="text-muted-foreground mb-8">
                  Você também pode entrar em contato conosco através dos canais abaixo.
                </p>
              </div>

              <div className="space-y-6">
                {siteConfig.links.email && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Mail className="h-6 w-6 text-primary mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">E-mail</h3>
                          <a
                            href={`mailto:${siteConfig.links.email}`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            {siteConfig.links.email}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {siteConfig.links.phone && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Phone className="h-6 w-6 text-primary mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">Telefone</h3>
                          <a
                            href={`tel:${siteConfig.links.phoneLink}`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            {siteConfig.links.phone}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {siteConfig.links.address && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <MapPin className="h-6 w-6 text-primary mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">Endereço</h3>
                          <p className="text-muted-foreground">
                            {siteConfig.links.address}
                          </p>
                          {siteConfig.links.mapLink && (
                            <a
                              href={siteConfig.links.mapLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline text-sm mt-1 inline-block"
                            >
                              Ver no Google Maps
                            </a>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {siteConfig.links.time && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Clock className="h-6 w-6 text-primary mt-1" />
                        <div>
                          <h3 className="font-semibold mb-1">Horário de Funcionamento</h3>
                          <p className="text-muted-foreground">
                            {siteConfig.links.time}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {siteConfig.links.whatsappLink && (
                <Card className="bg-primary text-primary-foreground">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      WhatsApp
                    </CardTitle>
                    <CardDescription className="text-primary-foreground/80">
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
    </div>
  )
}
