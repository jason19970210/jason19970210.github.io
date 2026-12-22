export const site = {
  url: 'https://jason19970210.github.io',
  title: 'Jason Hsu | Embedded Linux & Firmware Engineer',
  shortName: 'Jason Hsu',
  description:
    'Jason (Yi-Cheih) Hsu is an embedded Linux and firmware engineer in Taipei who takes networking and IoT device software end to end, from requirements and design to release and operation, across firmware, OTA updates, and cloud services.',
  name: 'Yi-Cheih (Jason) Hsu',
  positioning: 'Embedded Linux and firmware engineer for networking and IoT devices. I own features end to end, from requirements and design to release and operation, and from bootloader to cloud.',
  intro:
    'At Airgain, I own OTA upgrades end to end for a field fleet of dozens of OpenWrt-based cellular repeater controllers, from the design documents to the distribution service I built and operate. At Morelink, I led a team of five that built a repeater management platform from zero for six ISPs, and kept every customer on one shared code base. At Senao, I built a two-stage U-Boot for Marvell switches and automated switch testing. I also co-founded Skynet, where I lead a 10-person incident response and digital forensics team.',
  writingIntro:
    'Notes from the bench on networking, embedded Linux, and the bugs I had to understand before I could fix them.',
  email: 'jason19970210@gmail.com',
  medium: { label: 'medium.com/@jason19970210', href: 'https://medium.com/@jason19970210' },
  linkedin: { label: 'linkedin.com/in/jason19970210', href: 'https://www.linkedin.com/in/jason19970210' },
  github: { label: 'github.com/jason19970210', href: 'https://github.com/jason19970210' },
  cv: '/Yi-Cheih_Hsu_CV.pdf',
  location: 'Taipei, Taiwan',
};

export const stack = [
  { href: '/experience/#senao', layer: 'Bootloader', detail: 'U-Boot, device tree' },
  { href: '/experience/#airgain', layer: 'OS', detail: 'Embedded Linux, OpenWrt' },
  { href: '/experience/#airgain', layer: 'Device services', detail: 'SNMP agent, web GUI, Modbus TCP' },
  { href: '/experience/#morelink', layer: 'Transport', detail: 'WireGuard, MQTT, AMQP' },
  { href: '/experience/#airgain', layer: 'Cloud', detail: 'FastAPI, AWS IoT Core, GCP' },
];

export type Job = {
  id: string;
  title: string;
  company: string;
  place: string;
  period: string;
  bullets: string[];
};

