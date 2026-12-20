/**
 * Single source of truth for all site content.
 * Edit this file to update the site. No component changes needed.
 */

// Public S3 object URL. The AWS console link (ap-south-1.console.aws.amazon.com/...)
// only works while you are signed in to your own AWS account, so it cannot be used here.
export const RESUME_S3_URL = 'https://docssp27.s3.ap-south-1.amazonaws.com/resume.pdf';

export const site = {
  name: 'Shreeyash Patil',
  role: 'Cloud and SRE',
  tagline: 'Final-year Computer Engineering student. Cloud infrastructure and SRE, with AWS as the primary strength.',
  description:
    'Portfolio of Shreeyash Patil, final-year B.Tech Computer Engineering student at PCCOE Pune. Cloud infrastructure, SRE and DevOps.',
  resumeUrl: RESUME_S3_URL,
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Writing and Leadership', href: '#writing' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  heading: 'About',
  paragraphs: [
    'I am a final-year B.Tech Computer Engineering student at Pimpri Chinchwad College of Engineering (PCCOE), Pune, with a Minor in IoT. I graduate in 2027.',
    'My background is cloud infrastructure and SRE, with AWS as my primary strength. I deploy and operate AWS infrastructure with Terraform, CI/CD pipelines and monitoring.',
    'I am looking for cloud, SRE and DevOps internships.',
  ],
  facts: [
    { label: 'Studying', value: 'B.Tech Computer Engineering, PCCOE Pune' },
    { label: 'Minor', value: 'IoT' },
    { label: 'Graduating', value: '2027' },
    { label: 'Focus', value: 'Cloud, SRE, DevOps' },
  ],
};

export const experience = [
  {
    role: 'DevOps / Cloud Engineering Intern',
    org: 'JetaTech Infoservices',
    location: 'Pune, hybrid',
    period: '12/2026 to present',
    points: [
      'Works mainly on AWS ECS, and on how EC2 and service logs are maintained across services.',
      'Assigned to study high availability architecture for cloud deployments in depth for upcoming projects.',
    ],
  },
  {
    role: 'Research Intern',
    org: 'Universiti Teknologi PETRONAS (UTP)',
    location: 'Seri Iskandar, Malaysia',
    period: '07/2026 to 09/2026',
    points: [
      'Built a Terraform and Python harness that forces AWS Lambda cold starts, with every record traced to its CloudWatch REPORT log line.',
      'Validated the forcing method with a burst experiment where forced and real cold starts matched within 0.6%, then used bootstrap confidence intervals and Holm-corrected tests.',
      'Capacity and cost analysis. See the Lambda cold start study in Projects.',
    ],
  },
  {
    // Added from your resume. Remove this block if you do not want it on the site.
    role: 'AWS Cloud Intern',
    org: 'F13 Technologies',
    location: 'Remote',
    period: '11/2025 to 01/2026',
    points: [
      'Deployed serverless workflows for an AI-based attendance system, centralized logging and event ticketing using Lambda, EC2, S3, DynamoDB, OpenSearch and Cognito.',
      'Managed and monitored cloud infrastructure (EC2, VPC, ELB, IAM, CloudWatch) and centralized logging pipelines, and supported access control, scalability configuration and incident troubleshooting.',
      'Assisted in root cause analysis, documented standard operating procedures, and contributed to architecture reviews and cost estimation with senior engineers.',
    ],
  },
];

/**
 * status: 'Live' | 'Completed' | 'In progress'
 * repo / link: omit or set to null when there is none.
 * extraLinks: optional array of { label, href } for additional repos or pages.
 * bullets: optional, rendered as a list under the summary.
 */
