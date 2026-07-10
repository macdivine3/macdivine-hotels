import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import RoomSection from './sections/RoomSection';
import AmenitiesSection from './sections/AmenitiesSection';
import DiningSection from './sections/DiningSection';
import LocationSection from './sections/LocationSection';
import GallerySection from './sections/GallerySection';
import ReviewsSection from './sections/ReviewsSection';
import BookingSection from './sections/BookingSection';
import ContactSection from './sections/ContactSection';
import { sanityClient } from './lib/sanity';

gsap.registerPlugin(ScrollTrigger);

export default function HotelView() {
  const { slug } = useParams<{ slug: string }>();
  const [hotelData, setHotelData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const mainRef = useRef<HTMLDivElement>(null);

  // Section Refs
  const heroRef = useRef<HTMLElement>(null);
  const roomsRef = useRef<HTMLElement>(null);
  const amenitiesRef = useRef<HTMLElement>(null);
  const diningRef = useRef<HTMLElement>(null);
  const locationRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);
  const bookingRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const sectionRefs = {
    hero: heroRef,
    rooms: roomsRef,
    amenities: amenitiesRef,
    dining: diningRef,
    location: locationRef,
    gallery: galleryRef,
    reviews: reviewsRef,
    booking: bookingRef,
    contact: contactRef,
  };

  useEffect(() => {
    if (!slug) return;
    
    // Fetch hotel data from Sanity
    const fetchHotel = async () => {
      setLoading(true);
      try {
        const query = `*[_type == "hotel" && slug.current == $slug][0]`;
        const data = await sanityClient.fetch(query, { slug });
        setHotelData(data);
      } catch (error) {
        console.error("Failed to fetch hotel data", error);
      }
      setLoading(false);
    };

    fetchHotel();
  }, [slug]);

  useEffect(() => {
    if (loading) return;
    // GSAP Global Config for Performance
    gsap.config({ force3D: true });

    // Normalize scroll for mobile
    const normalizeScroll = ScrollTrigger.normalizeScroll({
      allowNestedScroll: true,
    });

    return () => {
      normalizeScroll?.disable();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [loading]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#F6F7F6] text-[#11130E] font-sans">Loading...</div>;
  }

  if (!hotelData) {
    return <div className="min-h-screen flex items-center justify-center bg-[#F6F7F6] text-[#11130E] font-sans">Hotel not found.</div>;
  }

  return (
    <div ref={mainRef} className="relative">
      <div className="grain-overlay" />

      <Navigation sectionRefs={sectionRefs} data={hotelData} />

      <main className="relative">
        <HeroSection 
          rootRef={heroRef} 
          data={hotelData}
          onScrollToBooking={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })} 
          onScrollToRooms={() => roomsRef.current?.scrollIntoView({ behavior: 'smooth' })} 
        />
        <RoomSection rootRef={roomsRef} onScrollToBooking={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })} />
        <AmenitiesSection rootRef={amenitiesRef} />
        <DiningSection rootRef={diningRef} />
        <LocationSection rootRef={locationRef} data={hotelData} />
        <GallerySection rootRef={galleryRef} />
        <ReviewsSection rootRef={reviewsRef} />
        <BookingSection rootRef={bookingRef} />
        <ContactSection rootRef={contactRef} data={hotelData} onScrollToBooking={() => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })} />
      </main>
    </div>
  );
}