export const jobs: Job[] = [
  {
    title: 'Software Engineer',
    id: 'airgain',
    company: 'Airgain, Inc.',
    place: 'Taipei, Taiwan',
    period: 'Apr 2025 - Present',
    bullets: [
      'Own OTA upgrades end to end for a field fleet of dozens of OpenWrt-based cellular repeater controllers: requirements and design documents, implementation from device tree and U-Boot through sysupgrade, SNMP agent, web GUI, and distribution service, then release and operation.',
      'Root-caused OTA releases that reported success without flashing to a console=null bootarg, and redefined success: SHA-256 checks plus a run record that completes only after the device reboots on the new image. Fixed a path-MTU black hole that stalled cellular downloads.',
      'Built and operate the OTA distribution service in FastAPI over WireGuard with systemd crash-loop protection, on infrastructure defined in CloudFormation. Prototyped AWS IoT Core delivery with per-device X.509 certificates, IoT Jobs over HTTPS, and S3 presigned URLs.',
      'Wrote a Modbus TCP agent in C that exposes a solar charge controller and battery to SNMP and the web GUI, packaged for OpenWrt and tested in CI against a Modbus simulator.',
      'Wrote the runbooks and architecture guides for firmware build, release, device lifecycle, and OTA design. Work test-first, with Claude Code writing and Codex reviewing each change.',
    ],
  },
  {
    title: 'Solution Architect (Consultant, part time)',
    id: 'morelink',
    company: 'Morelink Technology Corporation',
    place: 'Taipei, Taiwan',
    period: 'Jul 2023 - Mar 2026',
    bullets: [
      'Took a 4G/5G repeater management platform from zero to production for six ISPs as architect and lead of a five-person team: per-customer requirements, architecture, database and interface design, about 75% of the code across the device agent and the cloud, CI/CD, and production operation.',
      "Kept six customer variants on one shared base: each ISP's styling, configuration, and feature switches are built on top of it, with separate GitLab CI flows for developers, testers, on-premises customers, and non-cloud users, so a fix lands once and reaches every customer.",
      'Built one Go codebase for a MIPS OpenWrt agent and a Dockerized GCP service, linked by AMQP pub/sub on RabbitMQ, with MongoDB-backed REST APIs and Socket.IO feeding Vue.js dashboards. Agents report their version on connect, the cloud stays compatible with old and new agents, and upgrades roll out over OTA in batches.',
      "Implemented the repeater's inter-processor UART protocol and non-blocking network I/O, and built reverse SSH tunnels through carrier NAT for remote access required by EU regulations. GitLab CI runs unit tests and cross-compiles MIPS, amd64, and aarch64 builds.",
    ],
  },
  {
    title: 'Software Firmware Engineer',
    id: 'senao',
    company: 'Senao Networks, Inc.',
    place: 'Taipei, Taiwan',
    period: 'Aug 2022 - May 2024',
    bullets: [
      'Designed and delivered a two-stage U-Boot for Marvell AC5X-class switches through to factory tests: I2C EEPROM identity, DRAM POST, checksum, magic, and board-name validation, and USB/TFTP recovery.',
      'Integrated a Realtek RTL9313 L3 PoE+ model and the Marvell CPSS SDK into an L2/L3 switch stack, and designed the validation method for new chipsets on upgraded kernel drivers. Fixed an ACL DSCP bit-shift bug in the HAL, plus IGMP/MLD snooping and loopback-recovery defects.',
      'Implemented and tested IEEE 802.1 protocols in the switch stack: STP/RSTP, LACP (802.1AX), and LLDP (802.1AB). Also worked with 802.1Q VLANs (port-based, tagged, PVID handling), Private VLAN, Q-in-Q (802.1ad), and 802.1p (PCP) QoS classification alongside DSCP and ACLs, with SP, WRR, and WFQ/DRR queue scheduling.',
      'Automated switch verification in Python with Pytest, Requests, and Scapy, cutting 48-port test time by 83%, from 144 minutes by hand to 24.',
      "Implemented OSPFv2/v3, RIP/RIPng, and BGP, with interop testing against other vendors' switches.",
      'Expanded routed interfaces from 4 to 16 and static routes to 256, and added IPv6 multi-addressing and IPv4 DoS controls. Taught Python to 30 engineers and mentored two new hires.',
    ],
  },
  {
    title: 'Co-Founder & CTO',
    id: 'skynet',
    company: 'Skynet Cybersecurity Consulting Co., Ltd.',
    place: 'Taipei, Taiwan',
    period: 'Jul 2020 - Present',
    bullets: [
      'Co-founded the company in 2020 and became CTO in May 2024. Full time from Jun 2024 to Mar 2025, part time otherwise.',
      'Own technical delivery and client negotiation, and lead a 10-person team on incident response and digital forensics (ransomware, APT, breach, and insider cases) for financial, academic, national-transportation, and leading technology clients, following ISO/IEC 27037 and 17025.',
      'Present forensic reports directly to listed companies and senior government officials.',
      'Security-tested medical devices over BLE from the system side, covering advertising packets, transmitted data, GATT services, and authentication, with Wireshark, nRF Sniffer, bluetoothctl, and Kali Linux.',
      'Guest lecturer at ITRI in 2021, teaching Internet of Vehicles security (CAN/OBD-II, LIN, FlexRay), penetration testing, and reconnaissance.',
    ],
  },
  {
    title: 'Cybersecurity Investigator & Software Developer',
    id: 'max-minder',
    company: 'Max-Minder Technology Service Provider Co., Ltd.',
    place: 'Taoyuan, Taiwan',
    period: 'Jul 2020 - Jul 2022',
    bullets: [
      'Led incident response and digital forensics cases.',
      'Built a Flutter health-tracking app, designed in Figma, for a hospital project. As a BLE GATT client it scans for and connects to blood-pressure, heart-rate, and ECG devices, reads and writes GATT services and characteristics, subscribes to notifications, and handles pairing and bonding.',
      'Tested the app-to-device link end to end: disconnect and reconnect, pairing failures, and whether readings synced correctly to the back end.',
    ],
  },
  {
    title: 'Firmware Engineer Intern',
    id: 'fitivision',
    company: 'Fitivision Technology Inc.',
    place: 'Taipei, Taiwan',
    period: 'Nov 2020 - Oct 2021',
    bullets: [
      'Built an IEEE 802.15.4 sensor network in C on the TI CC1312R1 MCU with TI 15.4-Stack in frequency-hopping mode (Wi-SUN FAN-based channel hopping) and TI-RTOS: about 10 Sub-1 GHz nodes in a star under one coordinator, with a polling design in which sleeping nodes wake and ask the coordinator for pending data.',
      "Drove an RTC and a temperature sensor over I2C and SPI, studied the MCU's low-power and sleep modes, and measured real power consumption with an oscilloscope.",
      'Built a Node.js web control interface on Raspberry Pi for data collection and node management.',
    ],
  },
];

