'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { X, CheckCircle2, Loader2, Zap, Star, Crown } from 'lucide-react'

interface ExhibitorRegistrationFormProps {
  onClose: () => void
}

const packages = [
  {
    id: 'basic',
    name: 'Paquete Básico',
    icon: Zap,
    price: 2500,
    description: 'Ideal para PYMES y startups logísticas',
    features: [
      'Stand de 9m² (3x3)',
      '1 mesa y 2 sillas',
      '1 enchufe eléctrico',
      'Listado en catálogo digital',
      '2 credenciales de expositor',
      'WiFi básico',
      'Acceso a área de networking'
    ],
    popular: false
  },
  {
    id: 'professional',
    name: 'Paquete Profesional',
    icon: Star,
    price: 5000,
    description: 'Perfecto para empresas en crecimiento',
    features: [
      'Stand de 18m² (6x3)',
      '2 mesas y 4 sillas',
      '2 enchufes eléctricos',
      'Listado destacado en catálogo',
      '4 credenciales de expositor',
      'WiFi de alta velocidad',
      '1 acceso VIP a conferencias',
      'Logo en material promocional'
    ],
    popular: true
  },
  {
    id: 'premium',
    name: 'Paquete Premium',
    icon: Crown,
    price: 10000,
    description: 'Máxima visibilidad para líderes del sector',
    features: [
      'Stand de 36m² (6x6) personalizado',
      'Mobiliario completo premium',
      'Electricidad y conexión de red',
      'Página destacada en sitio web',
      '8 credenciales de expositor',
      'WiFi dedicado',
      'Acceso VIP ilimitado a conferencias',
      'Mención en redes sociales',
      'Oportunidad de patrocinio',
      'Logo en material promocional destacado',
      'Acceso exclusivo a evento de networking'
    ]
  }
]

const standUpgrades = [
  { id: 'design', name: 'Diseño personalizado de stand', price: 1500 },
  { id: 'furniture', name: 'Mobiliario adicional premium', price: 800 },
  { id: 'led', name: 'Pantalla LED en stand', price: 2000 },
  { id: 'audio', name: 'Sistema de audio para presentaciones', price: 1200 },
  { id: 'storage', name: 'Área de almacenamiento adicional', price: 500 }
]

