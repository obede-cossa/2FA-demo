"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { BookOpen, Lock, Shield, Smartphone, Fingerprint, Key } from "lucide-react"

interface AcademicContentProps {
  userName: string
  onLogout: () => void
}

export function AcademicContent({ userName, onLogout }: AcademicContentProps) {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Header Card */}
      <Card>
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-2">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">Conteúdo Protegido</CardTitle>
                <CardDescription>Bem-vindo, {userName}!</CardDescription>
              </div>
            </div>
            <Button onClick={onLogout} variant="outline" size="sm">
              Sair
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Main Content Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl text-balance">Análise de Métodos de Autenticação Multifatorial</CardTitle>
          <CardDescription className="text-base">
            Estudo sobre segurança digital e implementação de 2FA/MFA
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px] pr-4">
            <div className="space-y-8">
              {/* Resumo */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <h2 className="text-2xl font-semibold">Resumo</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  A autenticação multifatorial (MFA) representa um avanço crucial na segurança digital, exigindo pelo
                  menos dois fatores de categorias distintas - conhecimento (senhas), posse (tokens ou celular) e
                  inerência (biometria) - para verificação de identidade. Sua implementação torna-se essencial num
                  contexto de crescente digitalização e ameaças cibernéticas como phishing e força bruta, que exploram
                  as vulnerabilidades dos métodos tradicionais baseados apenas em senhas.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Este estudo, baseado em análise documental de normas internacionais (NIST, ISO) e relatórios
                  especializados, comparou quatro métodos principais: senhas (vulneráveis a engenharia social), SMS
                  (acessível mas sujeito a interceptação), tokens (físicos ou digitais, mais resistentes a roubo remoto)
                  e biometria (alta segurança pela unicidade, porém requer infraestrutura robusta).
                </p>
              </section>

              <Separator />

              {/* Objetivos */}
              <section className="space-y-4">
                <h2 className="text-2xl font-semibold">Objetivos</h2>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary">Objetivo Geral</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Avaliar a eficácia e robustez dos métodos de autenticação multifatorial (MFA) na proteção de
                    sistemas e dados digitais.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary">Objetivos Específicos</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Analisar os principais métodos de autenticação multifatorial</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Identificar níveis de segurança e vulnerabilidades de cada método</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Desenvolver melhorias adequadas ao contexto moçambicano</span>
                    </li>
                  </ul>
                </div>
              </section>

              <Separator />

              {/* Métodos de Autenticação */}
              <section className="space-y-6">
                <h2 className="text-2xl font-semibold">Métodos de Autenticação</h2>

                {/* Passwordless */}
                <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Key className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">Passwordless</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    A autenticação sem senha refere-se a métodos de validação de identidade que eliminam a necessidade
                    de senhas tradicionais. Em vez de depender de algo que o usuário "sabe" (conhecimento), o
                    Passwordless foca em fatores mais difíceis de roubar ou replicar.
                  </p>
                  <div className="space-y-2">
                    <p className="font-medium">Fatores principais:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">→</span>
                        <span>
                          <strong>Posse:</strong> Dispositivo móvel, token de segurança ou e-mail
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">→</span>
                        <span>
                          <strong>Inerência:</strong> Características físicas únicas (biometria)
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* OAuth */}
                <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">OAuth</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    O OAuth é o protocolo padrão que permite aplicações de terceiros acessarem dados de usuários de
                    forma segura, sem precisar das suas senhas. Funciona como um "porteiro inteligente" que concede
                    acessos específicos e limitados.
                  </p>
                  <div className="space-y-2">
                    <p className="font-medium">Vantagens principais:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">✓</span>
                        <span>Mais seguro - não compartilha senhas</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">✓</span>
                        <span>Controle total - você decide o que cada app pode acessar</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">✓</span>
                        <span>Revogação fácil - pode remover a qualquer momento</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Biometria */}
                <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">Biometria Digital</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    A biometria digital refere-se à identificação automática de um indivíduo com base nas suas
                    características físicas ou comportamentais únicas. É a conversão de um traço humano em um dado
                    digital para verificação de identidade.
                  </p>
                  <div className="space-y-2">
                    <p className="font-medium">Principais modalidades:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">→</span>
                        <span>
                          <strong>Impressão Digital:</strong> Analisa sulcos e minúcias dos dedos
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">→</span>
                        <span>
                          <strong>Reconhecimento Facial:</strong> Mapeia características únicas do rosto
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">→</span>
                        <span>
                          <strong>Reconhecimento de Íris/Retina:</strong> Padrões únicos dos olhos
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">→</span>
                        <span>
                          <strong>Reconhecimento de Voz:</strong> Padrões únicos na voz
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* SMS/OTP */}
                <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold">Aplicações Móveis (Authenticator Apps)</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Aplicações como o Google Authenticator ou tokens utilizam o fator "Posse" através de TOTP
                    (Time-based One-Time Passwords). Os códigos TOTP são gerados dinamicamente com base no tempo e num
                    segredo compartilhado, mudando em curtos intervalos (30 a 90 segundos).
                  </p>
                  <div className="space-y-2">
                    <p className="font-medium">Vantagens para Moçambique:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">✓</span>
                        <span>Não dependem de conectividade após configuração inicial</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">✓</span>
                        <span>Mais seguro que SMS (resistente a SIM swapping)</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">✓</span>
                        <span>Funciona mesmo com infraestrutura de rede instável</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <Separator />

              {/* Recomendações */}
              <section className="space-y-4">
                <h2 className="text-2xl font-semibold">Recomendações Práticas</h2>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-primary">Políticas de Gestão de Senhas</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Criação de senhas fortes com combinações complexas</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Renovação periódica (ex: a cada 90 dias)</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Evitar reutilização em diferentes sistemas</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Bloqueio automático após múltiplas tentativas falhadas</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-primary">Implementação em Instituições Públicas</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Priorizar setores críticos (finanças, RH, serviços online)</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Implementação faseada com testes piloto</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Integração com sistemas existentes</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Monitoramento contínuo e ajustes</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-primary">Educação Digital</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Programas de capacitação para usuários e técnicos</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Campanhas de conscientização sobre riscos</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Treinamento contínuo sobre novas ameaças</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Simulações de ataques de phishing</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <Separator />

              {/* Conclusão */}
              <section className="space-y-4">
                <h2 className="text-2xl font-semibold">Conclusão</h2>
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-muted-foreground leading-relaxed">
                    As conclusões apontam tokens e biometria como os métodos mais seguros, sendo a biometria eficaz
                    contra falsificações e os tokens contra phishing. Em contraste, senhas e SMS mostraram-se como as
                    opções mais frágeis, recomendando-se seu uso apenas combinado com outros fatores.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    No contexto moçambicano, com infraestrutura de cibersegurança emergente e ausência de legislação
                    específica, a MFA é vital para setores financeiro e governamental. Os desafios de custos,
                    infraestrutura e resistência cultural podem ser superados mediante implementação faseada,
                    priorização de métodos móveis, educação de usuários e adoção de MFA adaptativa com IA para
                    equilibrar segurança e usabilidade.
                  </p>
                </div>
              </section>

              {/* Footer Note */}
              <div className="pt-4 text-center text-sm text-muted-foreground">
                <p>Este conteúdo está protegido por autenticação de dois fatores (2FA)</p>
                <p className="mt-1">Você acessou com sucesso usando senha + código OTP</p>
              </div>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
