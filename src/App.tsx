/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ClubeDoMisterSection } from "./components/ClubeDoMisterSection";
import { AvulsoServicesSection } from "./components/AvulsoServicesSection";
import { GalleryAndReviewsSection } from "./components/GalleryAndReviewsSection";
import { LocationAndFooter } from "./components/LocationAndFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-[#090B09] text-[#F5F7F5] overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection />
        <ClubeDoMisterSection />
        <AvulsoServicesSection />
        <GalleryAndReviewsSection />
      </main>
      <LocationAndFooter />
    </div>
  );
}
