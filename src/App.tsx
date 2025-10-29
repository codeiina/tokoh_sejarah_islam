import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, BookOpen, Users, Award, Clock, Sparkles, Info, Instagram, Mail, Youtube } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0d5832] shadow-lg' : 'bg-[#0d5832]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 text-white">
              <span className="text-2xl">🌙</span>
              <span className="font-playfair">Sejarah Islam</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              <button onClick={() => scrollToSection('beranda')} className="text-white hover:text-[#d4af37] transition-colors">Beranda</button>
              <button onClick={() => scrollToSection('pengantar')} className="text-white hover:text-[#d4af37] transition-colors">Pengantar Tokoh</button>
              <button onClick={() => scrollToSection('tokoh')} className="text-white hover:text-[#d4af37] transition-colors">Tokoh-Tokoh</button>
              <button onClick={() => scrollToSection('karya')} className="text-white hover:text-[#d4af37] transition-colors">Peninggalan & Karya</button>
              <button onClick={() => scrollToSection('timeline')} className="text-white hover:text-[#d4af37] transition-colors">Timeline</button>
              <button onClick={() => scrollToSection('eksistensi')} className="text-white hover:text-[#d4af37] transition-colors">Eksistensi Kini</button>
              <button onClick={() => scrollToSection('tentang')} className="text-white hover:text-[#d4af37] transition-colors">Tentang Website</button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="lg:hidden pb-4"
            >
              <div className="flex flex-col gap-3">
                <button onClick={() => scrollToSection('beranda')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Beranda</button>
                <button onClick={() => scrollToSection('pengantar')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Pengantar Tokoh</button>
                <button onClick={() => scrollToSection('tokoh')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Tokoh-Tokoh</button>
                <button onClick={() => scrollToSection('karya')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Peninggalan & Karya</button>
                <button onClick={() => scrollToSection('timeline')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Timeline</button>
                <button onClick={() => scrollToSection('eksistensi')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Eksistensi Kini</button>
                <button onClick={() => scrollToSection('tentang')} className="text-white hover:text-[#d4af37] transition-colors text-left py-2">Tentang Website</button>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1671965315796-44e81832441f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc2xhbWljJTIwbGlicmFyeSUyMGJvb2tzfGVufDF8fHx8MTc2MTI3MTQ1OHww&ixlib=rb-4.1.0&q=80&w=1080')`
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-playfair mb-6"
          >
            Jejak Keilmuan Ibnu Sina & Muhammad Abduh
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 text-gray-200"
          >
            Menelusuri dua tokoh besar Islam yang mengubah dunia melalui ilmu dan pembaruan pemikiran.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              onClick={() => scrollToSection('pengantar')}
              className="bg-[#d4af37] hover:bg-[#b8941f] text-black px-8 py-6"
            >
              Mulai Jelajah
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Pengantar Tokoh */}
      <section id="pengantar" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1676115388797-5f448ad78e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwbWFudXNjcmlwdCUyMGtub3dsZWRnZXxlbnwxfHx8fDE3NjEyNzE0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Manuscript"
                  className="rounded-lg shadow-xl"
                />
              </div>
              <div>
                <h2 className="font-playfair text-[#0d5832] mb-6">📜 Pengantar Tokoh</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Ibnu Sina adalah ilmuwan dan filsuf besar yang dikenal sebagai "Bapak Kedokteran Modern", 
                  sedangkan Muhammad Abduh adalah pembaharu pemikiran Islam yang berperan penting dalam 
                  pendidikan Mesir modern.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Kedua tokoh ini hidup di era yang berbeda namun meninggalkan warisan yang sama-sama 
                  berpengaruh hingga kini. Ibnu Sina menguasai berbagai bidang ilmu pengetahuan dari 
                  kedokteran hingga filsafat, sementara Muhammad Abduh membawa pembaruan dalam pemikiran 
                  Islam modern dengan menggabungkan rasionalitas dan tradisi.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tokoh-Tokoh */}
      <section id="tokoh" className="py-20 px-4 bg-[#f5f5f0]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-[#0d5832] mb-4">👑 Tokoh-Tokoh Besar Islam</h2>
            <p className="text-gray-700">Dua tokoh yang mengubah wajah ilmu pengetahuan dan pemikiran Islam</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Ibnu Sina */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              variants={fadeInUp}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-[#d4af37] border-2 h-full">
                <div className="h-64 bg-gradient-to-br from-[#0d5832] to-[#166043] flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">📚</div>
                    <h3 className="font-playfair">Ibnu Sina</h3>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair text-[#0d5832]">Abu Ali al-Husayn ibn Abdullah ibn Sina</CardTitle>
                  <CardDescription>Bapak Kedokteran Modern</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">📍</span>
                      <div>
                        <p className="text-sm text-gray-600">Lahir</p>
                        <p>980 M – Bukhara</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">⚰️</span>
                      <div>
                        <p className="text-sm text-gray-600">Wafat</p>
                        <p>1037 M – Hamadan</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">🔬</span>
                      <div>
                        <p className="text-sm text-gray-600">Bidang</p>
                        <p>Kedokteran, Filsafat, Astronomi</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">⭐</span>
                      <div>
                        <p className="text-sm text-gray-600">Capaian</p>
                        <p>Penulis Canon of Medicine, Kitab al-Shifa'</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Muhammad Abduh */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              variants={fadeInUp}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-[#d4af37] border-2 h-full">
                <div className="h-64 bg-gradient-to-br from-[#0d5832] to-[#166043] flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">🕌</div>
                    <h3 className="font-playfair">Muhammad Abduh</h3>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-playfair text-[#0d5832]">Muhammad Abduh bin Hasan Khairullah</CardTitle>
                  <CardDescription>Pembaharu Pemikiran Islam Modern</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">📍</span>
                      <div>
                        <p className="text-sm text-gray-600">Lahir</p>
                        <p>1849 M – Mesir</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">⚰️</span>
                      <div>
                        <p className="text-sm text-gray-600">Wafat</p>
                        <p>1905 M – Kairo</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">📖</span>
                      <div>
                        <p className="text-sm text-gray-600">Bidang</p>
                        <p>Pendidikan, Teologi, Filsafat Islam</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#d4af37]">⭐</span>
                      <div>
                        <p className="text-sm text-gray-600">Capaian</p>
                        <p>Reformasi Al-Azhar, penulis Tafsir Al-Manar</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Peninggalan & Karya */}
      <section id="karya" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="font-playfair text-[#0d5832] mb-4">📚 Peninggalan & Karya Besar</h2>
            <p className="text-gray-700">Karya-karya monumental yang mengubah peradaban</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Ibnu Sina - Canon of Medicine */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              variants={fadeInUp}
            >
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                <CardContent className="pt-6">
                  <div className="text-5xl text-center mb-4">⚕️</div>
                  <h3 className="font-playfair text-[#0d5832] text-center mb-2">Canon of Medicine</h3>
                  <p className="text-sm text-gray-600 text-center mb-2">(Al-Qanun fi al-Tibb)</p>
                  <p className="text-sm text-gray-700 text-center">
                    Buku kedokteran paling berpengaruh di dunia Islam dan Eropa selama berabad-abad.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Ibnu Sina - Kitab al-Shifa */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              variants={fadeInUp}
            >
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                <CardContent className="pt-6">
                  <div className="text-5xl text-center mb-4">🧠</div>
                  <h3 className="font-playfair text-[#0d5832] text-center mb-2">Kitab al-Shifa'</h3>
                  <p className="text-sm text-gray-600 text-center mb-2">(The Book of Healing)</p>
                  <p className="text-sm text-gray-700 text-center">
                    Ensiklopedia filsafat dan logika yang mencakup berbagai bidang ilmu pengetahuan.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Muhammad Abduh - Tafsir Al-Manar */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              variants={fadeInUp}
            >
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                <CardContent className="pt-6">
                  <div className="text-5xl text-center mb-4">📖</div>
                  <h3 className="font-playfair text-[#0d5832] text-center mb-2">Tafsir Al-Manar</h3>
                  <p className="text-sm text-gray-600 text-center mb-2">(The Lighthouse Commentary)</p>
                  <p className="text-sm text-gray-700 text-center">
                    Tafsir Al-Qur'an progresif yang menggabungkan rasionalitas dan tradisi Islam.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Muhammad Abduh - Risalat al-Tauhid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              variants={fadeInUp}
            >
              <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-[#d4af37] h-full">
                <CardContent className="pt-6">
                  <div className="text-5xl text-center mb-4">💡</div>
                  <h3 className="font-playfair text-[#0d5832] text-center mb-2">Risalat al-Tauhid</h3>
                  <p className="text-sm text-gray-600 text-center mb-2">(The Theology of Unity)</p>
                  <p className="text-sm text-gray-700 text-center">
                    Buku pemikiran tentang rasionalitas Islam dan konsep tauhid dalam era modern.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-20 px-4 bg-[#f5f5f0]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-[#0d5832] mb-4">📅 Timeline Perjalanan Hidup</h2>
            <p className="text-gray-700">Tahun-tahun penting dalam kehidupan kedua tokoh besar</p>
          </motion.div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#d4af37] hidden md:block"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {/* 980 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <h3 className="font-playfair text-[#0d5832]">980 M</h3>
                    <p className="text-gray-700">Ibnu Sina lahir di Bukhara, Persia (sekarang Uzbekistan)</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-[#d4af37]">
                      <span className="text-2xl">👶</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Ibnu Sina</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 1037 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <div className="bg-white p-4 rounded-lg shadow-md border-r-4 border-[#d4af37] md:inline-block md:ml-auto">
                      <span className="text-2xl">📚</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Ibnu Sina</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <h3 className="font-playfair text-[#0d5832]">1037 M</h3>
                    <p className="text-gray-700">Ibnu Sina wafat di Hamadan setelah meninggalkan warisan ilmu yang luar biasa</p>
                  </div>
                </div>
              </motion.div>

              {/* 1849 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <h3 className="font-playfair text-[#0d5832]">1849 M</h3>
                    <p className="text-gray-700">Muhammad Abduh lahir di Mesir pada masa kolonialisme</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-[#d4af37]">
                      <span className="text-2xl">👶</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Muhammad Abduh</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 1905 M */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <div className="bg-white p-4 rounded-lg shadow-md border-r-4 border-[#d4af37] md:inline-block md:ml-auto">
                      <span className="text-2xl">🕌</span>
                      <p className="text-sm text-gray-600 mt-2">Tokoh: Muhammad Abduh</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#0d5832] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <h3 className="font-playfair text-[#0d5832]">1905 M</h3>
                    <p className="text-gray-700">Muhammad Abduh wafat di Kairo setelah membawa pembaruan besar dalam dunia Islam</p>
                  </div>
                </div>
              </motion.div>

              {/* Sekarang */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="md:flex items-center">
                  <div className="md:w-1/2 md:pr-8 md:text-right mb-4 md:mb-0">
                    <h3 className="font-playfair text-[#0d5832]">2025 – Sekarang</h3>
                    <p className="text-gray-700">Pemikiran mereka masih digunakan di dunia pendidikan dan sains</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#d4af37] rounded-full border-4 border-white hidden md:block"></div>
                  <div className="md:w-1/2 md:pl-8">
                    <div className="bg-gradient-to-br from-[#0d5832] to-[#166043] p-4 rounded-lg shadow-md border-l-4 border-[#d4af37] text-white">
                      <span className="text-2xl">✨</span>
                      <p className="text-sm mt-2">Tokoh: Keduanya</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Eksistensi Kini */}
      <section id="eksistensi" className="py-20 px-4 bg-gradient-to-br from-[#0d5832] to-[#166043] text-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h2 className="font-playfair mb-4">🌍 Eksistensi Kini</h2>
            <p className="text-gray-200">Warisan yang masih hidup hingga hari ini</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              variants={fadeInUp}
            >
              <Card className="bg-white/10 backdrop-blur-lg border-[#d4af37] border-2 h-full">
                <CardHeader>
                  <CardTitle className="font-playfair text-white flex items-center gap-2">
                    <span>⚕️</span>
                    Ibnu Sina
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-200 mb-4">
                    Karya Ibnu Sina seperti <em>Canon of Medicine</em> masih menjadi referensi penting 
                    dalam sejarah kedokteran. Konsep-konsep yang ia tulis tentang penyakit menular, 
                    farmakologi, dan anatomi manusia menjadi fondasi bagi perkembangan ilmu kedokteran modern.
                  </p>
                  <div className="bg-[#d4af37]/20 p-4 rounded-lg border-l-4 border-[#d4af37]">
                    <p className="text-sm italic text-gray-100">
                      "Ilmu adalah kesempurnaan jiwa, dan kebodohan adalah kematiannya."
                    </p>
                    <p className="text-xs text-gray-300 mt-2">— Ibnu Sina</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              variants={fadeInUp}
            >
              <Card className="bg-white/10 backdrop-blur-lg border-[#d4af37] border-2 h-full">
                <CardHeader>
                  <CardTitle className="font-playfair text-white flex items-center gap-2">
                    <span>🕌</span>
                    Muhammad Abduh
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-200 mb-4">
                    Pemikiran Muhammad Abduh tentang rasionalisme dan pendidikan Islam menjadi inspirasi 
                    pembaruan di banyak negara Muslim. Gagasannya tentang harmonisasi antara modernitas 
                    dan tradisi Islam masih relevan dalam diskusi pemikiran Islam kontemporer.
                  </p>
                  <div className="bg-[#d4af37]/20 p-4 rounded-lg border-l-4 border-[#d4af37]">
                    <p className="text-sm italic text-gray-100">
                      "Islam adalah agama yang mengajarkan akal untuk berpikir dan hati untuk percaya."
                    </p>
                    <p className="text-xs text-gray-300 mt-2">— Muhammad Abduh</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            variants={fadeInUp}
            className="text-center"
          >
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-lg border-2 border-[#d4af37]">
              <h3 className="font-playfair mb-4">💫 Warisan Abadi</h3>
              <p className="text-gray-200 max-w-3xl mx-auto">
                Kedua tokoh ini membuktikan bahwa ilmu pengetahuan dan pemikiran yang benar akan terus 
                hidup melampaui zaman. Kontribusi mereka tidak hanya penting bagi umat Islam, tetapi juga 
                bagi seluruh peradaban manusia. Mereka adalah bukti nyata bahwa Islam mendorong pencarian 
                ilmu dan pemikiran kritis.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tentang Website */}
      <section id="tentang" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="text-center"
          >
            <h2 className="font-playfair text-[#0d5832] mb-6">🕌 Tentang Website</h2>
            <div className="bg-[#f5f5f0] p-8 rounded-lg shadow-lg">
              <div className="text-5xl mb-6">📖</div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Website ini dibuat untuk mengenalkan dua tokoh Islam besar dan kontribusi mereka terhadap dunia. 
                Ibnu Sina dan Muhammad Abduh adalah bukti bahwa Islam mendorong pencarian ilmu pengetahuan dan 
                pembaruan pemikiran yang terus menerus.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Tujuan Website:</strong> Menumbuhkan semangat belajar dan mengenal lebih dekat sosok 
                Ibnu Sina dan Muhammad Abduh yang telah memberi kontribusi luar biasa bagi dunia ilmu dan 
                pemikiran Islam. Semoga website ini dapat menginspirasi generasi muda untuk terus menuntut 
                ilmu dan berpikir kritis.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d5832] text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌙</span>
              <span className="font-playfair">Sejarah Islam</span>
            </div>

            <div className="flex gap-6">
              <a href="#" className="hover:text-[#d4af37] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-[#d4af37] transition-colors">
                <Mail size={24} />
              </a>
              <a href="#" className="hover:text-[#d4af37] transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          <div className="border-t border-white/20 mt-6 pt-6 text-center">
            <p className="text-sm text-gray-300">
              © 2025 Sejarah Tokoh Islam | Kelompok 6
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
