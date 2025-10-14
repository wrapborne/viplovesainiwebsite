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
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';

const ContactPage = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const finalData = { ...formData, access_key: "63cc977d-12a7-4c22-be40-fdbd2a1b226e" };
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(finalData) });
      const result = await response.json();
      if (result.success) {
        toast({ title: t('contact.toast.successTitle'), description: t('contact.toast.successDescription') });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        toast({ title: t('contact.toast.errorTitle'), description: result.message, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: t('contact.toast.errorTitle'), description: "Network error.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>{t('contact.meta.title')}</title>
        <meta name="description" content={t('contact.meta.description')} />
        <meta name="keywords" content={t('contact.meta.keywords')} />
      </Helmet>

      <section className="gradient-bg hero-pattern py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-blue-600">{t('contact.hero.title')}</h1>
            <p className="text-xl text-black md:text-2xl mb-8 max-w-3xl mx-auto">{t('contact.hero.subtitle')}</p>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-xl text-yellow-400 font-semibold mb-2">{t('contact.hero.tagline')}</p>
              <p className="text-blue-300">{t('contact.hero.subTagline')}</p>
            </div>
          </motion.div>
        </div>
      </section>
      
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-600 flex items-center"><MessageCircle className="w-6 h-6 mr-2" />{t('contact.form.title')}</CardTitle>
                  <CardDescription>{t('contact.form.description')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><Label htmlFor="name">{t('contact.form.fullNameLabel')}</Label><Input id="name" name="name" value={formData.name} onChange={handleInputChange} required /></div>
                      <div><Label htmlFor="phone">{t('contact.form.phoneLabel')}</Label><Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} required /></div>
                    </div>
                    <div><Label htmlFor="email">{t('contact.form.emailLabel')}</Label><Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required /></div>
                    <div><Label htmlFor="subject">{t('contact.form.subjectLabel')}</Label><Input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required /></div>
                    <div><Label htmlFor="message">{t('contact.form.messageLabel')}</Label><Textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={5} /></div>
                    <Button type="submit" className="w-full btn-primary text-lg py-3" disabled={isSubmitting}><Send className="w-5 h-5 mr-2" />{isSubmitting ? t('contact.form.submittingButton') : t('contact.form.submitButton')}</Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-600 flex items-center"><MapPin className="w-6 h-6 mr-2" />{t('contact.info.mapTitle')}</CardTitle>
                  <CardDescription>{t('contact.info.mapDescription')}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p className="font-semibold">{t('contact.info.mapLocation')}</p>
                      <p>{t('contact.info.mapCity')}</p>
                      <p className="text-sm mt-2">{t('contact.info.mapPlaceholder')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-xl text-blue-600">{t('contact.info.assistanceTitle')}</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <div><p className="font-semibold">{t('contact.info.callNow')}</p><p className="text-blue-600">+91 8439712571</p></div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                    <div><p className="font-semibold">{t('contact.info.whatsapp')}</p><p className="text-green-600">{t('contact.info.whatsappDescription')}</p></div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;