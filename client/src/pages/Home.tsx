import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, Star, ShieldCheck, Droplets, 
  Sparkles, Leaf, Clock, ArrowRight, ChevronDown, ShoppingBag
} from "lucide-react";
import { useForm } from "react-form";
import { useToast } from "@/hooks/use-toast";
import { useCreateLead } from "@/hooks/use-leads";
import { PremiumButton } from "@/components/PremiumButton";
import { Button } from "@/components/ui/button";

// Static Assets
import imgHero from '@assets/Amazolé_1_(1)_1772475728531.png';
import imgHeader from '@assets/Cabeçalho_(1)_1772475764003.jpg';
import imgTexture from '@assets/Amazolé_1_(Aberto)_(1)_1772475748319.png';
import imgBeforeAfterFace from '@assets/36_1772475718649.png';
import imgBeforeAfterArmpit from '@assets/2_1772475685492.png';
import imgIngredients from '@assets/4_(1)_1772475707028.png';
import imgCombo from '@assets/10_(1)_1772475773598.png';
import imgJarOpenArm from '@assets/2_(2)_1772475654456.png';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const { toast } = useToast();
  const createLead = useCreateLead();

  const [leadForm, setLeadForm] = useState({ name: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const CHECKOUT_URL = "https://app.coinzz.com.br/checkout/uma-unidade-f95lz-0";

  const scrollToCheckout = () => {
    window.location.href = CHECKOUT_URL;
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.email) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }
    
    setIsSubmitting(true);
    try {
      await createLead.mutateAsync(leadForm);
      window.location.href = CHECKOUT_URL;
    } catch (error: any) {
      // Even if lead capture fails, we want the sale
      window.location.href = CHECKOUT_URL;
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden selection:bg-primary/30">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="font-serif font-bold text-2xl tracking-wide text-foreground">
            Amazo<span className="text-primary">LÉ</span>
          </div>
          <button 
            onClick={scrollToCheckout}
            className="hidden sm:inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold px-5 py-2.5 rounded-full transition-opacity hover:opacity-90"
          >
            Comprar Agora
          </button>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-28 pb-20 lg:pt-40 lg:pb-32 px-4 sm:px-6">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
          
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden" animate="visible" variants={stagger}
              className="max-w-2xl"
            >
              <motion.h1 variants={fadeIn} className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1] mb-6 text-gradient">
                Liberte-se das Manchas e Revele a Verdadeira Beleza da Sua Pele
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
                Fórmula premium que uniformiza o tom da pele, reduz melasma e marcas de acne em semanas. Sinta-se confiante sem maquiagem.
              </motion.p>
              
              <motion.ul variants={stagger} className="space-y-4 mb-10">
                {[
                  "Resultados visíveis nos primeiros 15 dias",
                  "Textura leve de rápida absorção, sem toque oleoso",
                  "Seguro para todos os tipos de pele, inclusive as sensíveis"
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeIn} className="flex items-start gap-3 text-foreground/80">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
              
              <motion.div variants={fadeIn}>
                <PremiumButton onClick={scrollToCheckout} pulse className="text-lg">
                  Quero Minha Pele Renovada Agora
                </PremiumButton>
                <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground">
                  <div className="flex -space-x-2">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-[10px]">👩</div>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="font-bold text-foreground">4.8/5</span>
                    <span>(1.237 avaliações)</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/5 rounded-[40px] rotate-3 transform origin-center" />
                <img 
                  src={imgHero} 
                  alt="AmazoLE Produto" 
                  className="relative z-10 w-full max-w-sm lg:max-w-md object-contain drop-shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROBLEM AGITATION */}
        <section className="py-24 bg-white relative">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl mb-6">
                Cansada de esconder seu rosto <br/> atrás de <span className="text-primary italic">camadas de maquiagem?</span>
              </motion.h2>
              <motion.p variants={fadeIn} className="text-lg text-muted-foreground mb-12">
                Nós sabemos como é frustrante olhar no espelho e ver manchas escuras, melasma ou marcas que parecem nunca desaparecer. A dependência de corretivos afeta sua autoestima e liberdade.
              </motion.p>
            </motion.div>
          </div>
          
          <div className="max-w-6xl mx-auto px-4">
             <div className="grid md:grid-cols-2 gap-8 items-center">
                <motion.img 
                  initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  src={imgHeader} 
                  alt="Pele com manchas" 
                  className="rounded-3xl shadow-lg w-full object-contain bg-secondary/30 max-h-[420px]"
                />
                <motion.div 
                  initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  className="bg-secondary/50 p-8 md:p-12 rounded-3xl"
                >
                  <h3 className="text-2xl font-bold mb-4">O problema não é sua pele. É o tratamento errado.</h3>
                  <p className="text-muted-foreground mb-6">Muitos produtos no mercado agridem a pele com ácidos fortes, causando efeito rebote (as manchas voltam piores). AmazoLE age na raiz do problema, inibindo a produção excessiva de melanina de forma suave e natural.</p>
                  <ul className="space-y-3">
                    <li className="flex gap-2 text-red-800/70"><CheckCircle2 className="w-5 h-5 text-red-500" /> Sem descamação agressiva</li>
                    <li className="flex gap-2 text-red-800/70"><CheckCircle2 className="w-5 h-5 text-red-500" /> Sem efeito rebote</li>
                    <li className="flex gap-2 text-red-800/70"><CheckCircle2 className="w-5 h-5 text-red-500" /> Sem ardência insuportável</li>
                  </ul>
                </motion.div>
             </div>
          </div>
        </section>

        {/* INGREDIENTS / TEXTURE */}
        <section className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.h2 variants={fadeIn} className="text-3xl md:text-4xl mb-6">
                Tecnologia avançada com o toque da <span className="text-primary">Natureza</span>
              </motion.h2>
              <motion.p variants={fadeIn} className="text-lg text-muted-foreground mb-8">
                Nossa fórmula exclusiva combina ativos clareadores de alta performance com extratos botânicos. O resultado? Uma textura luxuosa, aveludada, que sua pele "bebe" instantaneamente.
              </motion.p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Droplets, title: "Hidratação Profunda", desc: "Retém a umidade sem pesar" },
                  { icon: Leaf, title: "Ativos Naturais", desc: "Respeita o microbioma da pele" },
                  { icon: Sparkles, title: "Clareamento Inteligente", desc: "Age apenas onde há hiperpigmentação" },
                  { icon: CheckCircle2, title: "Toque Seco", desc: "Perfeito para usar antes da maquiagem" }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeIn} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 text-primary">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl transform -translate-x-10 translate-y-10" />
              <img src={imgTexture} alt="Textura do Creme" className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl" />
            </motion.div>
          </div>
        </section>

        {/* BEFORE & AFTER */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl mb-4">Resultados que falam por si</h2>
              <p className="text-muted-foreground">Não acredite apenas em nossas palavras. Veja a transformação real na pele de clientes que já usaram AmazoLE.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="bg-secondary/30 p-6 rounded-[2rem]"
              >
                <div className="relative rounded-2xl overflow-hidden mb-6">
                  <img src={imgBeforeAfterFace} alt="Antes e Depois Rosto" className="w-full object-contain max-h-[340px]" />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-semibold">Antes</div>
                  <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-semibold">Depois (45 dias)</div>
                </div>
                <h3 className="text-xl font-bold text-center">Clareamento Facial (Melasma)</h3>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                className="bg-secondary/30 p-6 rounded-[2rem]"
              >
                <div className="relative rounded-2xl overflow-hidden mb-6">
                  <img src={imgBeforeAfterArmpit} alt="Antes e Depois Axila" className="w-full object-contain max-h-[340px]" />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-semibold">Antes</div>
                  <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-semibold">Depois (30 dias)</div>
                </div>
                <h3 className="text-xl font-bold text-center">Clareamento de Áreas Sensíveis</h3>
              </motion.div>
            </div>

            <div className="mt-12 text-center">
               <PremiumButton onClick={scrollToCheckout}>Quero esses resultados para mim</PremiumButton>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-16">Amado por milhares de mulheres</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Luciana M.", city: "São Paulo, SP", text: "Eu já tinha tentado de tudo para o meu melasma. Ácidos, laser... nada funcionava a longo prazo. O AmazoLE foi um divisor de águas. Minha pele está iluminada!" },
                { name: "Camila R.", city: "Curitiba, PR", text: "Uso nas axilas e virilha. Em duas semanas a diferença já era absurda. A textura é maravilhosa e o cheirinho super suave. Recomendo de olhos fechados." },
                { name: "Patricia S.", city: "Belo Horizonte, PR", text: "Comprei o kit com 3 potes. O melhor investimento que fiz em mim mesma este ano. Finalmente consigo sair de casa sem base e corretivo." }
              ].map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-border/50 relative"
                >
                  <div className="flex text-primary mb-4">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{t.name}</h4>
                      <p className="text-xs text-muted-foreground">Compradora Verificada</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW TO USE */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl mb-16">Tão fácil quanto 1, 2, 3...</h2>
            
            <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
              {[
                { step: "1", title: "Limpe", desc: "Lave o rosto ou a área de aplicação com seu sabonete de preferência e seque bem." },
                { step: "2", title: "Aplique", desc: "Pegue uma pequena quantidade do AmazoLE e espalhe com movimentos circulares suaves." },
                { step: "3", title: "Durma", desc: "Recomendamos o uso noturno. Pela manhã, lave a região e aplique protetor solar." }
              ].map((s, i) => (
                <div key={i} className="relative flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-display font-bold mb-6 relative z-10 shadow-lg shadow-primary/30">
                    {s.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-muted-foreground">{s.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px border-t-2 border-dashed border-primary/30 z-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-background">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl text-center mb-12">Dúvidas Frequentes</h2>
            <div className="space-y-4">
              {[
                { q: "Serve para melasma profundo?", a: "Sim! A fórmula do AmazoLE foi desenvolvida especificamente para penetrar nas camadas da pele e inibir a produção de melanina, sendo altamente eficaz para melasma." },
                { q: "Em quanto tempo vejo resultados?", a: "A maioria das nossas clientes relata melhora visível na uniformidade da pele entre 14 e 30 dias de uso contínuo." },
                { q: "Pode ser usado em axilas e virilha?", a: "Absolutamente! É formulado para ser seguro e suave, perfeito para o clareamento de áreas sensíveis do corpo." },
                { q: "Grávidas podem usar?", a: "Embora nossa fórmula seja natural e segura, recomendamos que gestantes e lactantes sempre consultem seu médico antes de iniciar qualquer novo tratamento." },
                { q: "É testado em animais?", a: "Não. AmazoLE é 100% Cruelty-Free (livre de crueldade animal) e vegano." }
              ].map((faq, i) => (
                <FAQItem key={i} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </div>
        </section>

        {/* CHECKOUT / OFFER SECTION */}
        <section id="checkout" className="py-24 bg-zinc-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2574&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay" />
          
          <div className="max-w-5xl mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-display mb-6">Oferta Especial Limitada</h2>
              <div className="inline-flex items-center justify-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full font-bold animate-pulse">
                <Clock className="w-5 h-5" />
                <span>Restam apenas 14 unidades com desconto!</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
              <div className="text-center">
                <img src={imgCombo} alt="Kit AmazoLE" className="w-full max-w-sm mx-auto mb-6 drop-shadow-2xl" />
                <h3 className="text-2xl font-bold mb-2">Tratamento Completo 3 Meses</h3>
                <p className="text-zinc-300 mb-6">O mais escolhido para resultados definitivos.</p>
                <div className="flex flex-col items-center gap-2 mb-4">
                  <span className="text-xl text-zinc-400 line-through">De R$ 197,00</span>
                  <span className="text-5xl font-bold text-primary">R$ 147,00</span>
                </div>
                <p className="text-base font-medium text-zinc-200">12x de R$ 12,25</p>
                <p className="text-sm text-zinc-400 mt-1">ou R$ 147,00 à vista — Frete Grátis</p>
              </div>

              <div className="bg-white text-zinc-900 p-8 rounded-2xl shadow-xl">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <ShoppingBag className="text-primary" />
                  Preencha para garantir o desconto:
                </h3>
                
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Seu Nome Completo</label>
                    <input 
                      type="text" 
                      required
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="Maria Silva"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">Seu Melhor E-mail</label>
                    <input 
                      type="email" 
                      required
                      value={leadForm.email}
                      onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="maria@email.com"
                    />
                  </div>
                  
                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      size="lg" 
                      disabled={isSubmitting}
                      className="w-full h-14 text-lg"
                    >
                      {isSubmitting ? "Processando..." : "Ir para Pagamento Seguro"}
                    </Button>
                    <p className="text-center text-xs text-zinc-500 mt-4 flex items-center justify-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-green-600" />
                      Ambiente 100% Seguro. Seus dados estão protegidos.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 py-12 px-4 text-center text-sm">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <h2 className="font-serif font-bold text-2xl tracking-wide text-white mb-6">Amazo<span className="text-primary">LÉ</span></h2>
          <p className="mb-4 max-w-2xl">
            Este produto não se destina a diagnosticar, tratar, curar ou prevenir qualquer doença. Os resultados podem variar de pessoa para pessoa.
          </p>
          <div className="flex gap-4 justify-center mb-8">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Políticas de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Contato</a>
          </div>
          <p>&copy; {new Date().getFullYear()} AmazoLE. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* STICKY MOBILE CTA */}
      <AnimatePresence>
        {showStickyCTA && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-lg border-t z-50 md:hidden flex justify-center shadow-[0_-10px_20px_rgba(0,0,0,0.05)]"
          >
            <PremiumButton onClick={scrollToCheckout} className="w-full shadow-lg">
              Comprar Agora
            </PremiumButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Custom FAQ Component for perfect styling
function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-border bg-white rounded-2xl overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-foreground hover:bg-secondary/20 transition-colors"
      >
        {question}
        <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-4 text-muted-foreground">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
