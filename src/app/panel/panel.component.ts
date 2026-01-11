import { Component } from '@angular/core';
import emailjs from '@emailjs/browser';

interface Pump {
  title: string;
  module: string;
  brand: string;
  hp: string;
controller :string;
  head: string;
  flowRate: string;
  category: string;
  power: string;
  price: string;
  imageUrl : string
}

interface Subscriber {
  name: string;
  email: string;
  mobile: string;
  remarks: string;

}
@Component({
  selector: 'app-panel',
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.css'],
})
export class PanelComponent {
  filteredPumps: Pump[] = [];

  constructor(){
    // Initialize EmailJS
    emailjs.init(this.PUBLIC_KEY);
    
  }

  ngOnInit(): void {
    this.startAutoSlide();
    this.filteredPumps = this.pumps;
    this.filter('2HP');
   const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
  console.log('All subscribers:', subscribers);
  }

  
  slides = [
    { image: 'assets/pic/Deskbanner.jpg', alt: 'Slide 1' },
    { image: 'assets/pic/water-pump-img 2.jpg', alt: 'Slide 2' },
    { image: 'assets/pic/pic1.jpg', alt: 'Slide 3' },
    { image: 'assets/pic/water-pump-img6.jpg', alt: 'Slide 4' },
    { image: 'assets/pic/IMG0.jpg', alt: 'Slide 5' },
  ];

  // pumps: Pump[] = [
  //     { title: '2 HP DC Solar Submersible Pumping System', model: 'CSPM-020DC-030', brand: 'Crompton', hp: '2HP', head: '30 meters (Approx. 100 feet)', flowRate: '68,400 Litres per Day (LPD)', category: 'DC Solar Submersible Pump', power: '1.5Kw', price: 34300 },
  //     { title: '3HP 30M MONO DC SOLAR SUBMERSIBLE PUMP', model: 'CSPM-030DC-030', brand: 'Crompton', hp: '3HP', head: '', flowRate: '', category: 'DC', power: '', price: 43700 },
  //     //{ title: '3HP 50M MONO DC SOLAR SUBMERSIBLE PUMP', model: 'CSPM-030DC-050', brand: 'Crompton', hp: '3HP', head: 50, flowRate: 69000, category: 'DC', power: 3000, price: 45800 },
  //     { title: '5HP 50M MONO DC SOLAR SUBMERSIBLE PUMP', model: 'CSPM-050DC-050', brand: 'Crompton', hp: '5HP', head: '', flowRate: '', category: 'DC', power: '', price: 62000 },
  //     { title: '7.5HP 60M MONO DC SOLAR SUBMERSIBLE PUMP', model: 'CSPM-075DC-060', brand: 'Crompton', hp: '7.5HP', head: '', flowRate: '', category: 'DC', power: '', price: 85000 },
  //     { title: '10HP 70M MONO DC SOLAR SUBMERSIBLE PUMP', model: 'CSPM-100DC-070', brand: 'Crompton', hp: '10HP', head: '', flowRate: '', category: 'DC', power: '', price: 110000 }
  //   ];

  pumps = [
    {
      title: 'Compact Utility Pump',
      module: 'Vikram-600W',
      brand: 'CRI & TEXMO',
      hp: '2HP',
      controller : 'micrab & ectrone',
      head: '30 m',
      flowRate: '32000 L/day',
      category: 'Submersible & Centrifugal',
      power: '1.5 kW',
      price: '₹90,000 + GST',
     imageUrl: 'assets/pic/2HP.jpg'
    },
    {
      title: 'High Efficiency Pump',
      module: 'Vikram-600 or 585W',
      brand: 'CRI & TEXMO',
      hp: '3HP',
       controller : 'micrab & ectrone',
      head: '50 m',
      flowRate: '70000 L/day',
      category: 'Submersible & Centrifugal',
      power: '2.2 kW',
      price: '₹1,60,000 + GST',
      imageUrl: 'assets/pic/3HP.jpg'
    },
    {
      title: 'Industrial Pump',
      module: 'vikram or UTL or EMMVEE',
      brand: 'CRI & TEXMO',
      hp: '5HP',
       controller : 'micrab & ectrone',
      head: '30 ,50 ,70 ,100 ,120 m',
      flowRate: '120000 L/day',
      category: 'Submersible & Centrifugal',
      power: '3.7 kW',
      price: '₹2,60,000 to 2,90,000 + GST',
      imageUrl: 'assets/pic/5HP.jpg'
    },
    {
      title: 'Heavy Duty Pump',
      module: 'vikram or UTL or EMMVEE',
      brand: 'CRI & TEXMO',
      hp: '7.5HP',
       controller : 'micrab & ectrone',
      head: ' Upto 150 m',
      flowRate: '160000 L/day',
      category: 'Submersible & Centrifugal',
      power: '5.5 kW',
      price: '₹2,90,000 to 3,60,000 + GST',
      imageUrl: 'assets/pic/7HP.jpg'
    },
    {
      title: 'High Capacity Pump',
      module: 'vikram or UTL or EMMVEE',
      brand: 'CRI & TEXMO',
      hp: '10HP',
      controller : 'micrab & ectrone',
      head: 'Upto 105 m',
      flowRate: '210000 L/day',
      category: 'Submersible & Centrifugal',
      power: '7.5 kW',
      price: '₹3,60,000 to 4,10,000 + GST',
      imageUrl: 'assets/pic/10HP.jpg'
    },
  ];

  email: string = '';
  subscriber: Subscriber = { name: '', email: '', mobile: '',remarks:'' };
  subscribed: boolean = false;
  currentIndex = 0;
  autoSlideIntervalId: any;

