import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const AgentApplicationForm = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', education: '', experience: '', motivation: '' });

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const finalData = { ...formData, access_key: "63cc977d-12a7-4c22-be40-fdbd2a1b226e", subject: "New Agent Application" };
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(finalData) });
      const result = await response.json();
      if (result.success) {
        toast({ title: t('agentRecruitment.toast.successTitle'), description: t('agentRecruitment.toast.successDescription') });
        setFormData({ name: '', email: '', phone: '', education: '', experience: '', motivation: '' });
      } else {
        toast({ title: t('agentRecruitment.toast.errorTitle'), description: result.message, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: t('agentRecruitment.toast.errorTitle'), description: "Network error.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl text-blue-600">{t('agentRecruitment.form.title')}</CardTitle>
        <CardDescription>{t('agentRecruitment.form.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">{t('agentRecruitment.form.fullNameLabel')}</Label>
              <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required placeholder={t('agentRecruitment.form.fullNamePlaceholder')} />
            </div>
            <div>
              <Label htmlFor="phone">{t('agentRecruitment.form.phoneLabel')}</Label>
              <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} required placeholder={t('agentRecruitment.form.phonePlaceholder')} />
            </div>
          </div>

          <div>
            <Label htmlFor="email">{t('agentRecruitment.form.emailLabel')}</Label>
            <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required placeholder={t('agentRecruitment.form.emailPlaceholder')} />
          </div>

          <div>
            <Label htmlFor="education">{t('agentRecruitment.form.educationLabel')}</Label>
            <Input id="education" name="education" value={formData.education} onChange={handleInputChange} required placeholder={t('agentRecruitment.form.educationPlaceholder')} />
          </div>

          <div>
            <Label htmlFor="experience">{t('agentRecruitment.form.experienceLabel')}</Label>
            <Input id="experience" name="experience" value={formData.experience} onChange={handleInputChange} placeholder={t('agentRecruitment.form.experiencePlaceholder')} />
          </div>

          <div>
            <Label htmlFor="motivation">{t('agentRecruitment.form.motivationLabel')}</Label>
            <Textarea id="motivation" name="motivation" value={formData.motivation} onChange={handleInputChange} required placeholder={t('agentRecruitment.form.motivationPlaceholder')} rows={4} />
          </div>

          <Button type="submit" className="w-full btn-primary text-lg py-3" disabled={isSubmitting}>
            {isSubmitting ? t('agentRecruitment.form.submittingButton') : t('agentRecruitment.form.submitButton')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AgentApplicationForm;