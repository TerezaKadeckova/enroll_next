"use client";

import React, { useState } from 'react';
import Link from 'next/link';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    consent: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState({ success: null, message: '' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitResult({ success: null, message: '' });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "656cd40c-4aa6-4dc4-919c-0faf3451eab6",
          subject: "Nová zpráva z webu ENROLL CZ",
          from_name: "Web ENROLL CZ",
          replyto: formData.email,
          "Upozornění": "Přišla nová zpráva z kontaktního formuláře na webu ENROLL CZ.",
          "Jméno a příjmení": formData.name,
          "E-mail": formData.email,
          "Telefon": formData.phone || "Neuvedeno",
          "Zpráva": formData.message,
          "Souhlas se zpracováním údajů": formData.consent ? "Ano (odsouhlaseno)" : "Ne"
        }),
      });

      const result = await response.json();

      if (result.success) {
        // Měření konverze Google Ads po úspěšném odeslání formuláře
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
          window.gtag('event', 'conversion', {
            'send_to': 'AW-18522077899/BQ-iCOvB284dEMv1gYBF',
            'value': 1.0,
            'currency': 'CZK'
          });
        }

        setSubmitResult({ 
          success: true, 
          message: 'Děkujeme! Vaše zpráva byla úspěšně odeslána. Brzy se vám ozveme.' 
        });
        setFormData({ name: '', email: '', phone: '', message: '', consent: false });
      } else {
        setSubmitResult({ 
          success: false, 
          message: result.message || 'Odeslání se nezdařilo. Zkuste to prosím znovu.' 
        });
      }
    } catch (error) {
      setSubmitResult({ 
        success: false, 
        message: 'Došlo k chybě připojení. Zkontrolujte prosím internetové připojení.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full flex flex-col bg-brand-secondary text-brand-dark max-w-7xl mx-auto px-4 py-12">
     
      <h1 className="mb-8 text-center md:text-left font-display text-3xl sm:text-4xl md:text-[52px] font-bold text-brand-accent tracking-tight uppercase leading-tight">
        Kontaktujte nás
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEVÝ SLOUPEC - Základní kontaktní údaje */}
        <div className="flex flex-col gap-6 bg-brand-primary p-8 rounded-2xl border border-brand-secondary shadow-md shadow-brand-shadow/50">
          <div>
            <h2 className="mb-4 text-brand-dark font-display text-xl font-bold">Sídlo firmy</h2>
            <p className="font-bold text-lg text-brand-dark">ENROLL CZ spol. s r.o.</p>
            <p>Nová Ves 190</p>
            <p>463 31 Nová Ves u Liberce</p>
            <p className="text-sm opacity-80 mt-3 italic">
              (obec Nová Ves se nachází 5 km od města Chrastavy, cca 12 km od Liberce)
            </p>
          </div>

          <hr className="border-brand-secondary my-2" />

          <div className="space-y-2">
            <h3 className="font-semibold text-brand-dark font-display text-lg">Fakturační údaje</h3>
            <p><span className="font-medium">IČO:</span> 25460161</p>
            <p><span className="font-medium">DIČ:</span> CZ25460161</p>
          </div>
          
          <hr className="border-brand-secondary my-2" />

          <div className="space-y-2">
            <h3 className="font-semibold text-brand-dark font-display text-lg">Kontaktní údaje</h3>
            <p><span className="font-medium">Telefon:</span> +420 482 720 511</p>
            <p><span className="font-medium">Vedoucí výroby:</span> +420 482 725 345</p>
            <p><span className="font-medium">E-mail:</span> <a href="mailto:info@enroll.cz" className="text-brand-accent hover:underline">
              info@enroll.cz
            </a></p>
          </div>

          <hr className="border-brand-secondary my-2" />
          <div className="space-y-2">
            <h3 className="font-semibold text-brand-dark font-display text-lg">Provozní doba</h3>
            <p><span className="font-medium">Pondělí až pátek:</span> 7.00 - 15.30 hod.</p>
            <p><span className="font-medium">Výdej materiálu:</span> POUZE od 8.00 – 10.30 hod. a od 11.00 - 14.00 hod.</p>
          </div>
          {/* Vánoční otevírací doba */}
          <div className="space-y-2">
            <h3 className="font-semibold text-brand-dark font-display text-lg">Vánoční otevírací doba</h3>
            <p> Od <strong>19. 12. 2026</strong> do <strong>3. 1. 2027</strong> bude provozovna z důvodu vánočních svátků uzavřena</p>
          </div>
          
        </div>


        {/* PRAVÝ SLOUPEC - Google Mapa a Kontaktní formulář */}
        <div className="flex flex-col gap-8">
          
          {/* Google Mapa */}
          <div className="w-full h-72 rounded-2xl overflow-hidden border border-brand-secondary shadow-md shadow-brand-shadow/50">
            <iframe
              title="Google Mapa - ENROLL CZ"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2516.3571991054366!2d14.9682662!3d50.8060875!2m3!1f0!0!f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470932c57849e7b9%3A0xc3f283d735071bd1!2sNov%C3%A1%20Ves%20190%2C%20463%2031%20Nov%C3%A1%20Ves%20u%20Liberce!5e0!3m2!1scs!2scz!4v1700000000000!5m2!1scs!2scz"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Kontaktní formulář */}
          <div className="bg-brand-primary p-8 rounded-2xl border border-brand-secondary shadow-md shadow-brand-shadow/50">
            <h2 className="mb-6 font-display text-brand-dark text-xl font-bold">Napište nám</h2>
            
            {submitResult.message && (
              <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${
                submitResult.success 
                  ? 'bg-brand-accent/10 text-brand-accent border border-brand-accent/30' 
                  : 'bg-red-100 text-red-700 border border-red-200'
              }`}>
                {submitResult.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-medium mb-1" htmlFor="name">
                  Jméno a příjmení *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-brand-light border border-brand-secondary rounded-xl text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                  placeholder="Jan Novák"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="email">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-brand-light border border-brand-secondary rounded-xl text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                    placeholder="jan@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="phone">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-brand-light border border-brand-secondary rounded-xl text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                    placeholder="+420 123 456 789"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1" htmlFor="message">
                  Zpráva *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-brand-light border border-brand-secondary rounded-xl text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                  placeholder="Vaše zpráva..."
                ></textarea>
              </div>

              {/* POVINNÝ CHECKBOX PRO GDPR A OBCHODNÍ PODMÍNKY */}
              <div className="flex items-start gap-3 pt-1">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  required
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 accent-[var(--color-brand-accent)] rounded border-brand-secondary cursor-pointer"
                />
                <label htmlFor="consent" className="text-xs sm:text-sm text-brand-dark/80 leading-snug cursor-pointer">
                  Odesláním formuláře souhlasím se zpracováním osobních údajů dle{' '}
                  <Link href="/gdpr" className="text-brand-accent hover:underline font-medium">
                    Zásad ochrany osobních údajů (GDPR)
                  </Link>{' '}
                  a beru na vědomí{' '}
                  <Link href="/termsandconditions" className="text-brand-accent hover:underline font-medium">
                    Všeobecné podmínky
                  </Link>
                  . *
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-3 bg-brand-accent text-brand-dark font-semibold rounded-xl hover:opacity-90 active:scale-95 transition-all self-end cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Odesílá se...' : 'Odeslat zprávu'}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Contact;