  menuOpen = false;

  isMenuOpen = false;
  isMobile = false;
  private readonly MOBILE_BREAKPOINT = 900;

  private PUBLIC_KEY = 'uDZMlGLnBWBLOlhVB';      // e.g., user_abc123XYZ
  private SERVICE_ID = 'service_ezyoyjc';     // e.g., service_gmail123
  private TEMPLATE_ID = 'template_puofnvs';   // e.g., template_newsletter

  filter(hp: string): void {
    if (hp === 'all') {
      this.filteredPumps = this.pumps;
    } else {
      this.filteredPumps = this.pumps.filter((pump) => pump.hp === hp);
    }
  }

//    toggleMenu(): void { const menu = document.getElementById("bottomMenu"); if (menu) { menu.classList.toggle("active"); } }
// initNavbar(): void { const hamburger = document.querySelector(".hamburger"); if (hamburger) { hamburger.addEventListener("click", () => this.toggleMenu()); } }

toggleMenu(): void { this.menuOpen = !this.menuOpen; }

  openInNewTab(event: Event) {
  event.preventDefault(); 
  const target = event.target as HTMLAnchorElement;
  const href = target.closest('a')?.href;
  if (href) {
    window.open(href, '_blank');
  }
}

  // Show previous slide
  prev() {
    this.currentIndex =
      this.currentIndex === 0 ? this.slides.length - 1 : this.currentIndex - 1;
  }

  // Show next slide
  next() {
    this.currentIndex =
      this.currentIndex === this.slides.length - 1 ? 0 : this.currentIndex + 1;
  }
  ngOnDestroy(): void {
    this.stopAutoSlide();
  }


  startAutoSlide() {
    this.autoSlideIntervalId = setInterval(() => {
      this.next();
    }, 3000); // Change slide every 3 seconds (adjust as needed)
  }

  stopAutoSlide() {
    if (this.autoSlideIntervalId) {
      clearInterval(this.autoSlideIntervalId);
    }
  }
  // For indicator click
  goToSlide(index: number) {
    this.currentIndex = index;
  }

  

  scrollToSection(sectionId: string, event: Event): void {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // Close menu after navigation on mobile
     this.menuOpen = false;
  }

  // Example data for sections
  pvModelDetails = {
    title: 'PV Model (Solar Panels)',
    description:
      'Solar panels convert sunlight into electricity using photovoltaic cells. Types include monocrystalline and polycrystalline.',
    image: 'assets/pic/solarIMG.jpg',
  };

  batteryDetails = {
    title: 'On-Grid systerm',
    description:
      'An on-grid (grid-tied) solar system connects directly to the utility grid. It generates electricity from rooftop or ground-mounted solar panels during the day, powers your home/load first, and exports excess power to the grid. No batteries are typically needed, making it cost-effective.',
    image: 'assets/pic/ongrid.jpg',
  };

  inverterDetails = {
    title: 'Off-Grid systerm',
    description:
      'An off-grid (standalone) solar system operates independently of the utility grid. It uses solar panels to generate power, stores excess energy in batteries for nighttime or cloudy days, and includes components like charge controllers and inverters. Ideal for remote areas, farms, or where grid reliability is low.',
    image: 'assets/pic/offgrid.jpg',
  };

  waterPumpDetails = {
    title: 'Solar Water Pump',
    description:
      'Solar water pumps use solar energy to lift water for irrigation, livestock, and household use. Types include submersible and surface pumps.',
    image: 'assets/pic/pmp2.jpg',
  };
  homeUsesDetails = {
  title: 'Solar for Home Uses',
  description:
    'Solar energy can power household appliances, lighting, fans, and even heating/cooling systems. It reduces electricity bills and provides clean, renewable energy for everyday living.',
  image: 'assets/pic/domsolar.jpg',
};

 homeUsesCCTVDetails = {
  title: 'Solar for CCTV Uses',
  description:
    'Solar CCTV cameras (also known as solar security cameras) are wireless or standalone surveillance systems powered by solar panels, often with built-in batteries for 24/7 operation. ',
  image: 'assets/pic/LS.jpg',
};

 streetlightDetails = {
  title: 'Solar for Street Light',
  description:
    'Solar street lights are standalone, off-grid lighting systems powered by solar energy. They feature a solar panel that charges a battery during the day, which powers an LED lamp at night.',
  image: 'assets/pic/streetlight.jpg',
};


onSubscribe(): void {
    // Validation
    if (!this.subscriber.name || !this.subscriber.email || !this.subscriber.mobile.match(/^\d{10}$/) ||!this.subscriber.remarks) {
      alert('Please fill all fields correctly (10-digit mobile)');
      return;
    }

    // Optional: Save to localStorage
    let subscribers: Subscriber[] = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    if (!subscribers.some(s => s.email === this.subscriber.email)) {
      subscribers.push({ ...this.subscriber });
      localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
    }

    // Send to your Gmail
    const templateParams = {
      name: this.subscriber.name,
      email: this.subscriber.email,
      mobile: this.subscriber.mobile,
      remarks : this.subscriber.remarks
    };

    emailjs.send(this.SERVICE_ID, this.TEMPLATE_ID, templateParams)
      .then(() => {
        this.subscribed = true;
        alert('Thank you! Details sent to your email.');
      })
      .catch((error) => {
        console.error('Email send failed:', error);
        alert('Saved locally, but email failed. Check console.');
        this.subscribed = true;
      });

    // Reset form
    this.subscriber = { name: '', email: '', mobile: '', remarks:'' };
  }

}