export function ExhibitorRegistrationForm({ onClose }: ExhibitorRegistrationFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState('professional')
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([])
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    website: '',
    industry: '',
    companySize: '',
    description: '',
    products: '',
    newsletter: false,
    terms: false
  })

  const selectedPackageData = packages.find(p => p.id === selectedPackage) || packages[1]
  const upgradesTotal = selectedUpgrades.reduce((sum, upgradeId) => {
    const upgrade = standUpgrades.find(u => u.id === upgradeId)
    return sum + (upgrade?.price || 0)
  }, 0)
  const totalCost = selectedPackageData.price + upgradesTotal

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))

    setIsLoading(false)
    setIsSuccess(true)
  }

  const handleUpgradeToggle = (upgradeId: string, checked: boolean) => {
    setSelectedUpgrades(prev =>
      checked ? [...prev, upgradeId] : prev.filter(id => id !== upgradeId)
    )
  }

  if (isSuccess) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">¡Solicitud Enviada!</h3>
            <p className="text-muted-foreground mb-4">
              Tu solicitud de paquete {selectedPackageData.name} ha sido recibida.
            </p>
            <p className="text-2xl font-bold mb-6">Total: ${totalCost.toLocaleString()} USD</p>
            <p className="text-sm text-muted-foreground mb-6">
              Nuestro equipo se pondrá en contacto contigo en las próximas 24-48 horas para finalizar el proceso.
            </p>
            <Button onClick={onClose} size="lg">
              Cerrar
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-6xl mx-auto max-h-[90vh] overflow-y-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Registro de Expositor</CardTitle>
            <CardDescription>Selecciona tu paquete y completa la información</CardDescription>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Package Selection */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Selecciona tu Paquete</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {packages.map((pkg) => {
                const Icon = pkg.icon
                const isSelected = selectedPackage === pkg.id
                return (
                  <Card
                    key={pkg.id}
                    className={`cursor-pointer transition-all ${
                      isSelected ? 'border-primary ring-2 ring-primary' : 'hover:border-primary/50'
                    } ${pkg.popular ? 'relative' : ''}`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-semibold">
                        Más Popular
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center justify-center mb-2">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle className="text-lg text-center">{pkg.name}</CardTitle>
                      <CardDescription className="text-center">{pkg.description}</CardDescription>
                      <div className="text-center mt-2">
                        <span className="text-3xl font-bold">${pkg.price.toLocaleString()}</span>
                        <span className="text-sm text-muted-foreground ml-1">USD</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        {pkg.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button
                        type="button"
                        variant={isSelected ? 'default' : 'outline'}
                        className="w-full"
                        onClick={() => setSelectedPackage(pkg.id)}
                      >
                        {isSelected ? 'Seleccionado' : 'Seleccionar'}
                      </Button>
                    </CardFooter>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Stand Upgrades */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Mejoras Adicionales</h3>
            <Card>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {standUpgrades.map((upgrade) => (
                    <div key={upgrade.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                      <Checkbox
                        id={upgrade.id}
                        checked={selectedUpgrades.includes(upgrade.id)}
                        onCheckedChange={(checked) => handleUpgradeToggle(upgrade.id, checked as boolean)}
                      />
                      <div className="flex-1">
                        <Label htmlFor={upgrade.id} className="text-sm font-medium cursor-pointer">
                          {upgrade.name}
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          +${upgrade.price.toLocaleString()} USD
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Total Cost */}
          <Card className="bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-lg font-semibold">Resumen del Pedido</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedPackageData.name} {selectedUpgrades.length > 0 && `+ ${selectedUpgrades.length} mejoras`}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">${totalCost.toLocaleString()} USD</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Company Information */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Información de la Empresa</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Nombre de la Empresa *</Label>
                <Input
                  id="company"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Sitio Web</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="industry">Industria *</Label>
                <Select
                  value={formData.industry}
                  onValueChange={(value) => setFormData({ ...formData, industry: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona industria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="logistics">Logística y Transporte</SelectItem>
                    <SelectItem value="warehousing">Almacenaje</SelectItem>
                    <SelectItem value="technology">Tecnología Logística</SelectItem>
                    <SelectItem value="consulting">Consultoría</SelectItem>
                    <SelectItem value="equipment">Equipamiento</SelectItem>
                    <SelectItem value="other">Otra</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="companySize">Tamaño de la Empresa *</Label>
                <Select
                  value={formData.companySize}
                  onValueChange={(value) => setFormData({ ...formData, companySize: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona tamaño" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-10">1-10 empleados</SelectItem>
                    <SelectItem value="11-50">11-50 empleados</SelectItem>
                    <SelectItem value="51-200">51-200 empleados</SelectItem>
                    <SelectItem value="201-500">201-500 empleados</SelectItem>
                    <SelectItem value="500+">Más de 500 empleados</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descripción de la Empresa *</Label>
              <Textarea
                id="description"
                required
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe brevemente tu empresa y lo que ofreces..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="products">Productos/Servicios a Exhibir *</Label>
              <Textarea
                id="products"
                required
                rows={3}
                value={formData.products}
                onChange={(e) => setFormData({ ...formData, products: e.target.value })}
                placeholder="Describe los productos o servicios que planeas exhibir..."
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Información de Contacto</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Nombre *</Label>
                <Input
                  id="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Apellido *</Label>
                <Input
                  id="lastName"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Corporativo *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="jobTitle">Cargo *</Label>
              <Input
                id="jobTitle"
                required
                value={formData.jobTitle}
                onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
              />
            </div>
          </div>

          {/* Terms and Newsletter */}
          <div className="space-y-4">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="newsletter"
                checked={formData.newsletter}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, newsletter: checked as boolean })
                }
              />
              <Label htmlFor="newsletter" className="text-sm font-normal">
                Deseo recibir información sobre eventos futuros y oportunidades de patrocinio
              </Label>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={formData.terms}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, terms: checked as boolean })
                }
                required
              />
              <Label htmlFor="terms" className="text-sm font-normal">
                Acepto los <a href="#" className="text-primary hover:underline">términos y condiciones del servicio</a>,{' '}
                <a href="#" className="text-primary hover:underline">política de cancelación</a> y la{' '}
                <a href="#" className="text-primary hover:underline">política de privacidad</a> *
              </Label>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isLoading || !formData.terms}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Procesando solicitud...
              </>
            ) : (
              `Enviar Solicitud - $${totalCost.toLocaleString()} USD`
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
