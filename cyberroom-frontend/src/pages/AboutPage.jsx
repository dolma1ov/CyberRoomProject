import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Card } from '../components/common/Card'
import './AboutPage.css'

export const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1>О компьютерном клубе CyberRoom</h1>
          <p>Современное пространство для геймеров и киберспортсменов</p>
        </div>

        <section className="about-content">
          <Card className="about-card">
            <h2>Наша миссия</h2>
            <p>
              CyberRoom — это больше чем просто компьютерный клуб. Мы создали пространство,
              где каждый геймер может почувствовать себя профессионалом. Наше оборудование
              топового уровня позволяет наслаждаться любимыми играми на максимальных настройках
              графики с высокой частотой кадров.
            </p>
            <p>
              Мы постоянно обновляем наш парк компьютеров, следим за последними новинками
              в мире игр и киберспорта, и создаем максимально комфортные условия для наших
              посетителей.
            </p>
          </Card>

          <div className="info-grid">
            <Card className="info-card">
              <div className="info-icon">
                <MapPin size={32} />
              </div>
              <h3>Адрес</h3>
              <p>г. Александров, ул. Свердлова, д. 2</p>
              <p className="info-details">
                Удобное расположение в центре города,
                рядом с автобусной остановкой
              </p>
            </Card>

            <Card className="info-card">
              <div className="info-icon">
                <Clock size={32} />
              </div>
              <h3>Режим работы</h3>
              <p>Круглосуточно. Без выходных</p>
              <p className="info-details">
                Бронирование онлайн доступно 24/7
                через наш сайт
              </p>
            </Card>

            <Card className="info-card">
              <div className="info-icon">
                <Phone size={32} />
              </div>
              <h3>Телефон</h3>
              <p>+7 (930) 330-90-22</p>
              <p className="info-details">
                Звоните нам для консультации или
                бронирования по телефону
              </p>
            </Card>

            <Card className="info-card">
              <div className="info-icon">
                <Mail size={32} />
              </div>
              <h3>Email</h3>
              <p>info@cyberroom.com</p>
              <p className="info-details">
                Пишите нам для любых вопросов и
                предложений
              </p>
            </Card>
          </div>

          <Card className="features-card">
            <h2>Что мы предлагаем</h2>
            <div className="features-list">
              <div className="feature-item">
                <h4>🖥️ Топовое оборудование</h4>
                <p>Все компьютеры оснащены последними поколениями процессоров и видеокарт</p>
              </div>
              <div className="feature-item">
                <h4>🎮 Библиотека игр</h4>
                <p>Более 500 современных игр всех жанров с лицензионными копиями</p>
              </div>
              <div className="feature-item">
                <h4>⚡ Высокая скорость</h4>
                <p>Гигабитный интернет и игровые мониторы с частотой до 240 Гц</p>
              </div>
              <div className="feature-item">
                <h4>🎧 Профессиональная периферия</h4>
                <p>Игровые гарнитуры, механические клавиатуры и точные мыши</p>
              </div>
              <div className="feature-item">
                <h4>☕ Кафе-бар</h4>
                <p>Напитки и закуски для длительных игровых сессий</p>
              </div>
              <div className="feature-item">
                <h4>🏆 Турниры</h4>
                <p>Регулярные киберспортивные турниры с призами</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}