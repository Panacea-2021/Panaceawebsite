import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dynamicServiceSlugs, getServiceDetail } from "@/data/services";
import ServiceDetailView from "@/components/services-detail/ServiceDetailView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} | Panacea IT Services`,
    description: service.heroDescription,
  };
}

export async function generateStaticParams() {
  return dynamicServiceSlugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceDetail(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
