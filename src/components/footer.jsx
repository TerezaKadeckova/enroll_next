import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-light pt-10 pb-6 border-t border-slate-800 text-sm w-full">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start md:items-stretch pb-8 border-b border-white/10">
          
          {/* 1. SLOUPCEK (VLEVO): Logo firmy a popis zarovnaný na spodní linku */}
          <div className="flex flex-col items-center md:items-start md:justify-between md:h-full gap-3">
            <Link 
              href="/" 
              className="bg-white px-4 py-2.5 rounded-xl inline-flex items-center justify-center shadow-sm hover:opacity-95 transition-opacity"
            >
              <img 
                src="/images/enroll-logo.webp" 
                alt="ENROLL CZ spol. s r.o." 
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-brand-light/70 text-center md:text-left max-w-xs">
              Vývoj, výroba a aplikace ekologických foukaných izolací a aplikačních strojů.
            </p>
          </div>

          {/* 2. SLOUPCEK (UPROSTŘED): Kontaktní a fakturační údaje */}
          <div className="flex flex-col items-center md:items-start gap-1.5 text-center md:text-left">
            <h3 className="font-display font-bold text-base text-brand-dark uppercase tracking-wider mb-1">
              Kontaktní údaje
            </h3>
            <p className="font-semibold text-brand-light">ENROLL CZ spol. s r.o.</p>
            <p className="text-brand-light/80">Nová Ves 190, 463 31 Nová Ves u Liberce</p>
            <p className="text-brand-light/80">
              <span className="font-medium text-brand-light">IČO:</span> 25460161 |{' '}
              <span className="font-medium text-brand-light">DIČ:</span> CZ25460161 (plátce DPH)
            </p>
            <p className="text-brand-light/80">
              <span className="font-medium text-brand-light">Datová schránka:</span> 4rm4az3
            </p>
            <p className="text-brand-light/80 pt-1">
              <span className="font-medium text-brand-light">Tel.:</span>{' '}
              <a href="tel:+420482720511" className="hover:text-brand-accent transition-colors">
                +420 482 720 511
              </a>
            </p>
            <p className="text-brand-light/80">
              <span className="font-medium text-brand-light">E-mail:</span>{' '}
              <a href="mailto:info@enroll.cz" className="text-brand-accent hover:underline">
                info@enroll.cz
              </a>
            </p>
          </div>

          {/* 3. SLOUPCEK (VPRAVO): GDPR, Obchodní podmínky, FB a YouTube zarovnané dolů k lince */}
          <div className="flex flex-col items-center md:items-end md:justify-end md:h-full gap-2 text-center md:text-right">
           <h3 className="font-display font-bold text-base text-brand-dark uppercase tracking-wider mb-1">
              Obchodni podmínky a ochrana osobních údajů
            </h3> 
            <Link 
              href="/gdpr" 
              className="text-brand-light/85 hover:text-brand-accent transition-colors"
            >
              Ochrana osobních údajů (GDPR)
            </Link>
            <Link 
              href="/termsandconditions" 
              className="text-brand-light/85 hover:text-brand-accent transition-colors"
            >
              Obchodní podmínky
            </Link>

            <div className="flex items-center gap-4 pt-2">
              <a 
                href="https://www.facebook.com/enrollCZ" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook ENROLL CZ"
                className="inline-flex items-center gap-1.5 text-brand-light/85 hover:text-brand-accent transition-colors font-medium"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>Facebook</span>
              </a>

              <a 
                href="https://www.youtube.com/@enrollcz" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="YouTube ENROLL CZ"
                className="inline-flex items-center gap-1.5 text-brand-light/85 hover:text-brand-accent transition-colors font-medium"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>YouTube</span>
              </a>
            </div>
          </div>

        </div>

        {/* Spodní řádek s copyrightem */}
        <div className="pt-6 text-center text-xs text-brand-light/70">
          <p>&copy; {new Date().getFullYear()} Enroll CZ spol. s r.o. Všechna práva vyhrazena.</p>
        </div>

      </div>
    </footer>
  );
}