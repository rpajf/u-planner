import React from 'react';
import {useTasks} from '@/hooks'
// import { Container } from './styles';

export const CalendarPag = () => {
  const { tasks } = useTasks()
  console.log('tas', tasks);
  return <div />;
}

