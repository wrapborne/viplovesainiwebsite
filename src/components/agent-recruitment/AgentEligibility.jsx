import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

const AgentEligibility = () => {
  const { t } = useTranslation();
  const requirements = t('agentRecruitment.eligibility.points', { returnObjects: true });
  const trainingSteps = t('agentRecruitment.eligibility.trainingProcessSteps', { returnObjects: true });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl text-blue-600">{t('agentRecruitment.eligibility.title')}</CardTitle>
        <CardDescription>{t('agentRecruitment.eligibility.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {requirements.map((requirement, index) => (
            <div key={index} className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{requirement}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2">{t('agentRecruitment.eligibility.trainingProcessTitle')}</h4>
          <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
            {trainingSteps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </CardContent>
    </Card>
  );
};

export default AgentEligibility;