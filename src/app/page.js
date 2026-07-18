'use client';

import { useState, useCallback, useEffect } from 'react';
import styles from './page.module.css';
import listingData from '../data/listing';
import Navbar from '../components/Navbar/Navbar';
import Header from '../components/Header/Header';
import PhotoGallery from '../components/PhotoGallery/PhotoGallery';
import ListingInfo from '../components/ListingInfo/ListingInfo';
import ReservationCard from '../components/ReservationCard/ReservationCard';
import Amenities from '../components/Amenities/Amenities';
import Reviews from '../components/Reviews/Reviews';
import LocationMap from '../components/LocationMap/LocationMap';
import HostSection from '../components/HostSection/HostSection';
import ThingsToKnow from '../components/ThingsToKnow/ThingsToKnow';
import Footer from '../components/Footer/Footer';
import PhotoTour from '../components/PhotoTour/PhotoTour';
import Lightbox from '../components/Lightbox/Lightbox';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export default function ListingPage() {
  const [listing, setListing] = useState(listingData);
  const [wishlisted, setWishlisted] = useState(false);
  const [bookingConfirmation, setBookingConfirmation] = useState(null);
  
  const [showPhotoTour, setShowPhotoTour] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Fetch listing data from backend on mount
  useEffect(() => {
    fetch(`${API_URL}/api/listing`)
      .then(res => res.json())
      .then(data => {
        setListing(data);
        setWishlisted(data.isWishlisted || false);
      })
      .catch(err => {
        console.warn("Backend not running or failed to fetch, using fallback static data.", err);
      });
  }, []);

  const handleToggleWishlist = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/api/wishlist`, {
        method: 'POST',
      });
      const data = await response.json();
      if (data.success) {
        setWishlisted(data.wishlisted);
      }
    } catch (err) {
      console.warn("Failed to toggle wishlist on backend, updating locally.", err);
      setWishlisted(prev => !prev);
    }
  }, []);

  const handleReserve = useCallback(async (bookingDetails) => {
    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingDetails),
      });
      const data = await response.json();
      if (data.success) {
        setBookingConfirmation(data.booking);
      } else {
        alert(data.error || "Failed to make reservation");
      }
    } catch (err) {
      console.warn("Failed to post booking to backend, using local confirmation fallback.", err);
      // Fallback mock booking response
      const dummyBooking = {
        id: `bk_demo_${Math.random().toString(36).substr(2, 9)}`,
        checkIn: bookingDetails.checkIn,
        checkOut: bookingDetails.checkOut,
        guests: bookingDetails.guests,
        nights: bookingDetails.nights,
        total: (bookingDetails.pricePerNight * bookingDetails.nights) + bookingDetails.cleaningFee + bookingDetails.serviceFee,
        createdAt: new Date().toISOString()
      };
      setBookingConfirmation(dummyBooking);
    }
  }, []);

  const handleShowAllPhotos = useCallback(() => {
    setShowPhotoTour(true);
  }, []);

  const handlePhotoClick = useCallback((index) => {
    setLightboxIndex(index);
    setShowLightbox(true);
  }, []);

  const handlePhotoTourPhotoClick = useCallback((index) => {
    setLightboxIndex(index);
    setShowLightbox(true);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setShowLightbox(false);
  }, []);

  const handleClosePhotoTour = useCallback(() => {
    setShowPhotoTour(false);
  }, []);

  return (
    <>
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Navigation Bar */}
          <Navbar />

          {/* Header with title, share, save */}
          <Header
            title={listing.title}
            location={listing.location}
            isWishlisted={wishlisted}
            onToggleWishlist={handleToggleWishlist}
          />

          {/* Photo Gallery - 5 image hero grid */}
          <PhotoGallery
            photos={listing.photos}
            onShowAllPhotos={handleShowAllPhotos}
            onPhotoClick={handlePhotoClick}
          />

          {/* Two-column layout: ListingInfo + ReservationCard */}
          <div className={styles.twoColumn}>
            <div className={styles.mainContent}>
              <ListingInfo listing={listing} />
              <Amenities amenities={listing.amenities} />
            </div>
            <div className={styles.sidebar}>
              <ReservationCard
                pricing={listing.pricing}
                rating={listing.rating}
                onReserve={handleReserve}
              />
            </div>
          </div>

          {/* Reviews */}
          <Reviews
            rating={listing.rating}
            reviews={listing.reviews}
          />

          {/* Location Map */}
          <LocationMap location={listing.location} />

          {/* Host Section */}
          <HostSection host={listing.host} />

          {/* Things to Know */}
          <ThingsToKnow
            houseRules={listing.houseRules}
            safety={listing.safety}
            cancellationPolicy={listing.cancellationPolicy}
          />
        </div>

        {/* Footer */}
        <div className={styles.footerWrapper}>
          <div className={styles.container}>
            <Footer />
          </div>
        </div>
      </main>

      {/* Photo Tour Overlay */}
      {showPhotoTour && (
        <PhotoTour
          photos={listing.photos}
          onClose={handleClosePhotoTour}
          onPhotoClick={handlePhotoTourPhotoClick}
        />
      )}

      {/* Lightbox Overlay */}
      {showLightbox && (
        <Lightbox
          photos={listing.photos}
          initialIndex={lightboxIndex}
          onClose={handleCloseLightbox}
        />
      )}

      {/* Booking Confirmation Modal */}
      {bookingConfirmation && (
        <div className={styles.modalOverlay} onClick={() => setBookingConfirmation(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.successIcon}>✓</div>
            <h3 className={styles.modalTitle}>Reservation Confirmed!</h3>
            <p className={styles.modalSubtitle}>Your booking request has been successfully processed.</p>
            
            <div className={styles.detailsList}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Listing</span>
                <span className={styles.detailValue}>{listing.title}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Check-in</span>
                <span className={styles.detailValue}>{bookingConfirmation.checkIn}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Checkout</span>
                <span className={styles.detailValue}>{bookingConfirmation.checkOut}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Guests</span>
                <span className={styles.detailValue}>{bookingConfirmation.guests} {bookingConfirmation.guests === 1 ? 'Guest' : 'Guests'}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Nights</span>
                <span className={styles.detailValue}>{bookingConfirmation.nights} Nights</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Total Paid</span>
                <span className={styles.detailValue}>${bookingConfirmation.total.toLocaleString()}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Booking ID</span>
                <span className={styles.detailValue} style={{ fontSize: '12px', fontFamily: 'monospace' }}>{bookingConfirmation.id}</span>
              </div>
            </div>
            
            <button className={styles.modalCloseBtn} onClick={() => setBookingConfirmation(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