export const featuredProjects = [
  {
    title: 'MandapMaps',
    summary: 'Production AWS app, 10k visitors in 10 days.',
    status: 'Completed',
    link: 'https://mandapmaps.in',
    linkLabel: 'mandapmaps.in',
    repo: 'https://github.com/ShreeyashPatil2708/mandap_maps',
    tech: ['AWS', 'Terraform', 'GitHub Actions', 'Cloudflare', 'CloudWatch'],
    body: [
      'My role: cloud architecture, AWS deployment, Terraform, Cloudflare, CI/CD, hardening and ops. The chatbot core was built by teammates. I integrated and deployed it.',
      'The site is seasonal. It is offline until the next festive season.',
    ],
    bullets: [
      'Deployed a 3-service app (React, Node API, AI chatbot) on AWS with Terraform across 10 modules, on a 3-tier VPC over 2 availability zones.',
      'Separate on-demand Graviton and Spot auto scaling groups for API and ML workloads.',
      'Cut monthly cost about 65%, roughly $90 down to $30, through architecture decisions.',
      'CI/CD on GitHub Actions with OIDC auth to AWS and no stored credentials, EC2 deploys via SSM Run Command with automatic rollback when the post-deploy health check fails.',
      'Cloudflare in front for DDoS protection and edge caching.',
      'Four CloudWatch alarms (ALB errors, unhealthy hosts, RDS CPU, RDS storage) with SNS alerting, a CloudWatch dashboard, and an AWS Budgets threshold to catch cost overruns early.',
    ],
  },
  {
    title: 'The Cost of a Cold Start',
    summary: 'AWS Lambda study measuring INIT latency and cost at scale.',
    status: 'Completed',
    link: null,
    repo: 'https://github.com/ShreeyashPatil2708/Lambda-Cold-Start-Analysis',
    tech: ['AWS Lambda', 'Terraform', 'Python', 'SnapStart', 'CloudWatch'],
    body: [
      'Measured Lambda INIT latency and cost with Terraform plus a Python harness that forces cold starts.',
      '65,651 invocations across 292 configurations: 9 runtimes, x86_64 and arm64, 3 memory sizes, 2 regions.',
    ],
    bullets: [
      'Runtime explains about 97% of INIT variance, with medians from 17 ms on Rust to 422 ms on Java 21.',
      'Memory leaves INIT latency unchanged but raises INIT cost about 8x from 128 to 1024 MB.',
      'Restoring an already-used SnapStart snapshot is 51% to 54% faster than a freshly published one.',
      'Every record traced to its CloudWatch REPORT log line. Bootstrap confidence intervals and Holm-corrected tests.',
    ],
  },
  {
    title: 'Kestrel',
    summary: 'SLO-driven adaptive load balancer in Go, about 7k lines.',
    status: 'Completed',
    link: null,
    repo: 'https://github.com/ShreeyashPatil2708/kestrel',
    extraLinks: [
      { label: 'v2 repo', href: 'https://github.com/ShreeyashPatil2708/kestrel_ds' },
    ],
    tech: ['Go', 'gRPC', 'SWIM gossip', 'Prometheus', 'Grafana'],
    body: [
      'Shifts traffic away from degrading backends using multi-window error-budget burn rates over 30 second and 5 minute windows, in the style of the Google SRE error budget model.',
    ],
    bullets: [
      'Canary deployment with SLO-gated auto-rollback, and zero-failure failover.',
      'SWIM gossip failure detection over gRPC, with an audit log and an admin dashboard.',
      'Metrics in Prometheus and Grafana, plus a kestrelctl command line tool.',
      'v2 adds Lamport and vector clocks, Bully election and a distributed mutex.',
    ],
  },
  {
    title: 'SLO and Error Budget Tracker',
    summary: 'Serverless AWS system that tracks error budget burn and alerts before an SLO is exhausted.',
    status: 'Completed',
    link: null,
    repo: 'https://github.com/ShreeyashPatil2708/slo-tracker',
    tech: ['Python', 'Terraform', 'AWS Lambda', 'DynamoDB', 'CloudWatch', 'Grafana'],
    body: [
      'Config-driven SLO monitoring on AWS. Continuously measures service availability, tracks error budget consumption, and fires burn-rate alerts.',
    ],
    bullets: [
      'An SLI calculator Lambda reads API Gateway metrics from CloudWatch every 5 minutes on an EventBridge schedule, and writes availability and latency SLIs to DynamoDB.',
      'A budget tracker Lambda computes burn rate and fans out alerts over SNS, with fast-burn at 14.4x and slow-burn at 3x thresholds.',
      'Target API built with FastAPI on Lambda and API Gateway through Mangum, with a chaos script to drive traffic spikes.',
      'All infrastructure in Terraform. Grafana dashboard over the CloudWatch data source for burn rate and budget remaining.',
    ],
  },
  {
    title: 'Deep Packet Inspection Engine',
    summary: 'About 6.8k lines of C++17 with libpcap for traffic classification.',
    status: 'Completed',
    link: null,
    repo: 'https://github.com/ShreeyashPatil2708/Deep-Packet-Analyser',
    tech: ['C++17', 'libpcap', 'POSIX threads', 'TCP/IP'],
    body: [
      'Offline pcap and live capture on Linux. Parses Ethernet, IPv4, TCP and UDP, with per-flow connection tracking.',
    ],
    bullets: [
      'Classifies traffic by TLS SNI and HTTP Host across about 20 app signatures, reading the TLS ClientHello without decrypting payloads.',
      'Blocking rules by IP, app and domain, with structured JSON reports.',
      'Multi-threaded producer and consumer pipeline with consistent hashing.',
      'Limitation: QUIC and HTTP/3 are not classified.',
    ],
  },
  {
    title: 'AWS Foundation Projects',
    summary: 'Hands-on AWS builds across monitoring, networking, CI/CD and event-driven architecture.',
    status: 'Completed',
    link: null,
    repo: null,
    extraLinks: [
      {
        label: 'Two-tier Flask app',
        href: 'https://github.com/ShreeyashPatil2708/DevOps-Project-Two-Tier-Flask-App',
      },
      {
        label: 'E-commerce pipeline',
        href: 'https://github.com/ShreeyashPatil2708/ecommerce-order-analytics',
      },
    ],
    tech: ['AWS', 'Terraform', 'Jenkins', 'Prometheus', 'Grafana'],
    bullets: [
      'Prometheus and Grafana monitoring stack on EC2.',
      'Serverless Transit Network Orchestrator (STNO) deployment.',
      'Two-tier Flask app with Jenkins CI/CD.',
      'Event-driven e-commerce pipeline with Terraform.',
    ],
  },
];

