import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { Shield, GraduationCap, PiggyBank, Users, TrendingUp, Award, Phone } from 'lucide-react';

const ClientServicesPage = () => {
  const { t } = useTranslation();
  const { toast } = useToast();

  const products = [
    { 
      icon: Shield, 
      title: t('clientServices.products.term.title'), 
      description: t('clientServices.products.term.description'), 
      features: t('clientServices.products.term.features', { returnObjects: true }), 
      popular: true 
    },
    { 
      icon: PiggyBank, 
      title: t('clientServices.products.endowment.title'), 
      description: t('clientServices.products.endowment.description'), 
      features: t('clientServices.products.endowment.features', { returnObjects: true }), 
      popular: false 
    },
    { 
      icon: TrendingUp, 
      title: t('clientServices.products.ulip.title'), 
      description: t('clientServices.products.ulip.description'), 
      features: t('clientServices.products.ulip.features', { returnObjects: true }), 
      popular: false 
    },
    { 
      icon: Users, 
      title: t('clientServices.products.pension.title'), 
      description: t('clientServices.products.pension.description'), 
      features: t('clientServices.products.pension.features', { returnObjects: true }), 
      popular: true 
    },
    { 
      icon: GraduationCap, 
      title: t('clientServices.products.child.title'), 
      description: t('clientServices.products.child.description'), 
      features: t('clientServices.products.child.features', { returnObjects: true }), 
      popular: false 
    }
  ];

  const handleGetQuote = (productTitle) => {
    toast({
      title: t('clientServices.toast.title'),
      description: t('clientServices.toast.description', { productTitle }),
    });
  };

  return (
    <>
      <Helmet>
        <title>{t('clientServices.meta.title')}</title>
        <meta name="description" content={t('clientServices.meta.description')} />
        <meta name="keywords" content={t('clientServices.meta.keywords')} />
      </Helmet>

      <section className="gradient-bg hero-pattern py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-blue-600">{t('clientServices.hero.title')}</h1>
            <p className="text-xl text-black md:text-2xl mb-8 max-w-3xl mx-auto">{t('clientServices.hero.subtitle')}</p>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-xl text-yellow-400 font-semibold mb-2">{t('clientServices.hero.tagline')}</p>
              <p className="text-blue-400">{t('clientServices.hero.subTagline')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pt-4 py-6">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('clientServices.productsSection.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('clientServices.productsSection.subtitle')}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                <Card className={`hover-lift h-full relative ${product.popular ? 'ring-2 ring-blue-500' : ''}`}>
                  {product.popular && (<div className="absolute -top-3 left-1/2 transform -translate-x-1/2"><span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">{t('clientServices.card.popular')}</span></div>)}
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"><product.icon className="w-6 h-6 text-blue-600" /></div>
                    <CardTitle className="text-xl">{product.title}</CardTitle>
                    <CardDescription className="text-gray-600">{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="space-y-2 mb-6">
                      {product.features.map((feature, idx) => (<div key={idx} className="flex items-center space-x-2"><Award className="w-4 h-4 text-green-500" /><span className="text-sm text-gray-700">{feature}</span></div>))}
                    </div>
                    <div className="space-y-3">
                      <Button onClick={() => handleGetQuote(product.title)} className="w-full btn-primary">{t('clientServices.card.getQuote')}</Button>
                      <Link to="/contact"><Button variant="outline" className="w-full">{t('clientServices.card.learnMore')}</Button></Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ClientServicesPage;