export const earlier = 'Research assistant at Chang Gung University (Jul 2015 - Aug 2020).';

export type Project = {
  slug: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  link?: { label: string; href: string; note?: string };
  linkNote?: string;
};

export const projects: Project[] = [
  {
    slug: 'esp32-wifi-mac',
    title: 'ESP32 Open-Source Wi-Fi MAC',
    summary:
      'A Wi-Fi MAC layer for the ESP32 written in C on reverse-engineered hardware registers, extending the open-source esp32-open-mac project.',
    highlights: [
      'Rewrote the upstream Rust 802.11 MAC (STA/AP, beacon, auth, assoc) in C, then added multi-client AP, intra-BSS forwarding, and runtime SSID and channel changes.',
      'Replaced boolean TX-slot tracking with a mutex-guarded slot state machine, collision retry with random backoff, and a watchdog that reclaims stuck DMA slots. Fixed wrong TX-error register addresses along the way.',
      'Built a PTP-style UDP multicast time-sync service and PTP-scheduled channel hopping with PHY-only fast switching. Result: microsecond-level channel-hopping synchronization across 10 nodes (one master, nine peripherals), driving synchronized LEDs.',
    ],
    tags: ['C', 'FreeRTOS', 'ESP-IDF', 'ESP32', 'IEEE 802.11', 'PTP'],
    link: {
      label: 'github.com/esp32-open-mac/esp32-open-mac',
      href: 'https://github.com/esp32-open-mac/esp32-open-mac',
      note: 'the upstream project this extends; my changes are not public yet',
    },
  },
  {
    slug: 'dfa',
    title: 'dfa: Digital Forensics Anything',
    summary: 'An MCP server that lets a coding agent run memory forensics without modifying the evidence. Early release (v0.1.0), memory images only.',
    highlights: [
      'Designed the agent-to-tool boundary: an allow-list of 26 Volatility 3 plugins (9 Windows, 17 Linux) with a timeout, an output cap, and no shell. Analysis tools never modify the image.',
      'Each successful analysis is appended to a hash-chained custody log that can be verified, and the log and findings render as a self-contained HTML report. Text recovered from the image is marked as untrusted, so the agent is told not to follow instructions hidden in it.',
      'Planned next: evaluation scenarios with scripted ground truth, and disk, timeline, and YARA/EVTX providers.',
    ],
    tags: ['TypeScript', 'MCP', 'Volatility 3', 'DFIR'],
    link: { label: 'github.com/jason19970210/dfa', href: 'https://github.com/jason19970210/dfa' },
  },
  {
    slug: 'vfcs',
    title: 'VFCS: Vehicle Forensics Cloud System',
    summary:
      'My M.S. thesis. A system that collects driving data from a car, protects it with post-quantum cryptography, and keeps a verifiable chain of custody.',
    highlights: [
      'Raspberry Pi 4 collector reading OBD-II through an ELM327 bridge, 14 PIDs per query loop of about 1.5 s.',
      'NTRU encryption and FALCON signatures on driving data, about 0.525 s for 20 PIDs on the Pi. RabbitMQ to an evidence server with MongoDB, and Hyperledger Fabric chaincode for chain of custody.',
      'Isolation Forest anomaly detection on RPM data at 90.4% accuracy.',
    ],
    tags: ['Python', 'Raspberry Pi', 'OBD-II', 'CAN', 'NTRU', 'FALCON', 'RabbitMQ', 'Hyperledger Fabric'],
    link: {
      label: 'github.com/jason19970210/vehicleforensics',
      href: 'https://github.com/jason19970210/vehicleforensics',
      note: 'Proof-of-concept data logger from the thesis work',
    },
  },
  {
    slug: 'agent-office',
    title: 'AI agent office',
    summary:
      'A multi-agent engineering workflow built with Claude Code. I designed the architecture, split it into departments, and defined responsibilities, hand-offs, deliverables, and acceptance criteria.',
    highlights: ['27 Claude Code subagent roles, a ticket template and ledger, approval tiers, retrospectives, and a usage budget check.'],
    tags: ['Claude Code', 'multi-agent', 'process design'],
    linkNote: 'Private',
  },
  {
    slug: 'ilivenet',
    title: 'ilivenet (startup, 2019)',
    summary: 'A search platform for live streams across YouTube, Twitch and Facebook. It reached 10,000 monthly active users within its first month.',
    highlights: [
      'Led an 8-person team and designed the full architecture: crawlers, a Flask API in front of Elasticsearch, MongoDB, and a Node.js frontend on GCP.',
      'Led a 3-person team building the distributed crawler system in Go on a Raspberry Pi fleet: a task server monitored resource usage across the fleet and dispatched crawl tasks to each Pi according to its load.',
      'Elasticsearch cluster of five nodes plus a master node, with field-boosted relevance (tag and host above title), language detection, and phrase matching with slop for Chinese queries.',
      "Background jobs removed offline streams by comparing each stream's thumbnail with the platform's offline image.",
    ],
    tags: ['Go', 'Python', 'Raspberry Pi', 'Flask', 'Elasticsearch', 'MongoDB', 'GCP'],
    linkNote: 'Not public',
  },
  {
    slug: 'temi-ros',
    title: 'Temi ROS-Based Robot System',
    summary:
      'A robot service system built from scratch on the Android-based Temi robot, with a 4-person team I led as architect and developer.',
    highlights: ['Node.js backend server and Python scripts, connected to the robot through MQTT.', 'Redis and MongoDB for data storage.'],
    tags: ['Node.js', 'Python', 'Java', 'MQTT', 'Redis', 'MongoDB', 'Android'],
    link: { label: 'github.com/jason19970210/Temi-ROS', href: 'https://github.com/jason19970210/Temi-ROS' },
  },
  {
    slug: 'taiwan-handicapped-parking',
    title: 'Taiwan Handicapped Parking',
    summary: 'Collects handicapped parking locations from Taipei and New Taipei open data and syncs them to a Google Maps saved list.',
    highlights: [
      'Reads shapefile and paged CSV sources, detects WGS84 or TWD97 coordinates, and converts with pyproj. Polygon zones are reduced to their centroids.',
      'Syncs locations to Google Maps with Playwright, scheduled weekly in GitHub Actions.',
    ],
    tags: ['Python', 'pyproj', 'Playwright', 'GitHub Actions', 'open data'],
    link: {
      label: 'github.com/jason19970210/taiwan-handicapped-parking',
      href: 'https://github.com/jason19970210/taiwan-handicapped-parking',
    },
  },
  {
    slug: 'netscanner',
    title: 'NetScanner',
    summary: "A small Python tool that scans the local network and reports each host's operating system and MAC address.",
    highlights: ['Built on nmap through python-nmap, with netifaces for interface discovery.', 'Runs on Linux and macOS with no arguments needed.'],
    tags: ['Python', 'nmap', 'networking'],
    link: { label: 'github.com/jason19970210/NetScanner', href: 'https://github.com/jason19970210/NetScanner' },
  },
  {
    slug: 'musicai',
    title: 'MusicAI (2019)',
    summary: 'Personalized music recommendation using deep reinforcement learning on user behavior.',
    highlights: [
      'Implemented key iOS features and ported the recommendation model to the server.',
      "Judges' Award, 2019 Mobile Application Innovation Contest.",
    ],
    tags: ['iOS', 'Swift', 'Deep reinforcement learning'],
    linkNote: 'Not public',
  },
];

