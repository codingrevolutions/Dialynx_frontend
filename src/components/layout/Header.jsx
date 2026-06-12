'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { api } from '../../lib/api.js';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import styles from './Header.module.css';

export default function Header() {
  const { user, logout, openLogin } = useAuth();
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [citySearch, setCitySearch] = useState('');
  const [generalSearch, setGeneralSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [treatments, setTreatments] = useState([]);
  
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  // Search results
  const [searchResults, setSearchResults] = useState({ treatments: [], doctors: [] });
  const [searchLoading, setSearchLoading] = useState(false);

  const cityRef = useRef(null);
  const searchRef = useRef(null);

  // Fetch popular cities
  useEffect(() => {
    async function loadCities() {
      try {
        const res = await api.getPopularCities();
        setCities(res.data);
        if (res.data.length > 0) {
          // Default to first popular city (e.g. Delhi)
          setSelectedCity(res.data[0]);
          setCitySearch(res.data[0].name);
        }
      } catch (err) {
        console.error('Failed to load cities in header', err);
      }
    }
    loadCities();
  }, []);

  // Fetch categories and treatments for Mega Menu
  useEffect(() => {
    async function loadMegaMenuData() {
      try {
        const catRes = await api.getCategories();
        const treatRes = await api.getTreatments();
        setCategories(catRes.data || []);
        setTreatments(treatRes.data || []);
      } catch (err) {
        console.error('Failed to load mega menu data in header', err);
      }
    }
    loadMegaMenuData();
  }, []);

  // Fetch search results when typing in general search
  useEffect(() => {
    if (generalSearch.trim().length < 2) {
      setSearchResults({ treatments: [], doctors: [] });
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const citySlug = selectedCity ? selectedCity.slug : '';
        const res = await api.search(generalSearch, citySlug);
        setSearchResults({
          treatments: res.data.treatments || [],
          doctors: res.data.doctors || [],
        });
      } catch (err) {
        console.error(err);
      } finally {
        setSearchLoading(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [generalSearch, selectedCity]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      if (cityRef.current && !cityRef.current.contains(event.target)) {
        setCityDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setCitySearch(city.name);
    setCityDropdownOpen(false);
  };

  const filteredCities = cities.filter((c) =>
    c.name.toLowerCase().includes(citySearch.toLowerCase())
  );

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.navContainer}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            DIALYNX
          </Link>

          {/* Search Box */}
          <div className={styles.searchBar}>
            {/* City Selector */}
            <div className={styles.citySelector} ref={cityRef}>
              <button
                className={styles.cityTrigger}
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 2a8 8 0 00-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 00-8-8z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{selectedCity ? selectedCity.name : 'Select City'}</span>
                <svg className={styles.arrow} width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {cityDropdownOpen ? (
                <div className={styles.cityDropdown}>
                  <input
                    type="text"
                    className={styles.cityInput}
                    placeholder="Search city..."
                    value={citySearch}
                    onChange={(e) => setCitySearch(e.target.value)}
                    autoFocus
                  />
                  <ul className={styles.cityList}>
                    {filteredCities.map((city) => (
                      <li
                        key={city.id}
                        onClick={() => handleCitySelect(city)}
                        className={selectedCity?.id === city.id ? styles.citySelected : ''}
                      >
                        {city.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className={styles.divider} />

            {/* General Search Input */}
            <div className={styles.searchField} ref={searchRef}>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  placeholder="Search diseases, doctors, treatments..."
                  value={generalSearch}
                  onChange={(e) => setGeneralSearch(e.target.value)}
                  onFocus={() => setSearchDropdownOpen(true)}
                />
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>

              {searchDropdownOpen && generalSearch.trim().length >= 2 ? (
                <div className={styles.searchDropdown}>
                  {searchLoading ? (
                    <div className={styles.searchStatus}>Searching...</div>
                  ) : (
                    <>
                      {searchResults.treatments.length > 0 ? (
                        <div className={styles.searchSection}>
                          <h4>Treatments</h4>
                          <ul>
                            {searchResults.treatments.map((t) => (
                              <li key={t.id} onClick={() => setSearchDropdownOpen(false)}>
                                <Link href={`/treatment/${t.slug}`}>
                                  {t.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {searchResults.doctors.length > 0 ? (
                        <div className={styles.searchSection}>
                          <h4>Doctors</h4>
                          <ul>
                            {searchResults.doctors.map((d) => (
                              <li key={d.id} onClick={() => setSearchDropdownOpen(false)}>
                                <Link href={`/doctor/${d.slug}`}>
                                  {d.name} — <span className={styles.specText}>{d.specialization}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {searchResults.treatments.length === 0 && searchResults.doctors.length === 0 ? (
                        <div className={styles.searchStatus}>No results found</div>
                      ) : null}
                    </>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            <div className={styles.megaNavDropdown}>
              <span className={styles.navLink}>
                Book Surgery
                <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
              <div className={styles.megaMenu}>
                <div className={styles.megaMenuGrid}>
                  {categories.map((cat) => {
                    const catTreatments = treatments.filter((t) => t.category?.slug === cat.slug).slice(0, 4);
                    return (
                      <div key={cat.id} className={styles.megaMenuCol}>
                        <Link href={`/treatment?category=${cat.slug}`} className={styles.megaMenuCategoryTitle}>
                          {cat.name}
                        </Link>
                        <ul className={styles.megaMenuSublist}>
                          {catTreatments.map((t) => (
                            <li key={t.id}>
                              <Link href={`/treatment/${t.slug}`} className={styles.megaMenuSublink}>
                                {t.name}
                              </Link>
                            </li>
                          ))}
                          {treatments.filter((t) => t.category?.slug === cat.slug).length > 4 && (
                            <li>
                              <Link href={`/treatment?category=${cat.slug}`} className={styles.megaMenuMore}>
                                View All &rarr;
                              </Link>
                            </li>
                          )}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={styles.navDropdown}>
              <span className={styles.navLink}>
                For Patients
                <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
              <div className={styles.dropdownMenu}>
                <Link href="/doctor">Our Doctors</Link>
                <Link href="/company/about">Why Choose Us</Link>
                <Link href="/faq">FAQs</Link>
              </div>
            </div>

            <div className={styles.navDropdown}>
              <span className={styles.navLink}>
                Our Company
                <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
              <div className={styles.dropdownMenu}>
                <Link href="/company/about">About Us</Link>
                <Link href="/company/contact">Contact Us</Link>
              </div>
            </div>

            {user ? (
              <div className={styles.userMenu}>
                {user.role === 'admin' && (
                  <a href="http://localhost:5001/admin/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                    <Button variant="primary" size="md">Admin Panel</Button>
                  </a>
                )}
                <Link href="/dashboard">
                  <Button variant="outline" size="md">Dashboard</Button>
                </Link>
                <button className={styles.logoutBtn} onClick={logout} title="Logout">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Button variant="outline" size="md" onClick={() => openLogin()}>
                  Login
                </Button>
                <Button variant="primary" size="md" onClick={() => setIsLeadModalOpen(true)}>
                  Book Free
                </Button>
              </div>
            )}
          </nav>

          {/* Hamburger Menu (Mobile) */}
          <button
            className={styles.hamburger}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <div className={`${styles.line} ${mobileMenuOpen ? styles.lineOpen1 : ''}`} />
            <div className={`${styles.line} ${mobileMenuOpen ? styles.lineOpen2 : ''}`} />
            <div className={`${styles.line} ${mobileMenuOpen ? styles.lineOpen3 : ''}`} />
          </button>
        </div>

        {/* Mobile Sidebar */}
        <div className={`${styles.mobileSidebar} ${mobileMenuOpen ? styles.sidebarOpen : ''}`}>
          <div className={styles.sidebarHeader}>
            <span className={styles.logo}>DIALYNX</span>
            <button className={styles.closeSidebar} onClick={() => setMobileMenuOpen(false)}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <nav className={styles.sidebarNav}>
            <Link href="/treatment" onClick={() => setMobileMenuOpen(false)}>Book Surgery</Link>
            <Link href="/doctor" onClick={() => setMobileMenuOpen(false)}>Find Doctors</Link>
            <Link href="/company/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
            <Link href="/company/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>My Dashboard</Link>
                {user.role === 'admin' && (
                  <a href="http://localhost:5001/admin/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>Admin Panel</a>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  className={styles.mobileBookBtn}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLogin();
                  }}
                >
                  Login / Signup
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsLeadModalOpen(true);
                  }}
                >
                  Book Free Appointment
                </Button>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Appointment Lead Modal */}
      <Modal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        title="Book a Free Consultation"
      >
        <LeadForm onClose={() => setIsLeadModalOpen(false)} />
      </Modal>
    </>
  );
}

// Inline Lead Form helper for simplicity and speed
function LeadForm({ onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityId, setCityId] = useState('');
  const [treatment, setTreatment] = useState('');
  
  const [cities, setCities] = useState([]);
  const [treatments, setTreatments] = useState([]);
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const cityRes = await api.getCities();
        const treatRes = await api.getTreatments();
        setCities(cityRes.data);
        setTreatments(treatRes.data);
      } catch (err) {
        console.error(err);
      }
    }
    loadData();
  }, []);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required';
    if (!phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(phone)) errs.phone = 'Phone must be exactly 10 digits';
    if (!cityId) errs.cityId = 'Please select a city';
    if (!treatment) errs.treatment = 'Please select a treatment';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await api.createAppointment({
        patientName: name,
        phone,
        cityId: parseInt(cityId, 10),
        treatmentName: treatment,
        source: 'header_popup',
      });
      setSubmitSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
      setErrors({ api: 'Booking failed. Please check inputs or try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className={styles.successForm}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="var(--color-success)">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
        <h4>Appointment Requested!</h4>
        <p>A DIALYNX medical coordinator will call you shortly to confirm your booking.</p>
      </div>
    );
  }

  return (
    <form className={styles.leadForm} onSubmit={handleSubmit}>
      {errors.api ? <div className={styles.apiError}>{errors.api}</div> : null}
      
      <div className={styles.formGroup}>
        <label>Patient Name*</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter patient name"
          required
        />
        {errors.name ? <span className={styles.errorSpan}>{errors.name}</span> : null}
      </div>

      <div className={styles.formGroup}>
        <label>Phone Number*</label>
        <div className={styles.phoneInputWrapper}>
          <span className={styles.countryCode}>+91</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            placeholder="10-digit mobile number"
            maxLength="10"
            required
          />
        </div>
        {errors.phone ? <span className={styles.errorSpan}>{errors.phone}</span> : null}
      </div>

      <div className={styles.formGroup}>
        <label>Select City*</label>
        <select value={cityId} onChange={(e) => setCityId(e.target.value)} required>
          <option value="">-- Choose City --</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        {errors.cityId ? <span className={styles.errorSpan}>{errors.cityId}</span> : null}
      </div>

      <div className={styles.formGroup}>
        <label>Select Treatment / Disease*</label>
        <select value={treatment} onChange={(e) => setTreatment(e.target.value)} required>
          <option value="">-- Choose Disease --</option>
          {treatments.map((t) => (
            <option key={t.id} value={t.name}>{t.name}</option>
          ))}
        </select>
        {errors.treatment ? <span className={styles.errorSpan}>{errors.treatment}</span> : null}
      </div>

      <Button variant="primary" size="lg" type="submit" isLoading={isSubmitting}>
        Confirm Free Appointment
      </Button>
    </form>
  );
}
