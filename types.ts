
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  problem: string;
  solution: string;
}

export interface TechStackItem {
  name: string;
  icon: React.ReactNode;
  reason: string;
}

export interface CaseStudy {
  title: string;
  buyer: string;
  industry: string;
  url: string;
  image: string;
}

export interface Testimonial {
  task: string;
  content: string;
  author: string;
  role: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum SectionId {
  HERO = 'hero',
  VSL = 'vsl',
  PRICING = 'pricing',
  CASE_STUDIES = 'case-studies',
  SERVICES = 'services',
  TESTIMONIALS = 'testimonials',
  TECH = 'tech-stack',
  CONTACT = 'contact',
  BOOKING = 'booking',
}