export const education = [
  {
    degree: 'M.S. in Computer Science and Information Engineering',
    school: 'National Central University',
    place: 'Taoyuan, Taiwan',
    period: 'Jun 2020 - Jul 2022',
    note: 'Advanced Defense Lab. Thesis on post-quantum cryptography for vehicle forensics.',
  },
  {
    degree: 'B.B.A. in Information Management',
    school: 'Chang Gung University',
    place: 'Taoyuan, Taiwan',
    period: 'Sep 2015 - Jun 2020',
    note: 'Transferred from Industrial Design in Feb 2018.',
  },
];

export const awards = [
  { title: "Excellence Award, NCU Dept. of Communication Engineering project competition, for V-GNMS (role: leadership)", year: '2024' },
  { title: "Special Judges' Award, Civil IoT Taiwan Datathon", year: '2021' },
  { title: "Judges' Award, ROS-Based Innovation Application Proposal", year: '2020' },
  { title: 'Silver Medal, gSIC-REAT (Rehabilitation Engineering and Assistive Technology)', year: '2020' },
  { title: "Judges' Award, Mobile Application Innovation Contest, for MusicAI", year: '2019' },
  { title: 'Greatest Design Award, Startup Weekend Education', year: '2019' },
  { title: 'Greatest Design Award, Startup Weekend Education', year: '2018' },
  { title: 'Merit Award, Apple App Mobile Innovation', year: '2018' },
];

