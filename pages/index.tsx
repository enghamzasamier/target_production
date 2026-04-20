import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import ExportedImage from "next-image-export-optimizer";
import targetLogo from "../public/assets/targetlogo.webp";
import PlatformsSection from "@/components/PlatformsSection";
import ClientsSection from "@/components/ClientsSection";
import { Card, CardContent } from "@/components/ui/card";
import { Hotel, TrendingUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Head from "next/head";
import SEOHead from "@/components/SEOHead";
import { localizeHref, SITE_URL } from "@/lib/i18n";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const Index = () => {
  const router = useRouter();
  const { t, language } = useLanguage();
  const isRTL = language === "ar";
  const L = (href: string) => localizeHref(href, language);

  // Smart redirect: only redirect "/" to "/ar/" on FIRST visit (no saved preference).
  // If user previously chose English, stay on "/" (English home).
  useEffect(() => {
    const path = router.asPath.split("?")[0].split("#")[0];
    if (path === "/" || path === "/index") {
      const savedLang = localStorage.getItem("language");
      if (!savedLang || savedLang === "ar") {
        router.replace("/ar/");
      }
    }
  }, [router.asPath]);

  return (
    <>
      <Head>
        <title>{t("home.meta.title")}</title>
        <meta name="description" content={t("home.meta.description")} />
        <meta property="og:locale" content={language === "ar" ? "ar_AR" : "en_US"} />
      </Head>
      <SEOHead
        title={t("home.meta.title")}
        description={t("home.meta.description")}
        ogImage={`${SITE_URL}/assets/targetlogo.webp`}
      />

      <div className="min-h-screen">
        <Header />
        <main className="pt-16">
          {/* Add padding to prevent header overlap */}
          <HeroSection />

          {/* About Preview - Card Based */}
          <section className="section-padding bg-background">
            <div className="container-custom">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div dir={isRTL ? "rtl" : "ltr"}>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                    Your hotel&apos;s success story starts here
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    We partner with hotels to unlock their full potential through smart marketing, modern management practices, and strategic growth planning. From boutique properties to large hospitality groups, we&apos;ve helped 500+ properties transform their business.
                  </p>
                  <Link href={L("/about")} aria-label="Read more about Target Hotel Marketing">
                    <Button size="lg" className="bg-primary hover:bg-primary/90" aria-label="Learn more about us">
                      Learn Our Story →
                    </Button>
                  </Link>
                </div>
                <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 border border-border">
                  <ExportedImage
                    src={targetLogo}
                    alt="Target Hotel Marketing"
                    className="max-w-full max-h-full object-contain object-center"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    placeholder="blur"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Services Preview - Enhanced Cards */}
          <section className="section-padding bg-muted/30">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                  Everything you need to grow
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Complete solutions designed to boost occupancy, increase revenue, and build lasting guest loyalty.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <Card className="card-hover bg-white">
                  <CardContent
                    className="p-8 text-center"
                    dir={isRTL ? "rtl" : "ltr"}
                  >
                    <div className="inline-flex p-4 bg-primary/10 rounded-2xl mb-6">
                      <Hotel className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      Smart Management
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Streamline operations with data-driven insights and modern management tools.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-hover bg-white">
                  <CardContent
                    className="p-8 text-center"
                    dir={isRTL ? "rtl" : "ltr"}
                  >
                    <div className="inline-flex p-4 bg-accent/10 rounded-2xl mb-6">
                      <TrendingUp className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      Growth Marketing
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Reach the right guests at the right time with strategic digital campaigns.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-hover bg-white">
                  <CardContent
                    className="p-8 text-center"
                    dir={isRTL ? "rtl" : "ltr"}
                  >
                    <div className="inline-flex p-4 bg-primary/10 rounded-2xl mb-6">
                      <Star className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      Performance Optimization
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Maximize revenue per room and boost guest satisfaction scores continuously.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center">
                <Link href={L("/services")} aria-label="View all our services">
                  <Button size="lg" className="bg-primary hover:bg-primary/90" aria-label="View All Services">
                    Explore All Services →
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* Platforms Section */}
          <PlatformsSection />

          {/* Clients Section */}
          <ClientsSection />

          {/* Testimonials Preview - Social Proof */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                  Loved by hoteliers
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  See what our partners say about working with us.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <Card className="card-hover bg-gradient-to-br from-blue-50 to-white border-2">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-lg text-foreground mb-6 leading-relaxed font-medium" dir={isRTL ? "rtl" : "ltr"}>
                      &quot;Incredible growth in just 6 months. Their team truly understands the hospitality industry.&quot;
                    </p>
                    <div>
                      <p className="font-bold text-foreground" dir={isRTL ? "rtl" : "ltr"}>
                        Ahmed Hassan
                      </p>
                      <p className="text-sm text-muted-foreground" dir={isRTL ? "rtl" : "ltr"}>
                        Owner, Desert Rose Hotel
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-hover bg-gradient-to-br from-blue-50 to-white border-2">
                  <CardContent className="p-8">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-lg text-foreground mb-6 leading-relaxed font-medium" dir={isRTL ? "rtl" : "ltr"}>
                      &quot;They turned our online presence around. Occupancy rates are up 35% year-over-year.&quot;
                    </p>
                    <div>
                      <p className="font-bold text-foreground" dir={isRTL ? "rtl" : "ltr"}>
                        Leila Mansour
                      </p>
                      <p className="text-sm text-muted-foreground" dir={isRTL ? "rtl" : "ltr"}>
                        Manager, Pearl Beach Resort
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center">
                <Link href={L("/testimonials")} aria-label="View all client testimonials">
                  <Button size="lg" variant="outline" className="border-2" aria-label="View All Testimonials">
                    Read More Stories →
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* CTA Banner - Modern Call To Action */}
          <section className="section-padding bg-gradient-to-r from-primary to-primary/80">
            <div className="container-custom text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
                Ready to transform your hotel?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let&apos;s discuss how we can help you reach more guests and grow your revenue.
              </p>
              <Link href={L("/contact")} aria-label="Navigate to contact form page">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/95 rounded-full px-8 py-6 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300"
                  aria-label="Contact Us button"
                >
                  Get Started Today →
                </Button>
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
