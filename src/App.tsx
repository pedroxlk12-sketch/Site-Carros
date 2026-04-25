/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Car as CarIcon, 
  Search, 
  Bot, 
  HelpCircle, 
  Menu, 
  Bell, 
  ChevronRight, 
  Calendar, 
  Gauge, 
  Fuel, 
  ArrowRight, 
  ShieldCheck, 
  UserSearch, 
  CreditCard, 
  Send, 
  Paperclip, 
  Home, 
  Settings, 
  MessageSquare, 
  Landmark, 
  ClipboardList, 
  Globe, 
  AtSign, 
  Phone, 
  Heart, 
  SlidersHorizontal, 
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { CARS } from './constants';
import { Car, ChatMessage } from './types';

// --- Components ---

const Header = ({ activePage, setActivePage }: { activePage: string, setActivePage: (p: string) => void }) => (
  <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-[#f6f6f8]/80 dark:bg-[#101522]/80 backdrop-blur-md px-6 lg:px-20 py-4">
    <div className="mx-auto flex max-w-7xl items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActivePage('home')}>
        <CarIcon className="text-primary w-8 h-8" />
        <h2 className="text-xl font-bold tracking-tight uppercase">AutoElite</h2>
      </div>
      <nav className="hidden md:flex items-center gap-8">
        {['home', 'inventory', 'financing', 'concierge'].map((page) => (
          <button 
            key={page}
            onClick={() => setActivePage(page)}
            className={`text-sm font-medium transition-colors capitalize ${activePage === page ? 'text-primary font-bold' : 'hover:text-primary'}`}
          >
            {page === 'concierge' ? (
              <span className="flex items-center gap-1">
                <Bot className="w-4 h-4" />
                Conversa IA
              </span>
            ) : page === 'home' ? 'Início' : page === 'inventory' ? 'Estoque' : 'Financiamento'}
          </button>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <button className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">Entrar</button>
        <button className="bg-primary hover:bg-primary/90 text-white text-sm font-bold py-2 px-6 rounded-lg transition-all">
          Contato
        </button>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="w-full bg-slate-50 dark:bg-slate-900 px-6 py-12 lg:px-20 border-t border-slate-200 dark:border-slate-800">
    <div className="mx-auto max-w-7xl grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <CarIcon className="text-primary w-8 h-8" />
          <h2 className="text-xl font-bold tracking-tight uppercase">AutoElite</h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Líder em veículos premium no Brasil. Experiência, qualidade e confiança para você dirigir o carro dos seus sonhos.
        </p>
        <div className="flex gap-4">
          <button className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-primary hover:text-white transition-colors">
            <Globe className="w-5 h-5" />
          </button>
          <button className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-primary hover:text-white transition-colors">
            <AtSign className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div>
        <h3 className="mb-6 font-bold">Navegação</h3>
        <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
          <li><button className="hover:text-primary transition-colors">Catálogo</button></li>
          <li><button className="hover:text-primary transition-colors">Financiamento</button></li>
          <li><button className="hover:text-primary transition-colors">Test Drive</button></li>
          <li><button className="hover:text-primary transition-colors">Venda seu Carro</button></li>
        </ul>
      </div>
      <div>
        <h3 className="mb-6 font-bold">Suporte</h3>
        <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
          <li><button className="hover:text-primary transition-colors">Central de Ajuda</button></li>
          <li><button className="hover:text-primary transition-colors">Privacidade</button></li>
          <li><button className="hover:text-primary transition-colors">Termos de Uso</button></li>
          <li><button className="hover:text-primary transition-colors">Chat Online</button></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h3 className="font-bold">Newsletter</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">Receba ofertas exclusivas e lançamentos em primeira mão.</p>
        <div className="flex gap-2">
          <input 
            className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 px-4 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
            placeholder="Seu e-mail" 
            type="email" 
          />
          <button className="bg-primary text-white p-2 rounded-lg">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-7xl border-t border-slate-200 dark:border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
      <p>© 2024 AutoElite Motors S.A. Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
    </div>
  </footer>
);

const CarCard = ({ car, onClick }: { car: Car, onClick: () => void, key?: string }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 transition-all hover:shadow-2xl cursor-pointer"
    onClick={onClick}
  >
    <div className="aspect-[16/10] w-full overflow-hidden relative">
      <img 
        alt={car.model} 
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
        src={car.image}
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 left-4">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${car.category === '0km' ? 'bg-emerald-500 text-white' : 'bg-primary text-white'}`}>
          {car.category}
        </span>
      </div>
      <button className="absolute top-4 right-4 h-10 w-10 rounded-full bg-black/20 backdrop-blur-md text-white flex items-center justify-center hover:bg-primary transition-colors">
        <Heart className="w-5 h-5" />
      </button>
    </div>
    <div className="p-6">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-bold">{car.brand} {car.model}</h3>
      </div>
      <div className="mb-4 flex gap-4 text-sm text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {car.year}</span>
        <span className="flex items-center gap-1"><Gauge className="w-4 h-4" /> {car.km.toLocaleString()}km</span>
        <span className="flex items-center gap-1"><Fuel className="w-4 h-4" /> {car.fuel}</span>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-4">
        <span className="text-2xl font-black text-primary">R$ {car.price.toLocaleString('pt-BR')}</span>
        <button className="rounded-lg bg-slate-900 dark:bg-slate-100 p-2 text-white dark:text-slate-900 hover:bg-primary dark:hover:bg-primary transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  </motion.div>
);

// --- Pages ---

const HomePage = ({ onExplore }: { onExplore: () => void }) => (
  <div className="space-y-0">
    <section className="relative w-full px-4 py-8 lg:px-20 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div 
          className="relative flex min-h-[520px] flex-col items-center justify-center overflow-hidden rounded-xl bg-slate-900 p-8 text-center"
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(16, 21, 34, 0.4), rgba(16, 21, 34, 0.8)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="z-10 max-w-3xl space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-black tracking-tight text-white sm:text-6xl"
            >
              Dirija o seu sonho hoje
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-200 sm:text-xl"
            >
              Excelência e performance em cada detalhe. Encontre o veículo perfeito para o seu estilo de vida com condições exclusivas de financiamento.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <button 
                onClick={onExplore}
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all"
              >
                Explorar Catálogo
              </button>
              <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-4 px-8 rounded-lg text-lg border border-white/20 transition-all">
                Agendar Test Drive
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    <section className="w-full px-6 py-16 lg:px-20 lg:py-24 bg-slate-50 dark:bg-slate-900/30">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Por que escolher a AutoElite</h2>
          <p className="max-w-2xl text-slate-600 dark:text-slate-400">Oferecemos uma experiência de compra exclusiva com foco em qualidade, transparência e confiança total em cada quilômetro.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: ShieldCheck, title: 'Garantia Premium', desc: 'Todos os nossos veículos passam por uma inspeção rigorosa de 150 itens antes de chegarem às suas mãos.' },
            { icon: UserSearch, title: 'Atendimento Personalizado', desc: 'Consultores especialistas prontos para entender seu perfil e encontrar o carro dos seus sonhos.' },
            { icon: CreditCard, title: 'Financiamento Facilitado', desc: 'As melhores taxas do mercado com aprovação rápida e sem burocracia, direto com os maiores bancos.' }
          ].map((item, i) => (
            <div key={i} className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50 p-8 transition-all hover:shadow-xl hover:border-primary/50">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="w-full px-6 py-16 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Destaques da Semana</h2>
            <p className="text-slate-600 dark:text-slate-400">Confira as ofertas exclusivas que acabaram de chegar ao nosso pátio.</p>
          </div>
          <button onClick={onExplore} className="text-primary font-bold flex items-center gap-2 hover:underline">
            Ver estoque completo
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {CARS.slice(0, 3).map((car) => (
            <CarCard key={car.id} car={car} onClick={onExplore} />
          ))}
        </div>
      </div>
    </section>
  </div>
);

const InventoryPage = () => {
  const [filter, setFilter] = useState('');
  const [brand, setBrand] = useState('Todas as Marcas');
  
  const filteredCars = CARS.filter(car => {
    const matchesSearch = car.model.toLowerCase().includes(filter.toLowerCase()) || car.brand.toLowerCase().includes(filter.toLowerCase());
    const matchesBrand = brand === 'Todas as Marcas' || car.brand === brand;
    return matchesSearch && matchesBrand;
  });

  return (
    <div className="px-6 lg:px-20 py-8 max-w-7xl mx-auto w-full">
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-2">Encontre o carro dos seus sonhos</h2>
        <p className="text-slate-500 dark:text-slate-400">Explore mais de 500 veículos premium revisados e com garantia.</p>
        
        <div className="mt-8 bg-white dark:bg-slate-900 p-6 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Busca Geral</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full pl-10 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg focus:ring-primary focus:border-primary py-2.5" 
                  placeholder="Marca, modelo ou palavra-chave..." 
                  type="text" 
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Marca</label>
              <select 
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg focus:ring-primary focus:border-primary py-2.5"
              >
                <option>Todas as Marcas</option>
                {Array.from(new Set(CARS.map(c => c.brand))).map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Ano</label>
              <select className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg focus:ring-primary focus:border-primary py-2.5">
                <option>Todos</option>
                <option>2024</option>
                <option>2023</option>
                <option>2022</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2">
                <SlidersHorizontal className="w-5 h-5" />
                Filtrar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold">Estoque Disponível <span className="text-slate-400 font-normal ml-2">({filteredCars.length} resultados)</span></h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} onClick={() => {}} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const FinancingPage = () => {
  const [selectedCar, setSelectedCar] = useState(CARS[0]);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [term, setTerm] = useState(48);
  const apr = 4.2;

  const downPayment = (selectedCar.price * downPaymentPercent) / 100;
  const loanAmount = selectedCar.price - downPayment;
  const monthlyRate = apr / 100 / 12;
  const monthlyPayment = (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term));
  const totalPaid = monthlyPayment * term + downPayment;
  const totalInterest = totalPaid - selectedCar.price;

  return (
    <div className="px-6 lg:px-20 py-10 max-w-7xl mx-auto w-full">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tighter mb-4">Simulador de Financiamento</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl">Calcule suas parcelas mensais instantaneamente. Personalize seu plano e obtenha pré-aprovação em minutos.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="flex items-center justify-center bg-primary text-white rounded-full w-8 h-8 text-sm">1</span>
              Escolha seu Veículo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Modelo</label>
                <select 
                  value={selectedCar.id}
                  onChange={(e) => setSelectedCar(CARS.find(c => c.id === e.target.value) || CARS[0])}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent p-4 text-base focus:ring-2 focus:ring-primary outline-none"
                >
                  {CARS.map(car => (
                    <option key={car.id} value={car.id}>{car.brand} {car.model} - R$ {car.price.toLocaleString('pt-BR')}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Condição</label>
                <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  <button className="flex-1 py-2 bg-white dark:bg-slate-700 rounded-md shadow-sm text-sm font-bold">Novo</button>
                  <button className="flex-1 py-2 text-sm font-medium">Seminovo</button>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="flex items-center justify-center bg-primary text-white rounded-full w-8 h-8 text-sm">2</span>
              Detalhes do Investimento
            </h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium">Entrada</label>
                  <span className="text-primary font-bold">R$ {downPayment.toLocaleString('pt-BR')} ({downPaymentPercent}%)</span>
                </div>
                <input 
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" 
                  max="80" min="10" step="5"
                  type="range" 
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Prazo (Meses)</label>
                  <select 
                    value={term}
                    onChange={(e) => setTerm(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent p-4 text-base focus:ring-2 focus:ring-primary outline-none"
                  >
                    <option value={12}>12 Meses</option>
                    <option value={24}>24 Meses</option>
                    <option value={36}>36 Meses</option>
                    <option value={48}>48 Meses</option>
                    <option value={60}>60 Meses</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Taxa de Juros (a.a.)</label>
                  <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg px-4 bg-slate-50 dark:bg-slate-800/50 h-[58px]">
                    <span className="text-lg font-bold">{apr}%</span>
                    <span className="ml-auto text-xs text-slate-500">Estimada fixa</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 flex flex-col gap-6">
            <div className="bg-primary text-white p-8 rounded-xl shadow-2xl shadow-primary/20">
              <p className="text-sm uppercase tracking-widest opacity-80 mb-2">Parcela Mensal Estimada</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-black">R$ {monthlyPayment.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                <span className="text-xl opacity-80">/mês</span>
              </div>
              <div className="space-y-4 border-t border-white/10 pt-6 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">Valor Financiado</span>
                  <span className="font-bold">R$ {loanAmount.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">Total de Juros</span>
                  <span className="font-bold">R$ {totalInterest.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-70">Taxa de Abertura</span>
                  <span className="font-bold">R$ 0</span>
                </div>
              </div>
              <button className="w-full bg-white text-primary hover:bg-slate-100 transition-colors py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2">
                Pré-aprovar Crédito
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ConciergePage = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Bem-vindo à AutoElite. Como posso ajudar você hoje?", timestamp: '09:41 AM' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(12);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [userName, setUserName] = useState('');
  const [isAskingName, setIsAskingName] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const OWNER_PHONE = '5577991249019';

  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedTime) {
      alert("Por favor, selecione uma data e um horário.");
      return;
    }

    setMessages(prev => [...prev, { 
      role: 'model', 
      text: `Excelente escolha para o dia ${selectedDate} às ${selectedTime}. Para que eu possa encaminhar seu agendamento para a nossa Diretoria, qual é o seu nome completo?`, 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }]);
    setIsAskingName(true);
  };

  const sendToWhatsApp = (name: string) => {
    const message = `*NOVO AGENDAMENTO - AUTOELITE*\n\n👤 *Cliente:* ${name}\n📅 *Data:* ${selectedDate} de Março\n🕒 *Horário:* ${selectedTime}\n\n_Enviado via Concierge IA_`;
    const whatsappUrl = `https://wa.me/${OWNER_PHONE}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');

    if (isAskingName) {
      setUserName(currentInput);
      setIsAskingName(false);
      setIsTyping(true);
      
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { 
          role: 'model', 
          text: `Obrigado, ${currentInput}. Estou gerando o protocolo e abrindo seu contato direto com a nossa Diretoria agora mesmo.`, 
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        }]);
        sendToWhatsApp(currentInput);
      }, 1000);
      return;
    }

    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const prompt = `Você é o Concierge IA da AutoElite. 
      Sua comunicação deve ser OBJETIVA, PROFISSIONAL e ELEGANTE.
      Não use saudações longas após a primeira mensagem. Vá direto ao ponto.
      Responda em português de forma concisa.
      Aqui está nosso estoque: ${JSON.stringify(CARS)}.
      Pergunta: ${input}`;

      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      const responseText = result.text || "Desculpe, tive um problema ao processar sua solicitação.";
      
      const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Erro ao conectar com a IA. Por favor, tente novamente.", timestamp: 'Agora' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-1 overflow-hidden h-[calc(100vh-80px)]">
      <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark p-6 gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu</h3>
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Home className="w-5 h-5" />
            <span className="text-sm font-medium">Dashboard</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary text-white shadow-lg shadow-primary/20">
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm font-medium">AI Assistant</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-medium">Bookings</span>
          </button>
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Settings</span>
          </button>
          
          <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
            <button 
              onClick={() => window.open(`https://wa.me/5577991249019?text=Olá! Gostaria de falar diretamente com a diretoria da AutoElite.`, '_blank')}
              className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20"
            >
              <Phone className="w-4 h-4" />
              Falar com Diretoria
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-50 dark:bg-[#0c101a]">
        <div className="flex-1 flex flex-col min-w-0 border-r border-slate-200 dark:border-slate-800">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            <div className="flex justify-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">Hoje</span>
            </div>
            
            {messages.map((msg, i) => (
              <div key={i} className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`size-10 rounded-full flex items-center justify-center text-white shrink-0 ${msg.role === 'model' ? 'bg-primary' : 'bg-slate-600'}`}>
                  {msg.role === 'model' ? <Bot className="w-6 h-6" /> : <UserSearch className="w-6 h-6" />}
                </div>
                <div className={`flex flex-col gap-2 max-w-[80%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                  <div className={`p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 ${msg.role === 'model' ? 'bg-white dark:bg-slate-800 rounded-tl-none' : 'bg-primary text-white rounded-tr-none'}`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 ml-1">{msg.timestamp}</span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-start gap-4">
                <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl rounded-tl-none shadow-sm border border-slate-200 dark:border-slate-700">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2">
              <button className="text-slate-400 hover:text-primary">
                <Paperclip className="w-5 h-5" />
              </button>
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 text-slate-900 dark:text-slate-100 outline-none" 
                placeholder="Digite sua mensagem..." 
                type="text" 
              />
              <button 
                onClick={handleSend}
                className="bg-primary text-white size-10 rounded-lg flex items-center justify-center shadow-lg shadow-primary/30"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[400px] flex flex-col bg-white dark:bg-background-dark overflow-y-auto custom-scrollbar p-6">
          <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
            <Calendar className="text-primary w-6 h-6" />
            Agendar Visita
          </h3>
          <div className="space-y-8">
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold">Março 2026</p>
                <div className="flex gap-2">
                  <button className="size-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="size-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
                  <span key={`${d}-${i}`} className="text-[10px] font-bold text-slate-400 uppercase">{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 31 }).map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setSelectedDate(i + 1)}
                    className={`h-10 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${selectedDate === i + 1 ? 'bg-primary text-white font-bold' : 'hover:bg-primary/10'}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-bold mb-4">Horários Disponíveis</p>
              <div className="grid grid-cols-2 gap-3">
                {['09:00', '10:30', '13:00', '14:30', '16:00', '17:30'].map(t => (
                  <button 
                    key={t} 
                    onClick={() => setSelectedTime(t)}
                    className={`py-2.5 rounded-lg border text-sm font-medium transition-colors ${selectedTime === t ? 'border-primary bg-primary/5 text-primary' : 'border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleConfirmBooking}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
            >
              Confirmar Agendamento
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="flex flex-col min-h-screen">
      <Header activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activePage === 'home' && <HomePage onExplore={() => setActivePage('inventory')} />}
            {activePage === 'inventory' && <InventoryPage />}
            {activePage === 'financing' && <FinancingPage />}
            {activePage === 'concierge' && <ConciergePage />}
          </motion.div>
        </AnimatePresence>
      </main>

      {activePage !== 'concierge' && <Footer />}
    </div>
  );
}