export const otherProjects = [
  {
    title: 'BazaarBuddy',
    summary: 'Crop price prediction platform for farmers in Maharashtra.',
    status: 'Completed',
    repo: null,
    tech: ['React', 'Python', 'MySQL', 'Random Forest'],
    body: [
      'Second-year community engagement project. Historical APMC market price data, Random Forest model, React frontend, Python backend, MySQL, Marathi language support.',
      'My part: data pipeline, frontend and cloud deployment.',
    ],
  },
  {
    title: 'Edge AI Conveyor Surveillance',
    summary: 'Edge AI based multi-modal IoT platform for real-time conveyor surveillance.',
    status: 'Completed',
    repo: null,
    tech: ['Edge AI', 'IoT'],
    body: ['Group project for my IoT minor. Team project.'],
  },
  {
    title: 'Resume Tailoring Pipeline',
    summary: 'n8n workflow that produces tailored resumes.',
    status: 'Completed',
    repo: null,
    tech: ['n8n', 'Claude API', 'EC2', 'Express.js'],
    body: ['Uses the Claude API on EC2 with Express.js and docx generation.'],
  },
  {
    title: 'Oreo',
    summary: 'macOS pixel cat companion desktop app.',
    status: 'Completed',
    repo: 'https://github.com/ShreeyashPatil2708/oreo',
    tech: ['Tauri 2', 'React', 'Rust'],
    body: ['Personality system, mouse and keyboard reactions, and a Pomodoro timer.'],
  },
  {
    title: 'Kahani',
    summary: 'Spotify Wrapped style website that visualizes a chat history.',
    status: 'Completed',
    repo: null,
    tech: ['Web', 'Data viz'],
    body: ['Timeline, heatmaps and an emoji section. Personal project.'],
  },
  {
    title: 'changelog-writer',
    summary: 'A Claude skill that turns git history into release notes.',
    status: 'In progress',
    repo: null,
    tech: ['Claude skill', 'Git'],
    body: [],
  },
  {
    title: 'Society App',
    summary: 'Request and complaint app for my residential society.',
    status: 'In progress',
    repo: 'https://github.com/ShreeyashPatil2708/venkatesh-viom',
    tech: ['TypeScript'],
    body: ['Residents raise complaints and requests. Admin panel for the committee.'],
  },
];

