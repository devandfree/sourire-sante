import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  ChevronUp,
  Star, 
  CheckCircle2, 
  Menu, 
  X,
  Stethoscope,
  ShieldCheck,
  HeartPulse,
  Calendar,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
              <HeartPulse size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Sourire<span className="text-emerald-600">&</span>Santé</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Services</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Le Cabinet</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Tarifs</a>
            <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Avis</a>
            <a href="#contact" className="px-5 py-2.5 bg-emerald-600 text-white rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-200">Prendre RDV</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Services</a>
              <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Le Cabinet</a>
              <a href="#pricing" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Tarifs</a>
              <a href="#testimonials" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Avis</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-4 text-base font-semibold text-emerald-600">Prendre RDV</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-emerald-100/50 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Cabinet ouvert • Urgences acceptées</span>
            </motion.div>

            <h1 className="text-6xl lg:text-8xl font-serif font-bold text-slate-900 leading-[1] mb-8 tracking-tight">
              L'excellence <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-blue-600 italic">dentaire</span> au <br />
              quotidien.
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Découvrez une nouvelle vision du soin dentaire : sans douleur, ultra-moderne et centrée sur votre bien-être.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-12">
              <motion.a 
                href="#contact"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 flex items-center justify-center gap-3 group"
              >
                Prendre rendez-vous
                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ChevronRight size={14} className="text-white" />
                </div>
              </motion.a>
              
              <motion.a 
                href="#pricing"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold hover:border-emerald-200 hover:bg-emerald-50/30 transition-all flex items-center justify-center gap-3"
              >
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                  <Stethoscope size={20} />
                </div>
                Voir nos tarifs
              </motion.a>
            </div>
            
            <div className="flex items-center gap-8 pt-8 border-t border-slate-100">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <motion.img 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    key={i}
                    src={`https://picsum.photos/seed/patient${i}/100/100`} 
                    alt="Patient" 
                    className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-amber-400 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-500 font-semibold">4.9/5 • Basé sur 850+ avis Google</p>
              </div>
            </div>
          </motion.div>

          {/* Right Visuals */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Main Image Container */}
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                  alt="Cabinet Dentaire" 
                  className="w-full h-[650px] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>

              {/* Floating Bento Cards */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 z-20 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 max-w-[200px]"
              >
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-emerald-200">
                  <ShieldCheck size={24} />
                </div>
                <p className="text-sm font-bold text-slate-900 mb-1">Scanner 3D</p>
                <p className="text-[10px] text-slate-500 leading-relaxed">Précision chirurgicale pour vos implants.</p>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -left-12 z-20 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 flex items-center gap-4"
              >
                <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-200">
                  <Clock size={28} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">RDV Rapide</p>
                  <p className="text-[10px] text-slate-500">Sous 24h pour les urgences.</p>
                </div>
              </motion.div>

              {/* Virtual Tour Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-24 h-24 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center group"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-current border-b-[10px] border-b-transparent ml-1" />
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Soins Préventifs",
      description: "Détartrage, bilan complet et conseils personnalisés pour une hygiène bucco-dentaire irréprochable.",
      icon: <ShieldCheck className="text-emerald-600" size={32} />,
      color: "bg-emerald-50"
    },
    {
      title: "Implantologie",
      description: "Remplacement de dents manquantes par des implants de haute qualité pour un résultat naturel et durable.",
      icon: <Stethoscope className="text-blue-600" size={32} />,
      color: "bg-blue-50"
    },
    {
      title: "Orthodontie",
      description: "Alignement dentaire pour enfants et adultes avec les dernières technologies invisibles (Invisalign).",
      icon: <CheckCircle2 className="text-purple-600" size={32} />,
      color: "bg-purple-50"
    },
    {
      title: "Esthétique Dentaire",
      description: "Blanchiment professionnel et facettes pour redonner de l'éclat et de l'harmonie à votre sourire.",
      icon: <HeartPulse className="text-rose-600" size={32} />,
      color: "bg-rose-50"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4"
        >
          Nos Spécialités
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl lg:text-5xl font-serif font-bold text-slate-900 mb-6"
        >
          Des soins complets pour tous
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 max-w-2xl mx-auto text-lg"
        >
          Nous couvrons l'ensemble des besoins dentaires avec une expertise reconnue et un équipement de dernière génération.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 transition-shadow"
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const TeamModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const team = [
    {
      name: "Dr. Marc Dupont",
      role: "Chirurgien-Dentiste Senior",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=500",
      bio: "Spécialiste en implantologie avec plus de 15 ans d'expérience."
    },
    {
      name: "Dr. Sarah Lefebvre",
      role: "Orthodontiste",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=500",
      bio: "Experte en solutions invisibles pour adultes et enfants."
    },
    {
      name: "Jean-Luc Diallo",
      role: "Assistant Dentaire",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=500",
      bio: "Assure votre confort et l'hygiène irréprochable du cabinet."
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-emerald-600 hover:text-white transition-all z-10"
            >
              <X size={20} />
            </button>

            <div className="p-8 lg:p-12 overflow-y-auto max-h-[90vh]">
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Notre Équipe</h2>
              <p className="text-slate-500 mb-10">Des experts dévoués à votre santé bucco-dentaire.</p>

              <div className="grid md:grid-cols-3 gap-8">
                {team.map((member, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group"
                  >
                    <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[4/5]">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">{member.name}</h3>
                    <p className="text-emerald-600 text-sm font-semibold mb-2">{member.role}</p>
                    <p className="text-slate-500 text-xs leading-relaxed">{member.bio}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section id="about" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.img 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=500" 
                  alt="Dentiste au travail" 
                  className="rounded-3xl h-64 w-full object-cover mt-8 shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <motion.img 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=500" 
                  alt="Équipement moderne" 
                  className="rounded-3xl h-64 w-full object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 100, delay: 0.6 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-600 rounded-full border-8 border-white flex items-center justify-center text-white shadow-2xl z-20"
              >
                <div className="text-center">
                  <span className="text-2xl font-bold block">15+</span>
                  <span className="text-[10px] uppercase font-bold">Années</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">Le Cabinet</h2>
              <h3 className="text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">
                Une équipe passionnée au service de votre santé
              </h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                Fondé en 2008, notre cabinet s'est donné pour mission de transformer l'expérience dentaire. Nous croyons qu'un sourire sain est la base du bien-être général.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Plateau technique de dernière génération (Scanner 3D)",
                  "Approche douce et sans douleur pour les enfants",
                  "Urgences dentaires traitées dans la journée",
                  "Tiers-payant et facilités de paiement"
                ].map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="flex items-center gap-3 text-slate-700 font-medium"
                  >
                    <CheckCircle2 className="text-emerald-500" size={20} />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <motion.button 
                onClick={() => setIsModalOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg flex items-center gap-2"
              >
                Découvrir l'équipe
                <ChevronRight size={20} />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
      <TeamModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sophie Martin",
      role: "Patiente depuis 3 ans",
      text: "Le Dr. Dupont est d'une douceur incroyable. J'avais une phobie du dentiste qui a totalement disparu grâce à son approche pédagogique.",
      image: "https://picsum.photos/seed/sophie/100/100"
    },
    {
      name: "Thomas Bernard",
      role: "Implantologie",
      text: "Résultat impeccable pour mes implants. Le suivi post-opératoire était parfait. Je recommande vivement ce cabinet pour son professionnalisme.",
      image: "https://picsum.photos/seed/thomas/100/100"
    },
    {
      name: "Julie Lefebvre",
      role: "Maman de 2 enfants",
      text: "Mes enfants adorent venir ici ! La salle d'attente est accueillante et l'équipe sait vraiment comment rassurer les plus petits.",
      image: "https://picsum.photos/seed/julie/100/100"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-emerald-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4">Témoignages</h2>
          <h3 className="text-4xl font-serif font-bold mb-6">Ce que disent nos patients</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10"
            >
              <div className="flex text-amber-400 mb-6">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-emerald-50 italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-emerald-400"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-bold">{review.name}</p>
                  <p className="text-xs text-emerald-300">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const prices = [
    { name: "Consultation de base", price: "23€", detail: "Remboursé à 100% par la Sécurité Sociale" },
    { name: "Détartrage complet", price: "43€", detail: "Soin préventif essentiel" },
    { name: "Blanchiment dentaire", price: "à partir de 350€", detail: "Technologie LED haute intensité" },
    { name: "Implant dentaire", price: "sur devis", detail: "Inclus pilier et couronne" },
    { name: "Invisalign (Orthodontie)", price: "sur devis", detail: "Gouttières invisibles" },
    { name: "Urgence dentaire", price: "23€ + soins", detail: "Prise en charge immédiate" }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4 italic">Transparence</h2>
          <h3 className="text-4xl font-serif font-bold text-slate-900 mb-6">Nos Tarifs & Remboursements</h3>
          <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Nous pratiquons des tarifs conventionnés et appliquons le tiers-payant pour vous éviter l'avance de frais sur la part obligatoire.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {prices.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{item.name}</h4>
                <span className="text-xl font-bold text-emerald-600">{item.price}</span>
              </div>
              <p className="text-sm text-slate-500 mb-6">{item.detail}</p>
              <div className="h-px bg-slate-100 w-full mb-6" />
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <ShieldCheck size={14} className="text-emerald-500" />
                Conventionné Secteur 1
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-emerald-600 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-emerald-200">
          <div className="max-w-xl">
            <h4 className="text-2xl font-bold mb-2">Besoin d'un devis personnalisé ?</h4>
            <p className="opacity-90">Pour les travaux complexes (implants, prothèses, orthodontie), nous vous remettons un devis détaillé pour votre mutuelle.</p>
          </div>
          <a 
            href="#contact" 
            className="px-8 py-4 bg-white text-emerald-600 rounded-2xl font-bold hover:bg-emerald-50 transition-all shadow-lg whitespace-nowrap"
          >
            Demander un devis
          </a>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[3rem] shadow-2xl p-12 lg:p-20 text-center border border-emerald-100"
          >
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={40} />
            </div>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-slate-900 mb-4">Demande envoyée !</h2>
            <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">
              Merci pour votre confiance. Notre équipe vous contactera dans les plus brefs délais pour confirmer votre rendez-vous.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all"
            >
              Envoyer une autre demande
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100"
        >
          <div className="grid lg:grid-cols-2">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-12 lg:p-20 bg-slate-50"
            >
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">Contactez-nous</h2>
              
              <div className="space-y-8">
                {[
                  { icon: <MapPin size={24} />, title: "Notre Adresse", text: "12 rue de la Paix, 75002 Paris" },
                  { icon: <Phone size={24} />, title: "Téléphone", text: "01 23 45 67 89" },
                  { icon: <Clock size={24} />, title: "Horaires d'ouverture", text: "Lun - Ven : 09:00 - 19:00", subtext: "Samedi : 09:00 - 13:00" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="flex items-start gap-6"
                  >
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-emerald-600 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 mb-1">{item.title}</p>
                      <p className="text-slate-600">{item.text}</p>
                      {item.subtext && <p className="text-slate-600">{item.subtext}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="mt-12 p-6 bg-emerald-600 rounded-2xl text-white"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Calendar size={24} />
                  <p className="font-bold">Besoin d'une urgence ?</p>
                </div>
                <p className="text-emerald-50 text-sm mb-4">
                  Nous réservons des créneaux quotidiens pour les urgences. Appelez-nous dès l'ouverture.
                </p>
                <motion.a 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="tel:0123456789" 
                  className="block w-full py-3 bg-white text-emerald-600 rounded-xl font-bold text-center hover:bg-emerald-50 transition-colors"
                >
                  Appeler maintenant
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-12 lg:p-20"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Nom complet</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" placeholder="Jean Dupont" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email</label>
                    <input required type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" placeholder="jean@exemple.com" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Téléphone</label>
                    <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" placeholder="06 12 34 56 78" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Service souhaité</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all bg-white">
                      <option>Bilan complet / Détartrage</option>
                      <option>Implantologie</option>
                      <option>Orthodontie</option>
                      <option>Esthétique / Blanchiment</option>
                      <option>Urgence</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Date souhaitée</label>
                    <input required type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Créneau horaire</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all bg-white">
                      <option>Matin (09:00 - 12:00)</option>
                      <option>Déjeuner (12:00 - 14:00)</option>
                      <option>Après-midi (14:00 - 17:00)</option>
                      <option>Soir (17:00 - 19:00)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Message (Optionnel)</label>
                  <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  type="submit"
                  className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Envoyer ma demande de rendez-vous"
                  )}
                </motion.button>
                <p className="text-center text-xs text-slate-400">
                  En envoyant ce formulaire, vous acceptez notre politique de confidentialité.
                </p>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-white mb-6">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <HeartPulse size={18} />
              </div>
              <span className="text-xl font-bold tracking-tight">Sourire<span className="text-emerald-600">&</span>Santé</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Votre cabinet dentaire de confiance au cœur de Paris. Excellence, technologie et bienveillance pour votre santé bucco-dentaire.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Liens Rapides</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#services" className="hover:text-emerald-400 transition-colors">Nos Services</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">Le Cabinet</a></li>
              <li><a href="#testimonials" className="hover:text-emerald-400 transition-colors">Avis Patients</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Prendre RDV</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Détartrage & Soins</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Implants Dentaires</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Blanchiment</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Invisalign</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-sm mb-6">Recevez nos conseils pour un sourire éclatant.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Votre email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm outline-none focus:border-emerald-500 w-full" />
              <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                OK
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p>© 2026 Sourire & Santé. Tous droits réservés.</p>
            <span className="hidden md:block text-white/20">|</span>
            <p className="text-emerald-500 font-medium">Conçu par Steve EMANE</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-4 bg-emerald-600 text-white rounded-2xl shadow-2xl shadow-emerald-200 hover:bg-emerald-700 transition-all group"
          aria-label="Back to top"
        >
          <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
