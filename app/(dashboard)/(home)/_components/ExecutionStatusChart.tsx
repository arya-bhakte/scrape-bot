'use client';

import React from 'react';
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { GetWorkflowExecutionStats } from '@/actions/analytics/getWorkflowExecutionStats';
import { Layers2 } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';

type ChartData = Awaited<ReturnType<typeof GetWorkflowExecutionStats>>;

const chartConfig = {
  success: {
    label: 'Success',
    color: 'hsl(var(--chart-2))',
  },
  failed: {
    label: 'Failed',
    color: 'hsl(var(--chart-1))',
  },
};

export default function ExecutionStatusChart({ data }: { data: ChartData }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-2xl font-bold flex items-center gap-2'>
          <Layers2 className='w-6 h-6 text-primary' />
          Workflow execution status
        </CardTitle>
        <CardDescription>
          Daily number of successfull and failed workflow executions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='max-h-[200px] w-full'>
          <AreaChart
            accessibilityLayer
            margin={{ top: 20 }}
            data={data}
            height={200}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              tickMargin={8}
              minTickGap={32}
              tickLine={false}
              axisLine={false}
              dataKey={'date'}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                });
              }}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <ChartTooltip
              content={<ChartTooltipContent className='w-[250px]' />}
            />
            <Area
              min={0}
              type={'bump'}
              fillOpacity={0.6}
              fill='var(--color-success)'
              stroke='var(--color-success)'
              dataKey={'success'}
              stackId={'a'}
            />
            <Area
              min={0}
              type={'bump'}
              fillOpacity={0.6}
              fill='var(--color-failed)'
              stroke='var(--color-failed)'
              dataKey={'failed'}
              stackId={'a'}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
