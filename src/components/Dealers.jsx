import React, { useState, useEffect, useRef } from 'react';
// Import removed - using direct path instead

const Dealers = () => {
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [expandedContinents, setExpandedContinents] = useState({});
  const [hoveredCards, setHoveredCards] = useState({});
  const sectionRefs = useRef([]);
  const countriesContentRefs = useRef({});
  const [continentContentHeights, setContinentContentHeights] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.dataset.section]));
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateHeights = () => {
      const next = {};
      Object.entries(expandedContinents).forEach(([continentId, isExpanded]) => {
        if (!isExpanded) return;
        const el = countriesContentRefs.current[continentId];
        if (!el) return;
        next[continentId] = el.scrollHeight;
      });
      if (Object.keys(next).length === 0) return;
      setContinentContentHeights(prev => ({ ...prev, ...next }));
    };

    updateHeights();
    window.addEventListener('resize', updateHeights);
    return () => window.removeEventListener('resize', updateHeights);
  }, [expandedContinents]);

  // 处理大洲展开/收缩
  const toggleContinent = (continentId) => {
    setExpandedContinents(prev => ({
      ...prev,
      [continentId]: !prev[continentId]
    }));
  };

  // 处理卡片悬停
  const handleCardHover = (index, isHovered) => {
    setHoveredCards(prev => ({ ...prev, [index]: isHovered }));
  };

  // 大洲数据
  const continentsData = [
    {
      id: 'asia',
      name: 'Asia',
      color: '#000000',
      gradient: '#000000',
      countries: [
        { 
          name: 'United Arab Emirates', 
          dealers: [
            {
              name: 'Dubai Snooker Club',
              fields: [
                { label: 'Address', value: <>Khalid Bin Al Waleed Road, Al Karama, Dubai, UAE</> },
                { label: 'Tel', value: <>+971 50 147 1491 | +971 50 452 0770</> },
                { label: 'Email', value: <><a href="mailto:dubsnkr@eim.ae" style={{ color: '#007AFF', textDecoration: 'none' }}>dubsnkr@eim.ae</a> | <a href="mailto:dubaisnookerclub@gmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>dubaisnookerclub@gmail.com</a></> },
                { label: 'Website', value: <><a href="https://www.dubaisnooker.ae" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>Dubai Snooker Club</a></> },
                { label: 'Instagram', value: <><a href="https://www.instagram.com/dubaisnooker" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>@dubaisnooker</a></> },
              ]
            },
          ]
        },
        { 
          name: 'India', 
          dealers: [
            {
              name: 'Apex Sports Promotion',
              fields: [
                { label: 'Contact Person', value: <>Mohsin Achhava</> },
                { label: 'Tel', value: <>+91 80003 37105</> },
              ]
            },
          ]
        },
        { 
          name: 'Indonesia', 
          dealers: [
            {
              name: 'Eutopia Billiards & Co',
              fields: [
                { label: 'Address', value: <>Jl. Teuku Umar No.39, Dauh Puri Klod, Kecamatan Denpasar Baru, Kota Denpasar, Bali, 80114 (Postal Code)</> },
                { label: 'Tel', value: <>+62 851 9454 9686</> },
                { label: 'Email', value: <><a href="mailto:eutopia.idn@gmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>eutopia.idn@gmail.com</a></> },
                { label: 'Instagram', value: <><a href="https://www.instagram.com/eutopiabilliards?igsh=MXE3NjlwNGhlZXdiNA%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>@eutopiabilliards</a></> },
              ]
            },
          ]
        },
        {
          name: 'Iraq',
          dealers: [
            {
              name: 'Haji Muhsin Billiard Company',
              fields: [
                { label: 'Contact Person', value: <>Shvan Haji</> },
                { label: 'Address', value: <>Aswaq Erbil, Erbil, Iraq</> },
                { label: 'Tel', value: <>+964 750 447 8947</> },
              ]
            },
          ]
        },
        {
          name: 'Israel',
          dealers: [
            {
              name: 'Playon ltd',
              fields: [
                { label: 'Contact Person', value: <>Yaki Matlin</> },
                { label: 'Tel', value: <>+972 52 246 2299</> },
                { label: 'Email', value: <><a href="mailto:yaki@playon.co.il" style={{ color: '#007AFF', textDecoration: 'none' }}>yaki@playon.co.il</a></> },
                { label: 'Website', value: <><a href="https://playon.co.il" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>Playon</a></> },
              ]
            },
          ]
        },
        {
          name: 'Jordan',
          dealers: [
            {
              fields: [
                { label: 'Contact Person', value: <>Abdullah Khraim</> },
                { label: 'Tel', value: <>+962 79 918 7928</> },
                { label: 'Instagram', value: <><a href="https://www.instagram.com/abdullah_khraim" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>@abdullah_khraim</a></> },
              ]
            },
          ]
        },
        {
          name: 'Kazakhstan',
          dealers: [
            {
              name: 'Classic Factory',
              fields: [
                { label: 'Contact Person', value: <>Serkul Bekbol</> },
                { label: 'Tel', value: <>+7 702 574 7474</> },
              ]
            },
          ]
        },
        {
          name: 'Kyrgyzstan',
          dealers: [
            {
              name: 'AS Billiards',
              fields: [
                { label: 'Address', value: <>Kyrgyzstan, Bishkek, Bakaeva st. 4</> },
                { label: 'Tel', value: <>+996 703 305 305</> },
                { label: 'Email', value: <><a href="mailto:biznesman2309@gmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>biznesman2309@gmail.com</a></> },
                { label: 'Instagram', value: <><a href="https://www.instagram.com/asbilliards_shop.kg" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>@asbilliards_shop.kg</a></> },
              ]
            },
            {
              name: 'ISHEN',
              fields: [
                { label: 'Contact Person', value: <>Djakypbekov Ishen</> },
                { label: 'Address', value: <>19/111 Shota Rustavely Street, Bishkek, Kyrgyzstan</> },
                { label: 'Tel', value: <>+996 707 999 727</> },
              ]
            },
          ]
        },
        { 
          name: 'Malaysia', 
          dealers: [
            {
              name: 'Arena Billiards Sport Trading',
              fields: [
                { label: 'Address', value: <>No 23-2 Jalan Sepah Puteri 5/1b, Kota Damansara, PJU 5, 47810 Petaling Jaya, Selangor</> },
                { label: 'Tel', value: <>+60 17 741 6133</> },
              ]
            },
          ]
        },
        {
          name: 'Oman',
          dealers: [
            {
              name: 'Global Delight of Modern Trade',
              fields: [
                { label: 'Contact Person', value: <>Mohammed Moutaz Ajlouni</> },
                { label: 'Tel', value: <>+968 9600 0147</> },
                { label: 'Email', value: <><a href="mailto:inflama111@gmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>inflama111@gmail.com</a></> },
                { label: 'Instagram', value: <><a href="https://www.instagram.com/m.moutaz147" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>@m.moutaz147</a></> },
              ]
            },
          ]
        },
        { 
          name: 'Nepal',
          dealers: [
            {
              name: 'PSM TRADELINK',
              fields: [
                { label: 'Address', value: <>Kalimati, Kathmandu, Nepal</> },
                { label: 'Tel', value: <>+977 9844342057</> },
                { label: 'Email', value: <><a href="mailto:info@psmtradelink.com" style={{ color: '#007AFF', textDecoration: 'none' }}>info@psmtradelink.com</a></> },
              ]
            },
          ]
        },
        {
          name: 'Pakistan', 
          dealers: [
            {
              name: 'Al-Madina Sports',
              fields: [
                { label: 'Contact Person', value: <>Jahanzaib Sheikh</> },
                { label: 'Branch 1', value: <>Shop #13 & 14B, Ichhra Shopping Centre, Main Ferozpur Road, Lahore, Pakistan</> },
                { label: 'Branch 2', value: <>Shop #1 & 2, Ground Floor, Umer Farooq Plaza, Murree Road, Near Chandni Chowk, Rawalpindi, Pakistan</> },
                { label: 'Tel', value: <>+92 309 714 7147</> },
              ]
            },
            {
              name: 'NS TRADERS',
              fields: [
                { label: 'Contact Person', value: <>Nasarullah</> },
                { label: 'Address', value: <>7B Shah Alam Market</> },
                { label: 'Tel', value: <>+92 42 3763 2693</> },
              ]
            },
          ]
        },
        { 
          name: 'Thailand', 
          dealers: [
            {
              name: 'Grand999',
              fields: [
                { label: 'Address', value: <>55/12 Moo.1 Phetchakasem R. Omyai Sampran Nakhonpathom</> },
                { label: 'Tel', value: <>+66 83 593 5939</> },
                { label: 'Email', value: <><a href="mailto:grandtriplenine@gmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>grandtriplenine@gmail.com</a></> },
              ]
            },
          ]
        },
        { 
          name: 'Vietnam', 
          dealers: [
            {
              name: 'HSP Billiards Equipment',
              fields: [
                { label: 'Contact Person', value: <>Ho So Phat</> },
                { label: 'Address', value: <>1D/7 Binh Gia, Ward 13, Tan Binh District, Ho Chi Minh City, Vietnam</> },
                { label: 'Tel', value: <>+84 933 186 818</> },
              ]
            },
            {
              name: 'Le Hoang Billiards',
              fields: [
                { label: 'Address', value: <>332 Tran Hung Dao, Phuong Le Dai Hanh, Hai Phong City</> },
                { label: 'Tel', value: <>+84 931 295 222</> },
                { label: 'Email', value: <><a href="mailto:Hoanguyen96neu@gmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>Hoanguyen96neu@gmail.com</a></> },
                { label: 'Facebook', value: <><a href="https://www.facebook.com/share/17KzGNfzAa/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>Le Hoang Billiards</a></> },
                { label: 'Zalo', value: <>+84 931 295 222</> },
              ]
            },
            {
              name: 'Tieu Tu Billiards Shop',
              fields: [
                { label: 'Address', value: <>433/10 Hai Ba Trung Street, Vo Thi Sau Ward, District 3, Ho Chi Minh City, Vietnam</> },
                { label: 'Tel', value: <>+84 358 048 810</> },
              ]
            },
          ]
        }
      ]
    },
    {
      id: 'europe',
      name: 'Europe',
      color: '#000000',
      gradient: '#000000',
      countries: [
        { 
          name: 'Belgium', 
          dealers: [
            {
              name: 'Pro Fit Billiards',
              fields: [
                { label: 'Contact Person', value: <>Edwin Depoorter</> },
                { label: 'Tel', value: <>+32 499 186 978</> },
                { label: 'Email', value: <><a href="mailto:edwindepoorter@gmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>edwindepoorter@gmail.com</a></> },
                { label: 'Website', value: <><a href="https://profitbilliards.be" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>Pro Fit Billiards</a></> },
              ]
            },
          ]
        },
        {
          name: 'Greece',
          dealers: [
            {
              name: 'JOLLY BILLIARDS',
              fields: [
                { label: 'Contact Person', value: <>FOTIS NAKOS</> },
                { label: 'Address', value: <>zakinthou 47, Athens kypseli, Greece</> },
                { label: 'Postal Code', value: <>11362</> },
                { label: 'Tel', value: <>+30 694 432 0534</> },
                { label: 'Email', value: <><a href="mailto:fotismaxi@hotmail.com" style={{ color: '#007AFF', textDecoration: 'none' }}>fotismaxi@hotmail.com</a></> },
              ]
            },
          ]
        },
        {
          name: 'Sweden',
          dealers: [
            {
              name: 'Spelbord.se',
              fields: [
                { label: 'Contact Person', value: <>Hjalmar Thor</> },
                { label: 'Address', value: <>Lotangsgatan 2, 80301 Gavle, Sweden</> },
                { label: 'Tel', value: <>+46 26 222 20 26</> },
                { label: 'Email', value: <><a href="mailto:info@spelbord.se" style={{ color: '#007AFF', textDecoration: 'none' }}>info@spelbord.se</a></> },
                { label: 'Website', value: <><a href="https://spelbord.se" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>Spelbord</a></> },
              ]
            },
          ]
        },
        { 
          name: 'United Kingdom', 
          dealers: [
            {
              name: 'Dunstable Snooker Club',
              fields: [
                { label: 'Contact Person', value: <>Suny Singh</> },
                { label: 'Email', value: <><a href="mailto:dunstablesnooker@outlook.com" style={{ color: '#007AFF', textDecoration: 'none' }}>dunstablesnooker@outlook.com</a></> },
              ]
            },
            {
              name: 'Cuephoria Limited',
              fields: [
                { label: 'Contact Person', value: <>Paul Wright</> },
                { label: 'Tel', value: <>+44 1233 632967 | +44 7973 967679</> },
                { label: 'Address', value: <>Unit 2 Retail Warehouse, Eastmead Avenue, Ashford, Kent. TN23 7RX</> },
                { label: 'Email', value: <><a href="mailto:paul@cuephoria.co.uk" style={{ color: '#007AFF', textDecoration: 'none' }}>paul@cuephoria.co.uk</a></> },
                { label: 'Facebook', value: <><a href="https://www.facebook.com/cuephoria.cues" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>Cuephoria Cues</a></> },
                { label: 'Instagram', value: <><a href="https://www.instagram.com/cuephoria.cues" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>@cuephoria.cues</a></> },
              ]
            },
          ]
        },
        {
          name: 'Ukraine',
          dealers: [
            {
              name: 'TT-Billiard',
              fields: [
                { label: 'Address', value: <>Europeyskoho Soyusa 35, Kyiv, Ukraine, 04108</> },
                { label: 'Tel', value: <>+380 67 236 4341 | +380 50 443 1028</> },
                { label: 'Email', value: <><a href="mailto:info@tt-billiard.ua" style={{ color: '#007AFF', textDecoration: 'none' }}>info@tt-billiard.ua</a></> },
                { label: 'Instagram', value: <><a href="https://www.instagram.com/tt_billiard" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>@tt_billiard</a></> },
              ]
            },
            {
              name: 'Billiard-Prime',
              fields: [
                { label: 'Address', value: <>Bohdana Khmelnytskoho, 110A, Dnipro, Ukraine</> },
                { label: 'Tel', value: <>+380 67 633 4334</> },
              ]
            },
          ]
        }
      ]
    },
    {
      id: 'africa',
      name: 'Africa',
      color: '#000000',
      gradient: '#000000',
      countries: [
        {
          name: 'Morocco',
          dealers: [
            {
              name: 'LA MAISON DU BILLARD',
              fields: [
                { label: 'Address', value: <>8 Rue Jaafar Ibnou Al Habib, Bourgogne</> },
                { label: 'Tel', value: <>+212 522 221 840</> },
              ]
            },
          ]
        },
        { 
          name: 'South Africa', 
          dealers: [
            {
              name: 'Crown Snooker & Pool Shop',
              fields: [
                { label: 'Contact Person', value: <>Cuban Moodley</> },
                { label: 'Tel', value: <>+27 84 068 9572</> },
                { label: 'Email', value: <><a href="mailto:ceo@prosnooker.co.za" style={{ color: '#007AFF', textDecoration: 'none' }}>ceo@prosnooker.co.za</a></> },
              ]
            },
          ]
        }
      ]
    },
    {
      id: 'north-america',
      name: 'North America',
      color: '#000000',
      gradient: '#000000',
      countries: []
    },
    {
      id: 'south-america',
      name: 'South America',
      color: '#000000',
      gradient: '#000000',
      countries: []
    },
    {
      id: 'oceania',
      name: 'Oceania',
      color: '#000000',
      gradient: '#000000',
      countries: [
        { 
          name: 'Australia', 
          dealers: [
            {
              name: 'The Snooker Shop',
              fields: [
                { label: 'Contact Person', value: <>Jason Hastings</> },
                { label: 'Tel', value: <>+61 448 429 059</> },
                { label: 'Email', value: <><a href="mailto:jason@thesnookershop.com.au" style={{ color: '#007AFF', textDecoration: 'none' }}>jason@thesnookershop.com.au</a></> },
                { label: 'Website', value: <><a href="https://thesnookershop.com.au" target="_blank" rel="noopener noreferrer" style={{ color: '#007AFF', textDecoration: 'none' }}>The Snooker Shop</a></> },
              ]
            },
          ]
        }
      ]
    }
  ];

  const pageStyle = {
    background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 50%, #f8f9fa 100%)',
    minHeight: '100vh',
    position: 'relative',
    zIndex: 10,
    fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
  };

  // Hero Section
  const heroStyle = {
    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/images/dealers.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center 30%',
    backgroundRepeat: 'no-repeat',
    color: '#ffffff',
    padding: '180px 0 144px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const heroOverlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.4) 100%)',
    zIndex: 1
  };


  const heroContentStyle = {
    position: 'relative',
    zIndex: 3,
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 40px',
    textAlign: 'center'
  };

  const heroTitleStyle = {
    fontSize: '88px',
    fontWeight: 800,
    marginBottom: '40px',
    letterSpacing: '-0.04em',
    fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
    background: 'linear-gradient(135deg, #ffffff 0%, #e6f3ff 50%, #cce7ff 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    animation: 'fadeInUp 1.2s ease-out',
    textShadow: '0 8px 30px rgba(0, 122, 255, 0.3), 0 4px 15px rgba(0, 0, 0, 0.5)',
    lineHeight: 1.1,
    filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))'
  };

  const heroSubtitleStyle = {
    fontSize: '26px',
    opacity: 0.95,
    margin: '0 auto',
    lineHeight: 1.7,
    fontWeight: 400,
    animation: 'fadeInUp 1.2s ease-out 0.4s both',
    color: '#ffffff',
    textShadow: '0 4px 20px rgba(0, 0, 0, 0.6), 0 2px 8px rgba(0, 122, 255, 0.3)',
    letterSpacing: '0.01em',
    filter: 'drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5))'
  };

  // Content Section
  const contentSectionStyle = {
    padding: '96px 0',
    background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 50%, #f8f9fa 100%)',
    position: 'relative'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 40px'
  };

  const sectionTitleStyle = {
    fontSize: '52px',
    fontWeight: 700,
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: '20px',
    fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
    letterSpacing: '-0.02em'
  };

  const sectionSubtitleStyle = {
    fontSize: '18px',
    color: '#666666',
    textAlign: 'center',
    marginBottom: '56px',
    margin: '0 auto 56px',
    fontWeight: 400,
    maxWidth: '600px'
  };


  // CSS animations
  const styles = `
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
    }


    .floating-element {
      animation: float 3s ease-in-out infinite;
    }

    .continent-card {
      transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      cursor: pointer;
    }

    .continent-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
    }

    .countries-content {
      overflow: hidden;
      transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }

    .country-item {
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.3s ease;
    }

    .country-item.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .expand-icon {
      transition: transform 0.3s ease;
    }

    .expand-icon.expanded {
      transform: rotate(180deg);
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <div style={pageStyle}>
        {/* Hero Section */}
        <div id="hero" style={heroStyle}>
          <div style={heroOverlayStyle}></div>
          <div className="page-hero-content" style={heroContentStyle}>
            <h1 className="page-hero-title" style={heroTitleStyle}>Our Distributors</h1>
            <p className="page-hero-subtitle" style={heroSubtitleStyle}>
              Find authorized PNS distributors worldwide for premium billiard cloth and exceptional service.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div style={contentSectionStyle}>
          <div className="container" style={containerStyle}>
            <h2 style={sectionTitleStyle}>Global Network</h2>
            <p style={sectionSubtitleStyle}>
              Our trusted partners deliver PNS quality across the globe.<br />
              Click on any continent to explore distributors in different countries.
            </p>

            {/* Continents Grid */}
            <div 
              ref={el => sectionRefs.current[0] = el}
              data-section="continents"
              style={{
                opacity: visibleSections.has('continents') ? 1 : 0,
                transform: visibleSections.has('continents') ? 'translateY(0)' : 'translateY(60px)',
                transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              <div 
                className="continent-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '30px',
                  marginBottom: '40px',
                  alignItems: 'start'
                }}
              >
                {continentsData.map((continent, index) => (
                  <div 
                    key={continent.id}
                    className="continent-card"
                    style={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(20px)',
                      borderRadius: '24px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: hoveredCards[index] 
                        ? '0 25px 50px rgba(0, 0, 0, 0.15)' 
                        : '0 8px 32px rgba(0, 0, 0, 0.1)',
                      overflow: 'hidden',
                      transform: hoveredCards[index] ? 'translateY(-8px)' : 'translateY(0)',
                      transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    }}
                    onMouseEnter={() => handleCardHover(index, true)}
                    onMouseLeave={() => handleCardHover(index, false)}
                  >
                    {/* Continent Header */}
                    <div 
                      style={{
                        padding: '32px 32px 24px',
                        background: continent.gradient,
                        color: '#ffffff',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      onClick={() => toggleContinent(continent.id)}
                    >
                      {/* Background pattern */}
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                        opacity: 0.1
                      }} />
                      
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        position: 'relative',
                        zIndex: 1
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div>
                            <h3 style={{
                              fontSize: '1.6em',
                              fontWeight: 700,
                              margin: 0,
                              fontFamily: "'SF Pro Display', sans-serif",
                              textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                            }}>
                              {continent.name}
                            </h3>
                            <p style={{
                              fontSize: '0.9em',
                              margin: '4px 0 0',
                              opacity: 0.9,
                              fontWeight: 500
                            }}>
                              {continent.countries.length} countries
                            </p>
                          </div>
                        </div>
                        <div 
                          className={`expand-icon ${expandedContinents[continent.id] ? 'expanded' : ''}`}
                          style={{
                            fontSize: '1.5rem',
                            transform: expandedContinents[continent.id] ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.3s ease'
                          }}
                        >
                          ▼
                        </div>
                      </div>
                    </div>

                    {/* Countries Content */}
                    <div 
                      className="countries-content"
                      ref={(el) => {
                        if (el) countriesContentRefs.current[continent.id] = el;
                      }}
                      style={{
                        maxHeight: expandedContinents[continent.id]
                          ? `${continentContentHeights[continent.id] || 0}px`
                          : '0',
                        transition: 'max-height 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                        overflow: 'hidden'
                      }}
                    >
                      <div className="countries-inner" style={{
                        padding: expandedContinents[continent.id] ? '24px 32px 32px' : '0 32px'
                      }}>
                        {continent.countries.map((country, countryIndex) => (
                          <div 
                            key={country.name}
                            className={`country-item ${expandedContinents[continent.id] ? 'visible' : ''}`}
                            style={{
                              marginBottom: '20px',
                              padding: '20px',
                              background: 'rgba(255, 255, 255, 0.5)',
                              borderRadius: '16px',
                              border: `1px solid ${continent.color}20`,
                              opacity: expandedContinents[continent.id] ? 1 : 0,
                              transform: expandedContinents[continent.id] ? 'translateY(0)' : 'translateY(20px)',
                              transition: `all 0.3s ease ${countryIndex * 0.1}s`,
                              borderLeft: `4px solid ${continent.color}`
                            }}
                          >
                            <h4 style={{
                              fontSize: '19px',
                              fontWeight: 600,
                              color: '#1a1a1a',
                              margin: '0 0 12px',
                              fontFamily: "'SF Pro Display', sans-serif"
                            }}>
                              {country.name}
                            </h4>
                            <div className="dealer-list">
                              {country.dealers.map((dealer, dealerIndex) => (
                                <section className="dealer-entry" key={dealer.name || dealerIndex}>
                                  {dealer.name && <h5 className="dealer-name">{dealer.name}</h5>}
                                  <dl className="dealer-details">
                                    {dealer.fields.map(({ label, value }) => (
                                      <div className="dealer-field" key={label}>
                                        <dt>{label}</dt>
                                        <dd>{value}</dd>
                                      </div>
                                    ))}
                                  </dl>
                                </section>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information for Distributors */}
            <div 
              ref={el => sectionRefs.current[1] = el}
              data-section="dealer-contact"
              style={{
                marginTop: '80px',
                opacity: visibleSections.has('dealer-contact') ? 1 : 0,
                transform: visibleSections.has('dealer-contact') ? 'translateY(0)' : 'translateY(60px)',
                transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                transitionDelay: '0.2s'
              }}
            >
              <div className="dealer-inquiries" style={{
                background: '#000000',
                borderRadius: '24px',
                padding: '60px 40px',
                textAlign: 'center',
                color: '#ffffff'
              }}>
                <h3 className="dealer-inquiries-title" style={{
                  fontSize: '35px',
                  fontWeight: 700,
                  marginBottom: '24px',
                  color: '#ffffff'
                }}>
                  Distributor Inquiries
                </h3>
                <p className="dealer-inquiries-text" style={{
                  fontSize: '19px',
                  marginBottom: '32px',
                  color: '#e0e0e0',
                  lineHeight: 1.6,
                  maxWidth: '800px',
                  margin: '0 auto 32px'
                }}>
                  Interested in becoming a PNS distributor or need distributor support?<br />
                  Contact our partnership team.
                </p>
                <div className="dealer-inquiries-actions" style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '20px',
                  flexWrap: 'wrap'
                }}>
                  <a
                    href="mailto:pnsbilliardcloth@gmail.com"
                    className="dealer-inquiries-button"
                    style={{
                      background: '#007AFF',
                      color: '#ffffff',
                      padding: '14px 28px',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                  >
                    Contact Us
                  </a>
                  <a
                    href="https://wa.me/8618505200972"
                    className="dealer-inquiries-button"
                    style={{
                      background: 'transparent',
                      color: '#ffffff',
                      padding: '14px 28px',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: 600,
                      textDecoration: 'none',
                      border: '2px solid #ffffff',
                      transition: 'all 0.3s ease',
                      display: 'inline-block'
                    }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dealers;
