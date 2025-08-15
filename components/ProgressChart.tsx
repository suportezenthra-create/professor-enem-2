import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Score, Subject } from '../types';
import { Card } from './ui/Card';

interface ProgressChartProps {
  data: Score[];
}

export default function ProgressChart({ data }: ProgressChartProps) {
  const chartData = Object.values(Subject).map(subject => {
    const subjectScores = data.filter(d => d.subject === subject);
    const averageScore = subjectScores.length > 0
      ? subjectScores.reduce((acc, curr) => acc + curr.score, 0) / subjectScores.length
      : 0;
    return { name: subject, Pontuação: averageScore };
  });

  return (
    <Card className="h-96">
      <h3 className="text-xl font-bold mb-4 text-white">Evolução Geral por Matéria</h3>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height="90%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 0, bottom: 50 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
            <XAxis dataKey="name" angle={-60} textAnchor="end" stroke="#E6EDF3" tick={{ fontSize: 10 }} interval={0} />
            <YAxis stroke="#E6EDF3" />
            <Tooltip contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D', borderRadius: '0.5rem' }} />
            <Legend wrapperStyle={{ color: '#E6EDF3', paddingTop: '20px' }}/>
            <Line type="monotone" dataKey="Pontuação" stroke="#F72585" strokeWidth={3} activeDot={{ r: 8 }} dot={{ fill: '#F72585' }} />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-full text-brand-light">
          <p>Adicione suas notas para ver sua evolução.</p>
        </div>
      )}
    </Card>
  );
}