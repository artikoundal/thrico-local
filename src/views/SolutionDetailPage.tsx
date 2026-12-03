'use client';

import React, { useEffect, useState } from 'react';
import {
  Award,
  Bell,
  BookText,
  Calendar,
  ChartColumn,
  CheckCircle,
  ChevronDown,
  ClipboardList,
  Coins,
  Disc3,
  Download,
  Edit,
  FileText,
  Gamepad2,
  Gift,
  GitBranch,
  List,
  Lock,
  Package,
  Palette,
  PieChart,
  PlayCircle,
  RefreshCw,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Tag,
  Target,
  Users,
  Wallet,
  Webhook,
} from 'lucide-react';
import { SOLUTION_DETAILS } from '../data/solutionsData';
import '../styles/solutions-page.css';

const COMPOUNDING_ICON_MAP = {
  award: Award,
  bell: Bell,
  'book-text': BookText,
  calendar: Calendar,
  'chart-column': ChartColumn,
  'check-circle': CheckCircle,
  'clipboard-list': ClipboardList,
  coins: Coins,
  'disc-3': Disc3,
  download: Download,
  edit: Edit,
  'file-text': FileText,
  'gamepad-2': Gamepad2,
  gift: Gift,
  'git-branch': GitBranch,
  list: List,
  lock: Lock,
  package: Package,
  palette: Palette,
  'pie-chart': PieChart,
  'play-circle': PlayCircle,
  'refresh-cw': RefreshCw,
  shield: Shield,
  'shopping-bag': ShoppingBag,
  'shopping-cart': ShoppingCart,
  sparkles: Sparkles,
  store: Store,
  tag: Tag,
  target: Target,
  users: Users,
  wallet: Wallet,
  webhook: Webhook,
};

function renderCompoundingIcon(name) {
  const IconComp = COMPOUNDING_ICON_MAP[name] || Sparkles;
  return <IconComp aria-hidden="true" />;
}

export default function SolutionDetailPage({ slug }) {
  const detail = SOLUTION_DETAILS[slug] || SOLUTION_DETAILS.context;
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    setOpenFaqIndex(null);
  }, [detail.slug]);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const iconToneClass = `compounding-sec-icon-${
    detail.slug === 'care-console' ? 'care' : detail.slug
  }`;

  return (
    <div className="solutions-page-root">
      {/* Hero Section */}
      <section id="hero" className="solution-hero top-space bottom-space">
        <div className="solution-hero-content">
          <h1 className="hero-title">{detail.heroTitle}</h1>
          <p className="hero-subtitle">{detail.heroSubtitle}</p>
          <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 mt-4">
            <a
              className="thrico-btns"
              href="https://accounts.thrico.com/sign-up"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Free Trial
            </a>
            <a
              className="white-btn"
              href="https://thrico.com/book-a-demo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book A Demo
            </a>
          </div>
        </div>
      </section>

      {/* Feature & Compounding Sections */}
      {detail.sections.map((sec, idx) => {
        if (sec.kind === 'compounding') {
          return (
            <section
              key={`${detail.slug}-comp-${idx}`}
              id={sec.id || undefined}
              className="solution-feature-section container solution-compounding-section"
            >
              <div className="solution-compounding-header">
                <h2 className="main-heading">
                  {sec.headingLines.map((line, lIdx) => (
                    <React.Fragment key={lIdx}>
                      {lIdx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </h2>
              </div>

              <div className="compounding-sec-grid">
                {sec.items.map((item) => (
                  <div className="compounding-sec-grid-item" key={item.title}>
                    <div className={`compounding-sec-icon ${iconToneClass}`}>
                      {renderCompoundingIcon(item.icon)}
                    </div>
                    <div className="icon-content">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        const contentEl = (
          <div className="solution-feature-content">
            <h2>{sec.title}</h2>
            {sec.paragraphs.map((text, pIdx) => (
              <p key={pIdx}>{text}</p>
            ))}
          </div>
        );

        const imageEl = (
          <div className="solution-feature-image">
            <img src={sec.image} alt={sec.alt || sec.title} loading="lazy" />
          </div>
        );

        return (
          <section
            key={`${detail.slug}-feat-${sec.id || idx}`}
            id={sec.id || undefined}
            className="solution-feature-section container"
          >
            <div className="solution-feature-grid">
              {sec.imageFirst ? (
                <>
                  {imageEl}
                  {contentEl}
                </>
              ) : (
                <>
                  {contentEl}
                  {imageEl}
                </>
              )}
            </div>
          </section>
        );
      })}

      {/* FAQs */}
      {detail.faqs?.length > 0 && (
        <section className="solution-faq-section top-space bottom-space">
          <div className="enterprise-heading-box">
            <h2 className="enterprise-title-main">
              {detail.faqHeading || 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="solution-faq-list">
            {detail.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`solution-faq-item${isOpen ? ' active' : ''}`}
                >
                  <button
                    type="button"
                    className="solution-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                  >
                    <h3>{faq.question}</h3>
                    <ChevronDown
                      size={24}
                      className="solution-faq-icon"
                      aria-hidden="true"
                    />
                  </button>
                  <div className="solution-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

