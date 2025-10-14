import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Baby as Woman, DollarSign, GraduationCap, TrendingUp, CheckCircle, Star } from 'lucide-react';

const BimaSakhiPage = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    qualification: '',
    pincode: '',
    address: ''
  });

  const benefits = [
    { icon: DollarSign, title: t('bimaSakhi.benefits.stipend.title'), description: t('bimaSakhi.benefits.stipend.description') },
    { icon: Woman, title: t('bimaSakhi.benefits.independence.title'), description: t('bimaSakhi.benefits.independence.description') },
    { icon: GraduationCap, title: t('bimaSakhi.benefits.training.title'), description: t('bimaSakhi.benefits.training.description') },
    { icon: TrendingUp, title: t('bimaSakhi.benefits.progression.title'), description: t('bimaSakhi.benefits.progression.description') }
  ];

  const eligibility = t('bimaSakhi.eligibility.points', { returnObjects: true });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const finalData = { ...formData, access_key: "63cc977d-12a7-4c22-be40-fdbd2a1b226e", subject: "New Bima Sakhi Application" };

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(finalData)
        });
        const result = await response.json();

        if (result.success) {
            toast({
              title: t('bimaSakhi.toast.successTitle'),
              description: t('bimaSakhi.toast.successDescription'),
            });
            setFormData({ name: '', email: '', phone: '', age: '', qualification: '', pincode: '', address: '' });
        } else {
            console.error("Error submitting form:", result);
            toast({
              title: t('bimaSakhi.toast.errorTitle'),
              description: result.message || t('bimaSakhi.toast.errorUnknown'),
              variant: "destructive",
            });
        }
    } catch (error) {
        console.error("Submission error:", error);
        toast({
            title: t('bimaSakhi.toast.errorTitle'),
            description: t('bimaSakhi.toast.errorNetwork'),
            variant: "destructive",
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{t('bimaSakhi.meta.title')}</title>
        <meta name="description" content={t('bimaSakhi.meta.description')} />
        <meta name="keywords" content={t('bimaSakhi.meta.keywords')} />
      </Helmet>

      <section className="gradient-bg hero-pattern py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white">
            <div className="flex justify-center items-center gap-4 mb-4">
              <Star className="w-10 h-10 text-yellow-300 fill-current" />
              <h1 className="text-4xl md:text-5xl font-bold text-blue-600">{t('bimaSakhi.hero.title')}</h1>
              <Star className="w-10 h-10 text-yellow-300 fill-current" />
            </div>
            <p className="text-xl text-black md:text-2xl mb-4 max-w-3xl mx-auto">{t('bimaSakhi.hero.subtitle')}</p>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-xl text-yellow-400 font-semibold mb-2">{t('bimaSakhi.hero.tagline')}</p>
              <p className="text-blue-400">{t('bimaSakhi.hero.subTagline')}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pt-2 pb-12">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('bimaSakhi.benefits.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('bimaSakhi.benefits.description')}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                <Card className="hover-lift h-full text-center">
                  <CardHeader>
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"><benefit.icon className="w-8 h-8 text-blue-600" /></div>
                    <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent><CardDescription className="text-gray-600">{benefit.description}</CardDescription></CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-600">{t('bimaSakhi.eligibility.title')}</CardTitle>
                  <CardDescription>{t('bimaSakhi.eligibility.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mb-8">
                    {eligibility.map((item, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  <img src="/bima sakhi.jpg" alt="Consultation" className="w-120 h-90 object-cover "/>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-600">{t('bimaSakhi.form.title')}</CardTitle>
                  <CardDescription>{t('bimaSakhi.form.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">{t('bimaSakhi.form.fullNameLabel')}</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required placeholder={t('bimaSakhi.form.fullNamePlaceholder')} />
                      </div>
                      <div>
                        <Label htmlFor="phone">{t('bimaSakhi.form.phoneLabel')}</Label>
                        <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} required placeholder={t('bimaSakhi.form.phonePlaceholder')} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">{t('bimaSakhi.form.emailLabel')}</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required placeholder={t('bimaSakhi.form.emailPlaceholder')} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="age">{t('bimaSakhi.form.ageLabel')}</Label>
                        <Input id="age" name="age" type="number" value={formData.age} onChange={handleInputChange} required placeholder={t('bimaSakhi.form.agePlaceholder')} />
                      </div>
                      <div>
                        <Label htmlFor="qualification">{t('bimaSakhi.form.qualificationLabel')}</Label>
                        <Input id="qualification" name="qualification" value={formData.qualification} onChange={handleInputChange} required placeholder={t('bimaSakhi.form.qualificationPlaceholder')} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="pincode">{t('bimaSakhi.form.pincodeLabel')}</Label>
                      <Input id="pincode" name="pincode" type="number" value={formData.pincode} onChange={handleInputChange} required placeholder={t('bimaSakhi.form.pincodePlaceholder')} />
                    </div>
                    <div>
                      <Label htmlFor="address">{t('bimaSakhi.form.addressLabel')}</Label>
                      <Textarea id="address" name="address" value={formData.address} onChange={handleInputChange} required placeholder={t('bimaSakhi.form.addressPlaceholder')} rows={3} />
                    </div>
                    <Button type="submit" className="w-full btn-primary text-lg py-3" disabled={isSubmitting}>
                      {isSubmitting ? t('bimaSakhi.form.submittingButton') : t('bimaSakhi.form.submitButton')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BimaSakhiPage;