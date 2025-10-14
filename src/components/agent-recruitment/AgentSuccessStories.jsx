import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';

const AgentSuccessStories = () => {
  const { t } = useTranslation();

  return (
    <section className="section-padding">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('agentRecruitment.successStories.title')}</h2>
          <p className="text-xl text-gray-600">{t('agentRecruitment.successStories.subtitle')}</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <img alt="Successful LIC agent Rubi Saini" className="w-16 h-16 rounded-full object-cover" src="https://images.unsplash.com/photo-1659353219716-699803846194" />
                  <div>
                    <h4 className="font-semibold text-lg">{t('agentRecruitment.successStories.agent1.name')}</h4>
                    <p className="text-gray-600">{t('agentRecruitment.successStories.agent1.since')}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{t('agentRecruitment.successStories.agent1.quote')}"</p>
                <div className="mt-4 text-sm text-blue-600 font-semibold">{t('agentRecruitment.successStories.agent1.earnings')}</div>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <img alt="Successful LIC agent Rajesh Kumar" className="w-16 h-16 rounded-full object-cover" src="https://images.unsplash.com/photo-1580128637392-35b81ba47467" />
                  <div>
                    <h4 className="font-semibold text-lg">{t('agentRecruitment.successStories.agent2.name')}</h4>
                    <p className="text-gray-600">{t('agentRecruitment.successStories.agent2.since')}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{t('agentRecruitment.successStories.agent2.quote')}"</p>
                <div className="mt-4 text-sm text-blue-600 font-semibold">{t('agentRecruitment.successStories.agent2.earnings')}</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AgentSuccessStories;