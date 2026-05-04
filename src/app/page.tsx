"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSmall"
        background="noiseDiagonalGradient"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Musk Cafe"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="A Culinary Journey at Musk"
      description="Where tradition meets contemporary fine dining. Indulge in artisanal delicacies and handcrafted coffee in an atmosphere of refined elegance."
      buttons={[
        {
          text: "View Our Menu",
          href: "#menu",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/vegetable-salad-containing-mixed-ingredients-blue-ceramic-plate_114579-1997.jpg",
          imageAlt: "Luxurious cafe interior",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-friends-having-lunch-luxury-restaurant_23-2151081450.jpg",
          imageAlt: "Artisan coffee",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/served-table-restaurant_93675-129573.jpg",
          imageAlt: "Restaurant ambiance",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-sous-chef-standing-restaurant-professional-kitchen-space-with-arms-crossed-while-looking-trustful-camera-head-cook-preparing-spices-ingredients-dinner-dish_482257-40118.jpg",
          imageAlt: "Culinary excellence",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-creamy-delicious-cakes-with-candies-light-white-surface-tea-cake-biscuit-sweet-birthday-cream_140725-101626.jpg",
          imageAlt: "Pastry display",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-roasted-coffee-beans-old-coffee-grinder-against-black-backgrou_181624-58257.jpg",
          imageAlt: "Detailed food",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Our Passion for Excellence"
      description="Musk Cafe and Restaurant was born from a desire to elevate everyday dining into a luxury experience. We source the finest organic ingredients to bring you flavors that linger and memories that endure."
      imageSrc="http://img.b2bpic.net/free-photo/vintage-chairs-antique-store_23-2149640752.jpg"
      imageAlt="About our restaurant"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      textboxLayout="split"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Breakfast",
          price: "$22",
          variant: "Gourmet",
          imageSrc: "http://img.b2bpic.net/free-photo/egg-benedict_74190-667.jpg",
        },
        {
          id: "p2",
          name: "Artisan Pasta",
          price: "$34",
          variant: "Dinner",
          imageSrc: "http://img.b2bpic.net/free-photo/calamari-rings-with-vegetables-table_140725-6530.jpg",
        },
        {
          id: "p3",
          name: "Fine Pastry",
          price: "$12",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-donuts-concept_23-2148761706.jpg",
        },
        {
          id: "p4",
          name: "Grilled Steak",
          price: "$45",
          variant: "Dinner",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-cook-preparing-meat-covering-meal-inside-plate-fry-meat-food-meal_140725-26018.jpg",
        },
        {
          id: "p5",
          name: "Craft Cocktail",
          price: "$18",
          variant: "Drink",
          imageSrc: "http://img.b2bpic.net/free-photo/campagne-glass-with-champagne-it-garnished-with-dried-lemon-slice_140725-1506.jpg",
        },
        {
          id: "p6",
          name: "Fresh Harvest Salad",
          price: "$20",
          variant: "Lunch",
          imageSrc: "http://img.b2bpic.net/free-photo/salmon-salad-onion-orange-tomato-basil-lettuce-egg-side-view_141793-2477.jpg",
        },
      ]}
      title="Signature Delights"
      description="Handcrafted culinary creations prepared to perfection."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Farm to Table",
          description: "Locally sourced ingredients.",
          imageSrc: "http://img.b2bpic.net/free-photo/selective-focus-shot-fresh-tomatoes-sliced-mushroom-with-blurred-background_181624-16687.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/carpaccio-radish-with-arugula-mozzarella-balsamic-sauce-healthy-food-daikon-salad-flat-lay-top-view_2829-6823.jpg",
          buttonText: "Read More",
        },
        {
          title: "Artisan Brewing",
          description: "Specialty small-batch roasting.",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-roasted-coffee-beans-fill-wooden-grinder-generated-by-ai_188544-40838.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/coffee-beans-bowls-metal-spoon-sackcloth-dark-surface_176474-502.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Premium Hospitality",
          description: "Excellence in every interaction.",
          imageSrc: "http://img.b2bpic.net/free-photo/two-male-friends-together-restaurant_23-2150520083.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-meal-luxury-restaurant_23-2150598373.jpg",
          buttonText: "Reserve Now",
        },
      ]}
      title="The Musk Experience"
      description="What sets our restaurant apart from the ordinary."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardFive
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      team={[
        {
          id: "t1",
          name: "Julian Musk",
          role: "Executive Chef",
          imageSrc: "http://img.b2bpic.net/free-photo/dedicated-restaurant-chef-chopping-bell-pepper-stainless-steel-kitchen_482257-121174.jpg",
        },
        {
          id: "t2",
          name: "Elena Rossi",
          role: "Head Barista",
          imageSrc: "http://img.b2bpic.net/free-photo/business-owner-with-apron-break_23-2148366601.jpg",
        },
        {
          id: "t3",
          name: "Marcus Thorne",
          role: "Service Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-luxury-restaurant_23-2150598346.jpg",
        },
      ]}
      title="Our Masterful Crew"
      description="Meet the artisans behind your exceptional dining experience."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          handle: "@sarahm",
          testimonial: "The finest culinary experience in the city. Exquisite.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-is-drinking-white-wine-romantic-dinner-restaurant-holding-hands_8353-10579.jpg",
        },
        {
          id: "2",
          name: "David Chen",
          handle: "@davechen",
          testimonial: "Coffee is art here. Simply impeccable quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-enjoying-dining-table-while-communicating-with-her-husband_637285-3516.jpg",
        },
        {
          id: "3",
          name: "Emma Wright",
          handle: "@emmaw",
          testimonial: "An atmosphere of refined luxury. Perfect for dates.",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-young-man-table-restaurant_23-2147689186.jpg",
        },
        {
          id: "4",
          name: "Liam Scott",
          handle: "@lscott",
          testimonial: "Consistently excellent. The menu is inspired.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-asian-woman-shows-thumbs-up-approves-likes-smth-good-stands-near-cafe-entrance-give-her_1258-199002.jpg",
        },
        {
          id: "5",
          name: "Ava Johnson",
          handle: "@avaj",
          testimonial: "Unparalleled hospitality and sophisticated flavors.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-communicating-while-waiter-is-using-digital-tablet-taking-their-order-cafe_637285-522.jpg",
        },
      ]}
      title="Customer Stories"
      description="Voices from those who cherish our flavors."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Culinary Weekly",
        "City Gazette",
        "Global Dining",
        "Flavor Journal",
        "Luxury Life",
        "The Food Critic",
        "Taste Trends",
      ]}
      title="As Seen In"
      description="Trusted by leading critics and lifestyle journals."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do I need a reservation?",
          content: "While we welcome walk-ins, reservations are highly recommended.",
        },
        {
          id: "q2",
          title: "Is private dining available?",
          content: "Yes, we offer exquisite private dining options for groups.",
        },
        {
          id: "q3",
          title: "Do you serve vegan options?",
          content: "Our menu features several gourmet vegan-friendly selections.",
        },
      ]}
      title="Frequently Asked"
      description="Common questions about Musk Cafe and Restaurant."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      text="Ready to book your table or have questions for our team?"
      buttons={[
        {
          text: "Contact Us",
          href: "#contact-info",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Musk Cafe"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
