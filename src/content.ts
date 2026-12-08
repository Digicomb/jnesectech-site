// All site copy lives here, adapted from the 2023 WordPress site (jnesectech.com).

export const company = {
  name: 'JNE Security and Technology',
  phone: '(502) 276-1858',
  phoneHref: 'tel:+15022761858',
  phoneIntl: '+1-502-276-1858',
  email: 'inquiries@jnesectech.com',
  facebook: 'https://www.facebook.com/people/JNE-Security-Systems/100063616898575/',
  // ServiceM8 online booking / quote request (same link the old site used)
  bookingUrl:
    'https://book.servicem8.com/request_service_booking?strVendorUUID=16c848a4-987b-40eb-9603-1c052e423efb',
  founded: 2010,
  // Louisville Metro Police Department alarm company license
  alarmLicense: 'LMPD LIC#789',
};

export type Service = {
  id: string;
  title: string;
  image: string;
  /** Photo description for screen readers and image search; empty if decorative. */
  alt: string;
  summary: string;
  groups: { heading: string; items: string[] }[];
  note?: string;
};

export const services: Service[] = [
  {
    id: 'security',
    title: 'Security',
    image: 'security',
    alt: 'Person checking a home security camera feed on a tablet',
    summary:
      'Burglar, fire and life-safety systems for houses, condos, offices and storefronts, monitored around the clock. Arm, disarm and check in from your phone, whether you are at work, on vacation or upstairs in bed.',
    groups: [
      {
        heading: 'For your home',
        items: [
          'Door, window, motion and glass-break sensors',
          'Smoke, fire, carbon monoxide and flood protection',
          'Arm, disarm and get alerts from your phone',
          'Video doorbells, smart locks and garage door control',
        ],
      },
      {
        heading: 'For your business',
        items: [
          'Intrusion, fire and life-safety systems',
          'Automatic arming schedules and user codes',
          'Alerts when someone opens or closes',
          'Integration with cameras and access control',
        ],
      },
      {
        heading: 'Why choose our systems',
        items: [
          'Over 25 years of combined experience serving Kentucky, Indiana and Ohio',
          'FM-approved, UL-listed equipment from major manufacturers',
          'Cellular backup, so a cut phone line does not interrupt service',
          'Installed by licensed technicians with years of field experience',
          'A service plan for as long as you are monitored',
          'Financing, flexible contracts and payment terms',
        ],
      },
    ],
  },
  {
    id: 'surveillance',
    title: 'Surveillance',
    image: 'surveillance',
    alt: 'Security camera mounted on a pole against a blue sky',
    summary:
      'Cameras that let you see what is happening at home or at work from anywhere. Keep an eye on the front porch, driveway and backyard, or deter theft and protect your business against false claims, with continuous digital recording that never degrades.',
    groups: [
      {
        heading: 'For your home',
        items: [
          'Video doorbells and porch cameras',
          'Driveway, garage and backyard coverage',
          'Live view and recordings on your phone',
          'HD coax cameras: a lower-cost option for homes',
        ],
      },
      {
        heading: 'For your business',
        items: [
          'High-megapixel IP cameras with identification-quality video',
          'Hybrid recorders that mix IP and HD coax cameras',
          'Up to 20 TB of storage and more',
          'Evidence against theft and slip-and-fall claims',
        ],
      },
    ],
    note: 'Do you need identification-quality video or just video verification? We will help you decide.',
  },
  {
    id: 'video-monitoring',
    title: 'Video Monitoring',
    image: 'video-monitoring',
    alt: 'Security operator watching live camera feeds on several monitors',
    summary:
      'Cameras are most useful when someone is paying attention. Get real-time alerts and live video when something happens, and recorded footage that gives police real evidence. Paired with analytics and AI, monitoring spots threats as they happen.',
    groups: [
      {
        heading: 'For your home',
        items: [
          'Know who is at the door before you answer',
          'Alerts for package theft and prowlers',
          'Check on kids, pets and older relatives',
          'Footage police and insurers can use',
        ],
      },
      {
        heading: 'For your business',
        items: [
          'Real-time monitoring and immediate response',
          'Visitor verification at access points',
          'Evidence for investigations, liability and compliance',
          'Loss prevention that can reduce the need for security staff',
        ],
      },
    ],
  },
  {
    id: 'access-control',
    title: 'Access Control',
    image: 'access-control',
    alt: 'Finger pressing a PDK access control reader on a glass door',
    summary:
      'Decide who gets in and when. From smart locks and keypad entry at home to card, fob and biometric systems for buildings with many doors and employees, we install it professionally and show you how to use it.',
    groups: [
      {
        heading: 'For your home',
        items: [
          'Smart locks and keypad entry',
          'Temporary codes for sitters, cleaners and contractors',
          'Lock and unlock from your phone',
        ],
      },
      {
        heading: 'For your business',
        items: [
          'Cards, codes, key fobs or biometrics',
          'Grant or revoke access in real time, from anywhere',
          'No rekeying when someone leaves; just remove their code',
          'Reports, badges and integration with video',
        ],
      },
    ],
  },
  {
    id: 'technology-networks',
    title: 'Technology & Networks',
    image: 'networks',
    alt: '',
    summary:
      'Your one-stop IT partner for home and business: reliable Wi-Fi and networks, firewalls, phones and audio/visual, with equipment from Ubiquiti, Cisco, Netgear and Meraki.',
    groups: [
      {
        heading: 'For your home',
        items: [
          'Whole-home Wi-Fi without dead spots',
          'A solid network for cameras and smart devices',
          'Home office setup and support',
        ],
      },
      {
        heading: 'For your business',
        items: [
          'Network creation and ongoing management',
          'Custom firewalls designed with your management team',
          'IT support, maintenance and telephony',
          'Commercial A/V and integrated video conferencing',
        ],
      },
      {
        heading: 'How we work',
        items: [
          'A swift assessment of your immediate needs',
          'A clear plan aligned with your goals',
          'Your approval before work begins',
          'Rapid implementation, with support long after setup',
        ],
      },
    ],
  },
];

