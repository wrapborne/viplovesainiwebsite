import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Users, TrendingUp, Award, Phone, Mail } from 'lucide-react';

const HomePage = () => {
  const { t } = useTranslation();

  const features = [
    { icon: Shield, title: t('home.features.trusted.title'), description: t('home.features.trusted.description') },
    { icon: Users, title: t('home.features.network.title'), description: t('home.features.network.description') },
    { icon: TrendingUp, title: t('home.features.growth.title'), description: t('home.features.growth.description') },
    { icon: Award, title: t('home.features.award.title'), description: t('home.features.award.description') }
  ];

  // NOTE: There is no 'home.meta' in the JSON files provided earlier. 
  // For now, the Helmet will remain in English. To translate it, the keys
  // 'home.meta.title', 'home.meta.description', and 'home.meta.keywords'
  // would need to be added to en.json and hi.json.
  return (
    <>
      <Helmet>
        <title>LIC Roorkee - Life Insurance & Agent Recruitment | Development Officer</title>
        <meta name="description" content="LIC Development Officer in Roorkee, Uttarakhand. Life insurance, agent recruitment, retirement plans. Serving Roorkee and nearby areas. IRDA certified training available." />
        <meta name="keywords" content="LIC Roorkee, LIC agent recruitment Roorkee, life insurance Roorkee, bima sakhi, lic bima sakhi, insurance near me, lic near me, lic me job, insurance agent jobs Roorkee, LIC development officer" />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-bg hero-pattern min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="text-white">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow text-blue-700">
                {t('home.hero.line1')} 
                <span className="block text-yellow-300">{t('home.hero.line2')}</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-300">{t('home.hero.subtitle')}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/bima-sakhi-yojana">
                  <Button className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">{t('home.hero.bimaSakhiButton')}</Button>
                </Link>
                <Link to="/agent-recruitment">
                  <Button variant="outline" className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto hover:text-blue-500">{t('home.hero.agentButton')}</Button>
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <div className="glass-effect rounded-2xl p-8 backdrop-blur-lg">
                <img alt="Professional insurance consultation in modern office" className="w-full h-80 object-cover rounded-xl" src="/consultation.png" />
                <div className="mt-6 text-white text-center">
                  <p className="text-lg font-semibold">{t('home.hero.consultationTitle')}</p>
                  <p className="text-blue-400">{t('home.hero.consultationSubtitle')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('home.features.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('home.features.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                <Card className="hover-lift h-full text-center">
                  <CardHeader>
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-blue-600">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('home.cta.title')}</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">{t('home.cta.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
                  <Phone className="w-5 h-5 mr-2" />
                  {t('home.cta.contactButton')}
                </Button>
              </Link>
              <Link to="/agent-recruitment">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
                  <Mail className="w-5 h-5 mr-2" />
                  {t('home.cta.applyButton')}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;