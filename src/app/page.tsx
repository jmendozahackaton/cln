'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, Users, TrendingUp, Mic, CalendarDays, Network, ArrowRight, X } from 'lucide-react'
import { VisitorRegistrationForm } from '@/components/forms/VisitorRegistrationForm'
import { ExhibitorRegistrationForm } from '@/components/forms/ExhibitorRegistrationForm'

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')
  const [showVisitorForm, setShowVisitorForm] = useState(false)
  const [showExhibitorForm, setShowExhibitorForm] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Visitor Registration Modal */}
      {showVisitorForm && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
          <VisitorRegistrationForm onClose={() => setShowVisitorForm(false)} />
        </div>
      )}

      {/* Exhibitor Registration Modal */}
      {showExhibitorForm && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
          <ExhibitorRegistrationForm onClose={() => setShowExhibitorForm(false)} />
        </div>
      )}

      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                  <span className="text-primary-foreground font-bold text-lg">LID</span>
                </div>
                <div className="hidden sm:block">
                  <div className="font-bold text-sm tracking-tight">LOGISTIC INNOVATION</div>
                  <div className="text-xs text-muted-foreground">NICARAGUA 2026</div>
                </div>
              </div>
            </div>

            <NavigationMenu className="hidden md:flex">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Información</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <a
                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                            href="#about"
                          >
                            <CalendarDays className="h-6 w-6" />
                            <div className="mb-2 mt-4 text-lg font-medium">
                              Logistic Innovation Day
                            </div>
                            <p className="text-sm leading-tight text-muted-foreground">
                              El evento de logística más importante de Nicaragua
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#sectors" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Sectores Representados</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Logística, transporte, intralogística y supply chain
                          </p>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#contact" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Contacto</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Contáctanos para más información
                          </p>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Exponer</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      <li>
                        <NavigationMenuLink href="#why-exhibit" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">¿Por qué Exponer?</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Conecta con líderes del sector
                          </p>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#packages" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Paquetes y Precios</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Encuentra la opción perfecta para tu empresa
                          </p>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Visitar</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      <li>
                        <NavigationMenuLink href="#why-visit" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">¿Por qué Visitar?</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Descubre las últimas innovaciones
                          </p>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#companies" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Empresas Participantes</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Líderes del sector logístico
                          </p>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Knowledge</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-3 p-4">
                      <li>
                        <NavigationMenuLink href="#program" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Programa Knowledge</div>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#speakers" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Speakers</div>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>Networking</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[300px] gap-3 p-4">
                      <li>
                        <NavigationMenuLink href="#agenda" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Agenda de Eventos</div>
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink href="#networking" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Oportunidades de Networking</div>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                EN
              </Button>
              <Button size="sm" onClick={() => setShowVisitorForm(true)}>
                Registro
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Image Background */}
      <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-logistics.png"
            alt="Modern warehouse logistics operations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-primary-foreground">
            <Badge className="mb-6 bg-white/20 hover:bg-white/30 text-white border-white/30">
              <Calendar className="w-3 h-3 mr-2" />
              18-19 de Abril, 2026
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Soluciones inteligentes que mueven el mundo
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
              La feria de referencia en logística, transporte, intralogística y supply chain de Nicaragua y Centroamérica
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 bg-white text-primary hover:bg-white/90" onClick={() => setShowVisitorForm(true)}>
                Registro de Visitantes
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white/20" onClick={() => setShowExhibitorForm(true)}>
                Solicita tu Stand
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
              <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <Users className="w-8 h-8 mx-auto mb-2 text-white" />
                <div className="text-3xl font-bold mb-1 text-white">+150</div>
                <div className="text-sm text-white/80">Empresas</div>
              </div>
              <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <Mic className="w-8 h-8 mx-auto mb-2 text-white" />
                <div className="text-3xl font-bold mb-1 text-white">+50</div>
                <div className="text-sm text-white/80">Speakers</div>
              </div>
              <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <CalendarDays className="w-8 h-8 mx-auto mb-2 text-white" />
                <div className="text-3xl font-bold mb-1 text-white">+30</div>
                <div className="text-sm text-white/80">Eventos</div>
              </div>
              <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-white" />
                <div className="text-3xl font-bold mb-1 text-white">+80</div>
                <div className="text-sm text-white/80">Innovaciones</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Image */}
      <section id="about" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4">SOBRE EL EVENTO</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Logistic Innovation Day 2026</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  El punto de encuentro para los profesionales del sector logístico en Nicaragua
                </p>
                <p className="text-muted-foreground mb-6">
                  Logistic Innovation Day reúne a los líderes más influyentes de la industria logística, transporte y supply chain en un evento único donde se presentan las últimas innovaciones, tecnologías y tendencias que están transformando el sector.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <Card>
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle>Ubicación</CardTitle>
                      <CardDescription>Gran Hotel Managua</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        El centro de convenciones más importante de Nicaragua
                      </p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        18-19 de Abril, 2026
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle>Asistentes</CardTitle>
                      <CardDescription>Profesionales del sector</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        Más de 3,000 profesionales de toda Centroamérica
                      </p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Network className="w-4 h-4 mr-2" />
                        Networking estratégico
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="relative">
                <img
                  src="/images/distribution-center.png"
                  alt="Distribution center operations"
                  className="rounded-lg shadow-2xl w-full h-auto"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-xl hidden md:block">
                  <div className="text-3xl font-bold">2026</div>
                  <div className="text-sm">Edición inaugural</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operations Gallery Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">OPERACIONES</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Innovación en Operaciones Logísticas</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Descubre las últimas tendencias y tecnologías que están revolucionando la industria
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/images/warehouse-operations.png"
                    alt="Warehouse operations"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Automatización de Almacenes</CardTitle>
                  <CardDescription>Sistemas inteligentes de almacenaje</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Descubre cómo la automatización y la robótica están transformando la gestión de inventarios y la eficiencia operativa.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/images/automated-warehouse.png"
                    alt="Automated warehouse systems"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Tecnología de Punta</CardTitle>
                  <CardDescription>Innovación en cada proceso</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Desde sistemas de gestión hasta robótica avanzada, explorá las soluciones que definen el futuro de la logística.
                  </p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/images/inventory-management.png"
                    alt="Inventory management systems"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Gestión Inteligente</CardTitle>
                  <CardDescription>Control total de tu inventario</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Soluciones avanzadas de rastreo y gestión que optimizan la cadena de suministro de extremo a extremo.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Supply Chain Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img
                  src="/images/shipping-containers.png"
                  alt="Port operations and shipping"
                  className="rounded-lg shadow-2xl w-full h-auto"
                />
              </div>
              <div className="order-1 lg:order-2">
                <Badge className="mb-4">SUPPLY CHAIN</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Redes Globales de Suministro</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  Conectando proveedores, manufactura y distribución en una red integrada
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Network className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Integración End-to-End</h4>
                      <p className="text-sm text-muted-foreground">
                        Plataformas unificadas que conectan cada eslabón de la cadena de suministro
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Analytics en Tiempo Real</h4>
                      <p className="text-sm text-muted-foreground">
                        Dashboards interactivos con métricas clave para toma de decisiones informada
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CalendarDays className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Planificación Predictiva</h4>
                      <p className="text-sm text-muted-foreground">
                        IA y machine learning para anticipar demanda y optimizar recursos
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team and Networking Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4">NETWORKING</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Conecta con Líderes del Sector</h2>
                <p className="text-xl text-muted-foreground mb-6">
                  Genera oportunidades de negocio con profesionales clave de toda la industria
                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">CEO y Directores de Operaciones</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Gerentes de Supply Chain</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Directores de Logística</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Proveedores de Tecnología</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Consultores Especializados</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Empresas de Transporte</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Operadores Portuarios</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Soluciones 3PL & 4PL</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <img
                  src="/images/logistics-team.png"
                  alt="Logistics professionals networking"
                  className="rounded-lg shadow-2xl w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Exhibit Section */}
      <section id="why-exhibit" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">EXPOSITORES</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Por qué Exponer?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Maximiza tu presencia y genera oportunidades de negocio
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                {
                  title: 'Visibilidad',
                  desc: 'Presenta tus productos y servicios a más de 3,000 profesionales del sector'
                },
                {
                  title: 'Networking',
                  desc: 'Conecta con clientes potenciales y socios estratégicos'
                },
                {
                  title: 'Liderazgo',
                  desc: 'Posiciona tu marca como referente en el mercado logístico'
                },
                {
                  title: 'Conocimiento',
                  desc: 'Aprende sobre las últimas tendencias y necesidades del mercado'
                },
                {
                  title: 'Negocios',
                  desc: 'Cierra acuerdos comerciales durante y después del evento'
                },
                {
                  title: 'Medios',
                  desc: 'Cobertura mediática y exposición en redes sociales'
                },
              ].map((item, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                        <span className="text-primary-foreground font-bold text-sm">{index + 1}</span>
                      </div>
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button size="lg" className="text-lg px-8" onClick={() => setShowExhibitorForm(true)}>
                Solicita tu Stand
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4">PAQUETES</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Paquetes de Exposición</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Encuentra la opción perfecta para tu empresa
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-xl">Paquete Básico</CardTitle>
                  <CardDescription>Ideal para PYMES y startups</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$2,500</span>
                    <span className="text-muted-foreground ml-1">USD</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {['Stand de 9m² (3x3)', '1 mesa y 2 sillas', '1 enchufe eléctrico', 'Listado en catálogo', '2 credenciales', 'WiFi básico'].map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6" variant="outline" onClick={() => setShowExhibitorForm(true)}>
                    Seleccionar
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-semibold">
                  Más Popular
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">Paquete Profesional</CardTitle>
                  <CardDescription>Perfecto para crecimiento</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-primary">$5,000</span>
                    <span className="text-muted-foreground ml-1">USD</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {['Stand de 18m² (6x3)', '2 mesas y 4 sillas', '2 enchufes eléctricos', 'Listado destacado', '4 credenciales', 'WiFi alta velocidad', '1 acceso VIP', 'Logo en material'].map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6" onClick={() => setShowExhibitorForm(true)}>
                    Seleccionar
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-xl">Paquete Premium</CardTitle>
                  <CardDescription>Máxima visibilidad</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$10,000</span>
                    <span className="text-muted-foreground ml-1">USD</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {['Stand de 36m² personalizado', 'Mobiliario premium', 'Electricidad y red', 'Página destacada', '8 credenciales', 'WiFi dedicado', 'Acceso VIP ilimitado', 'Redes sociales', 'Oportunidad patrocinio', 'Networking exclusivo'].map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6" variant="outline" onClick={() => setShowExhibitorForm(true)}>
                    Seleccionar
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para ser parte del futuro de la logística?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-primary-foreground/90">
              Regístrate ahora o solicita tu stand para asegurar tu lugar en el evento logístico más importante de Centroamérica
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 bg-white text-primary hover:bg-white/90" onClick={() => setShowVisitorForm(true)}>
                Registro de Visitantes
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white/20" onClick={() => setShowExhibitorForm(true)}>
                Solicitar tu Stand
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                    <span className="text-primary-foreground font-bold text-lg">LID</span>
                  </div>
                  <div>
                    <div className="font-bold text-sm tracking-tight">LOGISTIC INNOVATION</div>
                    <div className="text-xs text-muted-foreground">NICARAGUA 2026</div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 max-w-sm">
                  El evento de referencia para profesionales de logística, transporte y supply chain en Nicaragua y Centroamérica.
                </p>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    18-19 Abril, 2026
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    Gran Hotel Managua
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-4">Enlaces Rápidos</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#about" className="hover:text-foreground transition-colors">Información</a></li>
                  <li><a href="#why-exhibit" className="hover:text-foreground transition-colors">Exponer</a></li>
                  <li><a href="#packages" className="hover:text-foreground transition-colors">Paquetes</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors" onClick={() => setShowVisitorForm(true)}>Registro</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4">Contacto</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>info@logisticinnovationday.ni</li>
                  <li>+505 2255-0000</li>
                  <li>Managua, Nicaragua</li>
                </ul>
              </div>
            </div>

            <div className="border-t pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  © 2026 Logistic Innovation Day. Todos los derechos reservados.
                </p>
                <div className="flex gap-4">
                  <Badge variant="outline">ORGANIZADO POR CÁMARA DE LOGÍSTICA</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