export const smartHome = [
  {
    title: 'Smart home & automation',
    text: 'With smart locks, remote garage door openers and video doorbells, you can take charge of your home or business and stay connected from anywhere.',
  },
  {
    title: 'Home theater & audio',
    text: 'We install custom whole-home audio, wireless multi-room listening, 7.1.4 Dolby Atmos sound, projectors, screens and surround sound for cinema-quality movie nights.',
  },
  {
    title: 'Commercial audio/visual',
    text: 'We tailor audio and video systems to your space, from offices to sports bars, including integrated video conferencing and streamlined controls.',
  },
];

export const reasons = [
  {
    title: 'Monitored protection',
    text: 'A professionally monitored system protects you from burglary, fire, medical emergencies, flooding and carbon monoxide.',
  },
  {
    title: 'Someone standing watch',
    text: 'Every time you arm your system, it is like someone is watching over your home or business, every second of the day.',
  },
  {
    title: 'Peace of mind, 24/7',
    text: 'Whether you are out for the day or asleep for the night, we are guarding your home, family, business and possessions around the clock.',
  },
];

export const process = [
  {
    title: 'Full walkthrough',
    text: 'We start by walking through your home or business, then design a package that performs the way you expect, today and far into the future.',
  },
  {
    title: 'No cookie-cutter systems',
    text: 'Security technology keeps getting better. We design around your needs, not a stock package.',
  },
  {
    title: 'People who care',
    text: 'We employ great people who genuinely care about doing an outstanding job for everyone who trusts us.',
  },
];

export const values = [
  { title: 'Excellence', text: 'High-quality solutions and service that exceed expectations.' },
  { title: 'Integrity', text: 'Honesty, transparency and ethical behavior in every interaction.' },
  { title: 'Innovation', text: 'Staying at the forefront of technology to bring you the best.' },
  { title: 'Customer focus', text: 'Personalized solutions and exceptional service.' },
  { title: 'Collaboration', text: 'Teamwork with our employees, partners and clients.' },
];

export const partners = [
  { file: 'alarm-com', name: 'Alarm.com' },
  { file: 'assa-abloy', name: 'ASSA ABLOY' },
  { file: 'cisco', name: 'Cisco' },
  { file: 'hanwha', name: 'Hanwha Vision' },
  { file: 'lts', name: 'LTS' },
  { file: 'altronix', name: 'Altronix' },
  { file: 'system-sensor', name: 'System Sensor' },
  { file: 'pdk', name: 'pdk' },
  { file: 'sonos', name: 'Sonos' },
  { file: 'lg', name: 'LG' },
];
