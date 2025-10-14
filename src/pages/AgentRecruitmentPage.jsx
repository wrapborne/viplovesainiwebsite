import React, { useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import AgentBenefits from '@/components/agent-recruitment/AgentBenefits';
import AgentEligibility from '@/components/agent-recruitment/AgentEligibility';
import AgentApplicationForm from '@/components/agent-recruitment/AgentApplicationForm';
import AgentSuccessStories from '@/components/agent-recruitment/AgentSuccessStories';

const AgentRecruitmentPage = () => {
  const { t } = useTranslation();
  const formSectionRef = useRef(null);

  const handleScrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>{t('agentRecruitment.meta.title')}</title>
        <meta name="description" content={t('agentRecruitment.meta.description')} />
        <meta name="keywords" content={t('agentRecruitment.meta.keywords')} />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-bg hero-pattern py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-blue-600">{t('agentRecruitment.hero.title')}</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-yellow-400">{t('agentRecruitment.hero.subtitle')}</p>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 max-w-2xl mx-auto">
              <p className="text-black text-lg font-semibold mb-2">{t('agentRecruitment.hero.tagline')}</p>
              <button onClick={handleScrollToForm} className="text-blue-400 underline cursor-pointer hover:text-blue-200 transition-colors">
                {t('agentRecruitment.hero.subTagline')}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* This wrapper pulls the content up to fix the gap */}
      <div style={{ marginTop: '-10rem' }}>
        <AgentBenefits />
      </div>

      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <AgentEligibility />
            </motion.div>
            <motion.div ref={formSectionRef} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <AgentApplicationForm />
            </motion.div>
          </div>
        </div>
      </section>

      <AgentSuccessStories />
    </>
  );
};

export default AgentRecruitmentPage;