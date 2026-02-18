import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Cpu, Gamepad2, Zap, Clock, Shield, Headphones } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import './HomePage.css'

export const HomePage = () => {
  const features = [
    {
      icon: <Cpu size={32} />,
      title: 'Мощное железо',
      description: 'Последние поколения процессоров Intel и AMD, видеокарты NVIDIA RTX 4000 серии'
    },
    {
      icon: <Gamepad2 size={32} />,
      title: 'Огромная библиотека игр',
      description: 'Более 500 современных игр всех жанров с максимальными настройками графики'
    },
    {
      icon: <Zap size={32} />,
      title: 'Высокая скорость',
      description: 'Гигабитный интернет и игровые мониторы с частотой до 240 Гц'
    },
    {
      icon: <Clock size={32} />,
      title: 'Удобный график',
      description: 'Работаем ежедневно с 10:00 до 23:00, бронирование онлайн 24/7'
    },
    {
      icon: <Shield size={32} />,
      title: 'Безопасность',
      description: 'Охраняемая парковка, камеры видеонаблюдения, личные шкафчики'
    },
    {
      icon: <Headphones size={32} />,
      title: 'Профессиональная периферия',
      description: 'Игровые гарнитуры, механические клавиатуры и точные мыши'
    }
  ]

  const pricing = [
    {
      name: 'Начальный',
      price: '100',
      specs: ['GTX 1660 Super', 'Ryzen 5 5600X', '16GB RAM', '144Hz монитор']
    },
    {
      name: 'Оптимальный',
      price: '150',
      specs: ['RTX 4060 Ti', 'i7-13700K', '16GB RAM', '165Hz монитор'],
      popular: true
    },
    {
      name: 'Продвинутый',
      price: '200',
      specs: ['RTX 4070 Ti', 'Ryzen 9 7900X', '32GB RAM', '165Hz монитор']
    },
    {
      name: 'Премиум',
      price: '250',
      specs: ['RTX 4080', 'i9-13900K', '32GB RAM', '240Hz монитор']
    },
    {
      name: 'VIP',
      price: '350',
      specs: ['RTX 4090', 'i9-14900K', '64GB RAM', '4K 144Hz монитор'],
      vip: true
    }
  ]

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-fade-in">
            <h1 className="hero-title">
              Добро пожаловать в <span className="gradient-text">CyberRoom</span>
            </h1>
            <p className="hero-subtitle">
              Современный компьютерный клуб с профессиональным игровым оборудованием
              и комфортной атмосферой для настоящих геймеров
            </p>
            <div className="hero-actions">
              <Link to="/booking">
                <Button size="lg" icon={<ArrowRight size={20} />}>
                  Забронировать место
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg">
                  Узнать больше
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Почему выбирают нас</h2>
            <p className="section-subtitle">
              Мы предлагаем лучшие условия для комфортной игры
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <Card key={index} hoverable className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Тарифы</h2>
            <p className="section-subtitle">
              Выберите подходящую конфигурацию для максимального удовольствия от игры
            </p>
          </div>

          <div className="pricing-grid">
            {pricing.map((tier, index) => (
              <Card 
                key={index} 
                hoverable 
                className={`pricing-card ${tier.popular ? 'pricing-popular' : ''} ${tier.vip ? 'pricing-vip' : ''}`}
              >
                {tier.popular && <div className="pricing-badge">Популярный</div>}
                {tier.vip && <div className="pricing-badge pricing-badge-vip">VIP</div>}
                
                <h3 className="pricing-name">{tier.name}</h3>
                <div className="pricing-price">
                  <span className="price-amount">{tier.price}</span>
                  <span className="price-currency">₽/час</span>
                </div>
                
                <ul className="pricing-specs">
                  {tier.specs.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>

                <Link to="/booking">
                  <Button 
                    fullWidth 
                    variant={tier.popular || tier.vip ? 'primary' : 'outline'}
                  >
                    Забронировать
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <Card className="cta-card">
            <div className="cta-content">
              <h2>Готовы начать играть?</h2>
              <p>Забронируйте компьютер прямо сейчас и получите незабываемые впечатления</p>
              <Link to="/booking">
                <Button size="lg" icon={<ArrowRight size={20} />}>
                  Забронировать сейчас
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}