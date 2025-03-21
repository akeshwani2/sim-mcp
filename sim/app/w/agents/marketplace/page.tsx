"use client";

import React from 'react'
import { Categories } from '../components/marketplace/Categories'
import { MarketplaceHeader } from '../components/marketplace/MarketplaceHeader'
import { PopularMCPs } from '../components/marketplace/PopularMCPs'
import { ProductivityMCPs } from '../components/marketplace/ProductivityMCPs'
import { DeveloperToolsMCPs } from '../components/marketplace/DeveloperToolsMCPs'
import { MarketingSocialMCPs } from '../components/marketplace/MarketingSocialMCPs'
import { CollaborationCommunicationMCPs } from '../components/marketplace/CollaborationCommunicationMCPs'
import { AnalyticsDataMCPs } from '../components/marketplace/AnalyticsDataMCPs'
import { CATEGORY_SECTIONS } from '../components/marketplace/mcp-data'

function Page() {
  const handleCategoryChange = (categoryId: string) => {
    const sectionId = CATEGORY_SECTIONS[categoryId as keyof typeof CATEGORY_SECTIONS]
    if (sectionId) {
      const element = document.getElementById(sectionId)
      if (element) {
        // Get the header height (you may need to adjust the selector)
        const header = document.querySelector('.sticky.top-0')
        const headerHeight = header ? header.getBoundingClientRect().height : 0
        
        // Calculate the element's position with offset
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        
        // Scroll to element with offset for the header
        window.scrollTo({
          top: elementPosition - headerHeight - 26, // 20px additional padding
          behavior: 'smooth'
        })
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header outside the container, full width */}
      <div className="sticky top-0 z-50 pt-8 pb-8 w-full bg-background shadow-sm">
        <MarketplaceHeader />
      </div>
      
      <div className="container mx-auto py-8 px-4 sm:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/4 lg:w-1/5 md:sticky md:top-32 self-start">
            <Categories onCategoryChange={handleCategoryChange} />
          </div>
          
          <div className="md:w-3/4 lg:w-4/5 space-y-24">
            <section data-category-section="popular">
              <PopularMCPs />
            </section>
            
            <section data-category-section="productivity">
              <ProductivityMCPs />
            </section>
            
            <section data-category-section="devtools">
              <DeveloperToolsMCPs />
            </section>
            
            <section data-category-section="marketing">
              <MarketingSocialMCPs />
            </section>
            
            <section data-category-section="collaboration">
              <CollaborationCommunicationMCPs />
            </section>
            
            <section data-category-section="analytics">
              <AnalyticsDataMCPs />
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page