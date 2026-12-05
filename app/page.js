import Hero from '@/components/sections/Hero';
import TrustMarquee from '@/components/sections/TrustMarquee';
import ProductCategories from '@/components/sections/ProductCategories';
import WhyMcsDifference from '@/components/sections/WhyMcsDifference';
import ManufacturingProcess from '@/components/sections/ManufacturingProcess';
import IndustriesServed from '@/components/sections/IndustriesServed';
import LegacyTimeline from '@/components/sections/LegacyTimeline';
import MetricsTelemetry from '@/components/sections/MetricsTelemetry';
import QualityCertifications from '@/components/sections/QualityCertifications';
import Testimonials from '@/components/sections/Testimonials';
import FinalConversionCta from '@/components/sections/FinalConversionCta';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <ProductCategories />
      <WhyMcsDifference />
      <ManufacturingProcess />
      <IndustriesServed/>
      <LegacyTimeline/>
      {/* <MetricsTelemetry/> */}
      <QualityCertifications/>
      {/* <Testimonials/> */}
      <FinalConversionCta/>
    </>
  );
}