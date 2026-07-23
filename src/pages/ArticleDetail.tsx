import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { articlesData } from '../data/articlesData';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../hooks/useLanguage';
import { useToast } from '../context/ToastContext';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getWhatsAppUrl, buildServiceWaMessage } from '../utils/whatsapp';
import { Calendar, User, Clock, ArrowRight, MessageSquare, Share2 } from 'lucide-react';

export const ArticleDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { toast } = useToast();

  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  const relatedArticles = articlesData.filter((a) => a.slug !== slug).slice(0, 2);

  const handleWaClick = () => {
    toast.whatsapp(
      language === 'en'
        ? `Opening WhatsApp to discuss: ${article.title[language]}...`
        : `Membuka WhatsApp untuk konsultasi topik: ${article.title[language]}...`,
      language === 'en' ? 'Article Topic Consultation' : 'Konsultasi Artikel'
    );
  };

  return (
    <>
      <SEO
        title={article.title[language]}
        description={article.excerpt[language]}
        ogImage={article.image}
        ogType="article"
        keywords={article.tags}
        author={article.author}
        publishedTime={article.publishedAt}
        jsonLd={{
          '@type': 'Article',
          headline: article.title[language],
          description: article.excerpt[language],
          image: article.image,
          author: {
            '@type': 'Person',
            name: article.author,
            jobTitle: article.authorRole[language]
          },
          publisher: {
            '@type': 'Organization',
            name: siteConfig.officeName,
            url: 'https://hermanwijaya-notaris.co.id'
          },
          datePublished: article.publishedAt
        }}
      />

      {/* Header Banner */}
      <div className="bg-[#071C38] text-white py-12 border-b border-amber-500/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: language === 'en' ? 'Articles' : 'Artikel Hukum', path: '/articles' },
              { label: article.title[language] }
            ]}
          />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            {article.category[language]}
          </span>
          <h1 className="font-serif font-bold text-2xl sm:text-4xl lg:text-5xl text-white mt-3 leading-tight">
            {article.title[language]}
          </h1>

          <div className="flex flex-wrap items-center gap-6 pt-6 text-xs text-slate-300">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-amber-400" />
              {article.author} ({article.authorRole[language]})
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-400" />
              {article.publishedAt}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400" />
              {article.readTime[language]}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Main Image */}
        <div className="rounded-3xl overflow-hidden shadow-xl max-h-[450px]">
          <img
            src={article.image}
            alt={article.title[language]}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body Content */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4 whitespace-pre-line">
            {article.content[language]}
          </div>

          {/* Tags & Share */}
          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-1">Tags:</span>
              {article.tags.map((tag, idx) => (
                <span key={idx} className="bg-slate-100 text-[#0B2E59] text-[11px] font-semibold px-2.5 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            <a
              href={getWhatsAppUrl(
                buildServiceWaMessage(article.title[language], language)
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWaClick}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-5 rounded-xl text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{language === 'en' ? 'Consult Topic on WA' : 'Konsultasikan Topik Ini'}</span>
            </a>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="space-y-6 pt-6">
            <h3 className="font-serif font-bold text-2xl text-[#0B2E59]">
              {language === 'en' ? 'Related Articles' : 'Artikel Terkait Lainnya'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <div key={rel.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">
                      {rel.category[language]}
                    </span>
                    <h4 className="font-serif font-bold text-base text-[#0B2E59] mt-1 line-clamp-2">
                      {rel.title[language]}
                    </h4>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                      {rel.excerpt[language]}
                    </p>
                  </div>
                  <Link
                    to={`/articles/${rel.slug}`}
                    className="text-xs font-bold text-[#0B2E59] hover:text-amber-600 flex items-center gap-1.5 mt-4"
                  >
                    <span>{language === 'en' ? 'Read Guide' : 'Baca Selengkapnya'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