export const certification = 'Google Cybersecurity Certificate (2024)';

export const skills = [
  { group: 'Languages', items: 'C, Python, Go, Node.js, TypeScript' },
  { group: 'Embedded & systems', items: 'Embedded Linux, OpenWrt, U-Boot, device tree, OTA, FreeRTOS (ESP-IDF), ESP32, Modbus TCP, SNMP' },
  { group: 'Networking', items: 'Layer 2/3 switching (Marvell CPSS, Realtek), STP/RSTP, LACP (802.1AX), LLDP (802.1AB), OSPFv2/v3, RIP/RIPng, BGP, IPv6, IEEE 802.1Q VLAN, 802.1ad Q-in-Q, 802.1p QoS, IEEE 802.11, IEEE 802.15.4, BLE (GATT client, nRF Sniffer), WireGuard, MQTT, AMQP, WebSocket, UART, Scapy' },
  { group: 'Cloud & backend', items: 'AWS (IoT Core, S3, IAM, EC2), GCP, Docker, FastAPI, RabbitMQ, Kafka, Redis, MongoDB, GitLab CI' },
  { group: 'Security', items: 'Incident response and digital forensics (Magnet AXIOM, EnCase, FTK, Volatility), post-quantum cryptography, BLE and CAN bus security' },
  { group: 'Tools', items: 'Git, Claude Code, Codex' },
  { group: 'Spoken', items: 'Mandarin Chinese (native), English (professional working proficiency)' },
];

export const publication = {
  authors: 'C.-L. Hsu, Y.-C. Hsu, Y.-J. Shih, C.-W. Wu, F.-H. Hsu.',
  title: 'A Vehicle Forensics Framework with Post-Quantum Cryptography and Blockchain.',
  venue: '2024 International Symposium on Intelligent Signal Processing and Communication Systems (ISPACS), pp. 1-5, 2024.',
  doi: 'https://doi.org/10.1109/ISPACS62486.2024.10868749',
};

export const thesis = {
  title: 'VFCS: A Post-Quantum Cryptography-Based Vehicle Forensics Cloud System.',
  detail: 'M.S. thesis, National Central University, Jun 2022.',
};

export const patents = [
  { href: 'https://patents.google.com/patent/TWI814478B/en', id: 'TW I814478', title: 'Event Recording System and Vehicle-Mounted Event Recording Device', year: '2023' },
  { href: 'https://patents.google.com/patent/TWI836508B/en', id: 'TW I836508', title: 'Vehicle Event Handling Method', year: '2024' },
  { href: 'https://patents.google.com/patent/TWI777910B/en', id: 'TW I777910', title: 'A Wheelchair with the Function of a Walker', year: '2022' },
];

export const aboutIntro =
  'My university work focused on backend and IoT systems. I moved into embedded firmware in 2020, and since then I have taken device features from requirements to production.';