export const openSource = {
  intro: 'Contributor to upstream cloud and observability tooling.',
  items: [
    {
      project: 'aws-cli',
      detail: 'Contributor, worked on issues. Open PR.',
      href: 'https://github.com/aws/aws-cli',
    },
    {
      project: 'OpenTelemetry Go',
      detail: 'Contributor, worked on issues.',
      href: 'https://github.com/open-telemetry/opentelemetry-go',
    },
    {
      project: 'cloud-init (Canonical)',
      detail: 'Open PR.',
      href: 'https://github.com/canonical/cloud-init',
    },
  ],
};

export const writing = {
  paper: {
    title:
      'The Emergence of the Self-Governing Cloud: A Synthesis of Generative AI, Autonomous Agents, and Zero-Trust Architectures',
    venue: 'CLOSER 2026, published by SCITEPRESS',
    role: 'First author',
    coAuthors: ['Kapil Tajane', 'Rahul Pitale'],
    link: 'https://www.scitepress.org/Papers/2026/145653/145653.pdf',
  },
  leadership: [
    {
      title: 'Lead, GDG on Campus PCCOE',
      period: '07/2026 to present',
      detail: 'Earlier Cloud Head and Treasurer, 07/2025 to 07/2026. Organised 5+ workshops.',
    },
    {
      title: 'Alphabyte 3.0',
      period: null,
      detail:
        'Organised a 24-hour national hackathon with a team of 50 students and 1K+ participants.',
    },
    {
      title: "Core Team Lead, Spectrum '24",
      period: '01/2024 to 03/2024',
      detail: 'Coordinated a state-level event with 1,500+ participants across 10 parallel tracks.',
    },
    {
      title: 'Student Intern, Team Automatons (PCCOE robotics club)',
      period: null,
      detail:
        'Part of the team that got AIR 2 (1st Runner-Up) at DD Robocon 2024. I set up CVAT and organised the image labeling for the autonomous bot.',
    },
  ],
};

export const certifications = [
  {
    name: 'The Ultimate DevOps Bootcamp',
    issuer: 'Udemy',
    status: 'Completed',
    meta: ['Completed 10/2026'],
    link: null,
  },
  {
    name: 'AWS Solutions Architect Associate (SAA-C03)',
    issuer: 'AWS',
    status: 'In progress',
    meta: ['Expected 12/2026'],
    link: null,
  },
  {
    name: 'AWS Partner Badges',
    issuer: 'AWS',
    status: 'Completed',
    meta: ['Containers on AWS', 'Migrating Workloads to AWS', 'Cloud Economics', '12/2025'],
    link: null,
  },
];

export const contact = {
  heading: 'Contact',
  blurb: 'Open to cloud, SRE and DevOps internships.',
  links: [
    {
      label: 'Email',
      value: 'patilshreeyash2708@gmail.com',
      href: 'mailto:patilshreeyash2708@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'shreeyash-patil27',
      href: 'https://www.linkedin.com/in/shreeyash-patil27/',
    },
    {
      label: 'GitHub',
      value: 'ShreeyashPatil2708',
      href: 'https://github.com/ShreeyashPatil2708',
    },
  ],
};
