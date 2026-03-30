import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { ComplianceCategory } from '@shared/types';
interface RadarChartHelperProps {
  categories: ComplianceCategory[];
}
export function RadarChartHelper({ categories }: RadarChartHelperProps) {
  // Hardened subject truncation for professional 10-point visualization
  const data = categories.map((c) => ({
    subject: c.name
      .replace(/[(（].*/, '') // Remove everything after parentheses
      .replace(/\s+/g, '') // Remove whitespace
      .slice(0, 6), // Max 6 chars for label stability
    fullSubject: c.name,
    score: c.score ?? 0,
    fullMark: 100,
  }));
  return (
    <div className="w-full h-full min-h-[350px] md:min-h-[400px] flex items-center justify-center py-2 overflow-visible">
      <ResponsiveContainer width="100%" height="100%" minHeight={350}>
        <RadarChart
          cx="50%"
          cy="50%"
          outerRadius="72%"
          data={data}
          margin={{ top: 20, right: 30, bottom: 20, left: 30 }}
        >
          <PolarGrid stroke="hsl(var(--border))" strokeDasharray="3 3" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{
              fill: 'hsl(var(--muted-foreground))',
              fontSize: 10,
              fontWeight: 900,
              letterSpacing: '-0.025em'
            }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          <Radar
            name="合规对齐度"
            dataKey="score"
            stroke="hsl(var(--primary))"
            strokeWidth={3}
            fill="hsl(var(--primary))"
            fillOpacity={0.25}
            animationBegin={300}
            animationDuration={1500}
          />
          <Tooltip
            cursor={false}
            wrapperStyle={{ zIndex: 100 }}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid hsl(var(--border))',
              backgroundColor: 'white',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '12px',
              fontWeight: 700,
              padding: '8px'
            }}
            itemStyle={{ color: 'hsl(var(--primary))' }}
            formatter={(value: number, _name: string, props: any) => {
              return [`${value}% 对齐`, props.payload.fullSubject];
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}