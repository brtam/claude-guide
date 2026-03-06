/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Layout, 
  CreditCard, 
  FolderKanban, 
  Brain, 
  Code2, 
  Cpu, 
  Zap, 
  Network, 
  Mic2, 
  Lightbulb,
  Menu,
  X,
  ChevronRight,
  Search,
  ExternalLink,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SECTIONS = [
  { id: 'interface', title: '1. Interface claude.ai', icon: Layout },
  { id: 'pro', title: '2. Claude Pro e Planos', icon: CreditCard },
  { id: 'projects', title: '3. Projects & Workspaces', icon: FolderKanban },
  { id: 'memory', title: '4. Memória Persistente', icon: Brain },
  { id: 'artifacts', title: '5. Artifacts Interativos', icon: Code2 },
  { id: 'models', title: '6. Modelos: Opus, Sonnet, Haiku', icon: Cpu },
  { id: 'api', title: '7. API e Integrações', icon: Zap },
  { id: 'mcp', title: '8. MCP: Protocolo Universal', icon: Network },
  { id: 'voice-research', title: '9. Modo Voz e Research', icon: Mic2 },
  { id: 'tips', title: '10. Dicas de Economia', icon: Lightbulb },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('interface');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = SECTIONS.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Layout className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-slate-800 tracking-tight">Claude Wiki</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 bg-white border-r border-slate-200 z-40 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <Layout className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight">Claude Guide</h1>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">v2025-2026</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${activeSection === section.id 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-100' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <section.icon size={18} className={activeSection === section.id ? 'text-indigo-600' : 'text-slate-400'} />
                {section.title}
              </button>
            ))}
          </nav>

          <div className="p-6 border-t border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-3">
              <Clock size={14} />
              ATUALIZADO MARÇO 2026
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-widest">
              Documentação Técnica Anthropic
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 pt-24 lg:pt-12 pb-24 px-6 lg:px-16 max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-4 border border-emerald-100">
              <CheckCircle2 size={14} />
              GUIA COMPLETO
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1]">
              Guia Completo do <span className="text-indigo-600">Claude</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-2xl">
              O Claude evoluiu de um chatbot para uma plataforma de trabalho completa. 
              Esta documentação técnica cobre todos os recursos disponíveis na interface claude.ai.
            </p>
          </div>

          <div className="space-y-24" ref={contentRef}>
            {/* Section 1 */}
            <section id="interface" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                  <Layout size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">A interface claude.ai</h2>
              </div>
              <div className="prose prose-slate max-w-none">
                <p className="text-lg text-slate-600 mb-6">
                  Disponível em quatro plataformas: <strong>web, desktop (macOS/Windows), iOS e Android</strong>. 
                  Todas sincronizam conversas automaticamente via conta do utilizador.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <Search size={18} className="text-indigo-500" />
                      Search and Tools
                    </h3>
                    <p className="text-sm text-slate-600">
                      Localizado na parte inferior esquerda, controla web search, modo Research, conectores MCP e ferramentas por conversa.
                    </p>
                  </div>
                  <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                      <Code2 size={18} className="text-indigo-500" />
                      Painel de Artifacts
                    </h3>
                    <p className="text-sm text-slate-600">
                      Aparece ao lado do chat para gerar código, documentos e aplicações React interativas com controle de versões.
                    </p>
                  </div>
                </div>
                <div className="mt-8 p-6 bg-slate-900 text-white rounded-2xl">
                  <h4 className="font-bold mb-4 flex items-center gap-2 text-indigo-300">
                    <ChevronRight size={18} />
                    Upload de Ficheiros
                  </h4>
                  <p className="text-slate-300 text-sm mb-4">
                    Suporta PDF, DOCX, XLSX (até 30 MB), CSV, TXT, ficheiros de código e imagens.
                  </p>
                  <ul className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <li className="flex items-center gap-2 bg-slate-800 p-2 rounded">
                      <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                      Gratuito: 5 ficheiros/chat
                    </li>
                    <li className="flex items-center gap-2 bg-slate-800 p-2 rounded">
                      <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                      Pro: Ilimitado
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 2 */}
            <section id="pro" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                  <CreditCard size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Claude Pro e Planos</h2>
              </div>
              <div className="overflow-hidden border border-slate-200 rounded-2xl shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-4 font-bold text-slate-900">Recurso</th>
                      <th className="p-4 font-bold text-slate-900">Gratuito</th>
                      <th className="p-4 font-bold text-indigo-600">Pro (US$ 20/mês)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-4 text-sm font-medium text-slate-700">Modelos</td>
                      <td className="p-4 text-sm text-slate-500">Haiku 4.5</td>
                      <td className="p-4 text-sm text-slate-900 font-semibold">Opus 4.6, Sonnet 4.6</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-sm font-medium text-slate-700">Volume de uso</td>
                      <td className="p-4 text-sm text-slate-500">Base</td>
                      <td className="p-4 text-sm text-slate-900 font-semibold">5x mais</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-sm font-medium text-slate-700">Projects</td>
                      <td className="p-4 text-sm text-slate-500">Até 5</td>
                      <td className="p-4 text-sm text-slate-900 font-semibold">Ilimitados</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-sm font-medium text-slate-700">Web Search</td>
                      <td className="p-4 text-sm text-slate-500">Limitado</td>
                      <td className="p-4 text-sm text-slate-900 font-semibold">Completo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3 */}
            <section id="projects" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
                  <FolderKanban size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Projects: Workspaces</h2>
              </div>
              <div className="bg-amber-50/50 border border-amber-100 p-8 rounded-3xl">
                <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                  Espaços de trabalho autocontidos. Cada projeto mantém o seu próprio histórico, base de conhecimento e instruções personalizadas.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="bg-white px-4 py-2 rounded-full border border-amber-200 text-amber-800 text-sm font-bold">
                    Cache Inteligente
                  </div>
                  <div className="bg-white px-4 py-2 rounded-full border border-amber-200 text-amber-800 text-sm font-bold">
                    Base de 30MB/ficheiro
                  </div>
                  <div className="bg-white px-4 py-2 rounded-full border border-amber-200 text-amber-800 text-sm font-bold">
                    Instruções Customizadas
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="memory" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl">
                  <Brain size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Memória Persistente</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <p className="text-slate-600 leading-relaxed">
                    Permite ao Claude reter informações entre conversas, construindo um perfil persistente do utilizador.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-slate-700">
                      <div className="mt-1 text-purple-500"><CheckCircle2 size={16} /></div>
                      Totalmente Opt-in (você decide o que ele lembra)
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-700">
                      <div className="mt-1 text-purple-500"><CheckCircle2 size={16} /></div>
                      Resumos automáticos de contexto profissional
                    </li>
                    <li className="flex items-start gap-2 text-sm text-slate-700">
                      <div className="mt-1 text-purple-500"><CheckCircle2 size={16} /></div>
                      Memória isolada por projeto
                    </li>
                  </ul>
                </div>
                <div className="bg-purple-600 rounded-3xl p-8 text-white flex flex-col justify-center items-center text-center">
                  <Brain size={48} className="mb-4 opacity-50" />
                  <p className="font-bold text-xl mb-2">Disponível Grátis</p>
                  <p className="text-purple-100 text-sm">Desde 2 de março de 2026 para todos os utilizadores.</p>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section id="artifacts" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                  <Code2 size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Artifacts Interativos</h2>
              </div>
              <div className="bg-slate-900 rounded-3xl p-8 text-white">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold">Plataforma de Micro-aplicações</h3>
                  <div className="px-3 py-1 bg-blue-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                    v2.0
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {['React Components', 'Mermaid Diagrams', 'SVG Graphics', 'HTML Pages', 'Syntax Highlighting', 'Inline Editing'].map(item => (
                    <div key={item} className="p-4 bg-slate-800 rounded-xl border border-slate-700 text-sm font-medium hover:border-blue-500 transition-colors cursor-default">
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-slate-800 flex items-center gap-4 text-slate-400 text-sm">
                  <Zap size={20} className="text-amber-400" />
                  <span>Edição inline 4x mais rápida que a regeneração completa.</span>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section id="models" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl">
                  <Cpu size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Modelos Ativos</h2>
              </div>
              <div className="space-y-6">
                <div className="group p-8 bg-white border border-slate-200 rounded-3xl hover:border-rose-300 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-rose-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-black text-slate-900">Claude Opus 4.6</h3>
                    <span className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full">O MAIS INTELIGENTE</span>
                  </div>
                  <p className="text-slate-600 mb-4">Ideal para raciocínio complexo, decisões arquiteturais e problemas novos.</p>
                  <div className="flex items-center gap-2 text-sm font-mono text-slate-400">
                    <ChevronRight size={14} /> Contexto: 200K (1M em beta)
                  </div>
                </div>

                <div className="group p-8 bg-white border border-slate-200 rounded-3xl hover:border-indigo-300 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-indigo-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-black text-slate-900">Claude Sonnet 4.6</h3>
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">EQUILÍBRIO PERFEITO</span>
                  </div>
                  <p className="text-slate-600 mb-4">Preferido para desenvolvimento diário e revisão de código. Latência 50% menor que o Opus.</p>
                </div>

                <div className="group p-8 bg-white border border-slate-200 rounded-3xl hover:border-emerald-300 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-emerald-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-black text-slate-900">Claude Haiku 4.5</h3>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">VELOCIDADE PURA</span>
                  </div>
                  <p className="text-slate-600 mb-4">Ideal para queries rápidas, leitura de ficheiros e tarefas de alto volume.</p>
                </div>
              </div>
            </section>

            {/* Section 7 & 8 */}
            <div className="grid md:grid-cols-2 gap-8">
              <section id="api" className="scroll-mt-24">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
                    <Zap size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">API</h2>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold text-sm mb-1">Prompt Caching</h4>
                    <p className="text-xs text-slate-500">Reduz custos em até 90% e latência em 85%.</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold text-sm mb-1">Batch Processing</h4>
                    <p className="text-xs text-slate-500">Pedidos assíncronos com 50% de desconto.</p>
                  </div>
                </div>
              </section>

              <section id="mcp" className="scroll-mt-24">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                    <Network size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">MCP</h2>
                </div>
                <div className="p-6 bg-indigo-600 rounded-3xl text-white">
                  <p className="text-sm font-medium mb-4">"O USB-C para IA"</p>
                  <p className="text-2xl font-black mb-4">75+ Integrações</p>
                  <div className="flex flex-wrap gap-2">
                    {['Jira', 'Slack', 'Github', 'Postgres'].map(i => (
                      <span key={i} className="text-[10px] bg-white/20 px-2 py-1 rounded font-bold">{i}</span>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Section 9 */}
            <section id="voice-research" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-cyan-100 text-cyan-600 rounded-2xl">
                  <Mic2 size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Modo Voz e Research</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 bg-white border border-slate-200 rounded-3xl">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Mic2 size={20} className="text-cyan-500" />
                    Modo Voz
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Conversas completas por voz com modos hands-free e push-to-talk. 
                    Vozes realistas geradas pela ElevenLabs.
                  </p>
                </div>
                <div className="p-8 bg-white border border-slate-200 rounded-3xl">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Search size={20} className="text-indigo-500" />
                    Research
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Pesquisa agentica em múltiplas etapas. Consulta web e Google Workspace para compilar relatórios com citações inline.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 10 */}
            <section id="tips" className="scroll-mt-24">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                  <Lightbulb size={32} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Dicas de Economia</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { t: 'Seleção Consciente', d: 'Use Haiku 4.5 para tarefas simples e Sonnet para o dia a dia.' },
                  { t: 'Novas Conversas', d: 'Inicie chats novos para evitar reprocessar históricos longos.' },
                  { t: 'Base de Conhecimento', d: 'Use Projects para documentos frequentes (cache inteligente).' },
                  { t: 'Desative Recursos', d: 'Desligue extended thinking e web search se não forem necessários.' }
                ].map((tip, idx) => (
                  <div key={idx} className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl">
                    <h4 className="font-bold text-emerald-900 mb-2">{tip.t}</h4>
                    <p className="text-sm text-emerald-700">{tip.d}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Footer */}
          <footer className="mt-32 pt-12 border-t border-slate-100 text-center">
            <p className="text-slate-400 text-sm mb-4">
              © 2026 Anthropic Guide Wiki. Todos os direitos reservados.
            </p>
            <div className="flex justify-center gap-6">
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><ExternalLink size={20} /></a>
            </div>
          </footer>
        </motion.div>
      </main>

      {/* Scroll to Top Button (Optional) */}
      <AnimatePresence>
        {activeSection !== 'interface' && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-white border border-slate-200 rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:bg-slate-50 z-50"
          >
            <ChevronRight className="-rotate-90" size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E2E8F0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #CBD5E1;
        }
      `}} />
    </div>
  );
}
