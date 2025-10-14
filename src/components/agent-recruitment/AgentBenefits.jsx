import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, DollarSign, GraduationCap, TrendingUp, Users, Award } from 'lucide-react';

const AgentBenefits = () => {
  const { t } = useTranslation();

  const benefits = [
    { icon: Clock, title: t('agentRecruitment.benefits.flexibleHours.title'), description: t('agentRecruitment.benefits.flexibleHours.description') },
    { icon: DollarSign, title: t('agentRecruitment.benefits.highCommission.title'), description: t('agentRecruitment.benefits.highCommission.description') },
    { icon: GraduationCap, title: t('agentRecruitment.benefits.training.title'), description: t('agentRecruitment.benefits.training.description') },
    { icon: TrendingUp, title: t('agentRecruitment.benefits.careerGrowth.title'), description: t('agentRecruitment.benefits.careerGrowth.description') },
    { icon: Users, title: t('agentRecruitment.benefits.teamBuilding.title'), description: t('agentRecruitment.benefits.teamBuilding.description') },
    { icon: Award, title: t('agentRecruitment.benefits.rewards.title'), description: t('agentRecruitment.benefits.rewards.description') }
  ];

  return (
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('agentRecruitment.benefits.title')}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('agentRecruitment.benefits.subtitle')}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
              <Card className="hover-lift h-full">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"><benefit.icon className="w-6 h-6 text-blue-600" /></div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent><CardDescription className="text-gray-600">{benefit.description}</CardDescription></CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AgentBenefits;