export const aboutPoints = [
  { lead: 'End to end:', text: 'requirements, design documents, implementation, release, and operation, for OTA at Airgain and for a six-ISP platform at Morelink.' },
  { lead: 'Bootloader to cloud:', text: 'U-Boot, device trees, OpenWrt, OTA pipelines, and the services that keep devices in the field up to date.' },
  { lead: 'Backend experience:', text: 'For ilivenet, I led an eight-person team and designed the architecture, and led three people building a Go crawler system on a Raspberry Pi fleet with load-based task dispatch. The platform used a Flask API and Elasticsearch and reached 10,000 monthly active users within a month.' },
  { lead: 'Hard bugs on real hardware:', text: 'from OTA releases that reported success without flashing to a path-MTU black hole on cellular links.' },
  { lead: 'Security background:', text: 'M.S. thesis on post-quantum cryptography for vehicle forensics; co-founder and CTO of a digital forensics consultancy.' },
  { lead: 'Teaching:', text: 'taught Python to 30 engineers at Senao and lectured on vehicle network security at ITRI.' },
];

export const decisions = [
  {
    lead: 'What counts as a successful update.',
    text: 'OTA releases at Airgain reported success without flashing. I traced it to a console=null bootarg and changed the definition of success: SHA-256 checks, and a run record that completes only after the device reboots on the new image.',
  },
  {
    lead: 'One code base for six customers.',
    text: 'At Morelink each ISP wanted its own styling, configuration, and features. Instead of a branch per customer, customer changes sit on one shared base and CI builds every variant, so a fix lands once and reaches everyone.',
  },
  {
    lead: 'Old and new devices at the same time.',
    text: 'Field devices cannot all upgrade at once. Agents report their version on connect, the cloud stays compatible with old and new agents, and upgrades roll out over OTA in batches.',
  },
];

export const openSource = [
  { label: 'go-gitea/gitea', href: 'https://github.com/go-gitea/gitea', text: 'SSH key command hints for PowerShell and CMD (2025)' },
  { label: 'abiosoft/colima', href: 'https://github.com/abiosoft/colima', text: 'default Kubernetes version and handling of an empty value in the YAML; profile path info (2025)' },
  { label: 'browser-use, state-spaces/mamba, Python-Cool-Concepts', href: 'https://github.com/jason19970210', text: 'small documentation and encoding fixes' },
];

export const mediumPosts = [
  { date: '2024-01-25', title: 'A Step-by-Step Guide How to Deal With Expired GPG Keys', href: 'https://jason19970210.medium.com/a-step-by-step-guide-how-to-deal-with-expired-gpg-keys-72277e227e75' },
  { date: '2024-01-19', title: 'Minimum L3 IP Packet with Scapy in Python & Wireshark', href: 'https://jason19970210.medium.com/minimum-tcp-packet-with-scapy-in-python-wireshark-5ee93198a522' },
  { date: '2023-09-10', title: 'Golang Works with Shared Object Through cgo (.so Not Found Issue)', href: 'https://jason19970210.medium.com/golang-works-with-shared-object-through-cgo-so-not-found-issue-46a8ce423f8b' },
  { date: '2023-09-09', title: 'Great News from ngrok with Static Domains', href: 'https://jason19970210.medium.com/great-news-from-ngrok-with-static-domains-efd0c158cdde' },
  { date: '2023-05-23', title: 'To Beginners Learning with Minimum Python Environment Setup', href: 'https://jason19970210.medium.com/to-beginners-learning-with-minimum-python-environment-setup-d37a6cdc6d3d' },
  { date: '2023-05-17', title: 'Proper Setup for Netplan YAML File Permission', href: 'https://jason19970210.medium.com/proper-way-to-setup-netplan-yaml-file-permission-867da8eb026a' },
  { date: '2023-03-16', title: 'Back to Root View: Pure SwiftUI for iOS 16 with NavigationStack & NavigationDestination', href: 'https://jason19970210.medium.com/back-to-root-view-pure-swiftui-for-ios-16-with-navigationstack-navigationdestination-a054a3550851' },
];

export const community = [
  'AWS Community Day Taiwan, 2022-2026',
  'PyCon APAC, 2019-2025',
  'Women Who Code: Python mentor, 2018-2024',
  'Women In Tech',
  'GDSC National Central University, 2021',
  'NCtfU CTF',
  'Open Up Summit, 2018',
  'FLYTECH rural maker camp, Zhiben, Taitung: video editing, 3D modeling and printing',
];

export const talks = [
  'ITRI: IoV security course (2021), red/blue team course (2021), AMR course (2022)',
  'ITE Tech: BT/BLE protocol and security issues (Jul 2022)',
  'Digital forensics basics for a military training unit (2021)',
  'iOS development course, Chang Gung University (2019)',
  'Taught Python to 30 engineers at Senao',
];
