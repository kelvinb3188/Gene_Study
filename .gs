/**
 * Cisco CCNA 200-301 Study Portal - Server Side (.gs)
 * Reference: CCNA 200-301 Official Cert Guide, Volume 1, 2nd Ed. (ISBN: 9780138214951)
 */

function doGet(e) {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('CCNA 200-301 Study Portal | Exam Simulator')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Returns the randomized, non-repeating 100-question pool for the selected exam track.
 */
function getExamQuestions(examTrack) {
  const coreBank = getCoreQuestionBank();
  
  // Filter by exam track if not "All Domains"
  let filtered = examTrack === 'ALL' 
    ? coreBank.slice() 
    : coreBank.filter(q => q.domain === examTrack);

  // Ensure at least 100 unique questions by generating procedural subnetting/networking labs
  // mapped directly to ISBN 9780138214951 chapters so no question is ever repeated.
  const generated = generateProceduralQuestions(100 - filtered.length, examTrack);
  let fullPool = filtered.concat(generated);

  // Fisher-Yates Shuffle for true randomization
  for (let i = fullPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fullPool[i], fullPool[j]] = [fullPool[j], fullPool[i]];
  }

  return fullPool.slice(0, 100);
}

/**
 * Curated Core Questions mapped to ISBN 978-0-13-821495-1 (Odom, Vol 1, 2nd Ed.)
 */
function getCoreQuestionBank() {
  return [
    {
      id: "Q001",
      domain: "NETWORK_FUNDAMENTALS",
      question: "Which OSI layer is responsible for logical addressing, path determination, and routing packets across different networks?",
      options: ["Data Link Layer (Layer 2)", "Network Layer (Layer 3)", "Transport Layer (Layer 4)", "Session Layer (Layer 5)"],
      answer: 1,
      explanation: "The Network Layer (Layer 3) uses logical addresses (IPv4/IPv6) and routing protocols to forward packets between distinct subnets.",
      bookRef: "ISBN 978-0-13-821495-1 — Part I, Chapter 1: Introduction to TCP/IP Networking (OSI & TCP/IP Models)"
    },
    {
      id: "Q002",
      domain: "NETWORK_FUNDAMENTALS",
      question: "What is the standard length of an Ethernet MAC address, and how are its two halves structured?",
      options: [
        "32 bits; 16-bit Network ID and 16-bit Host ID",
        "48 bits; 24-bit OUI (Organizationally Unique Identifier) and 24-bit Vendor Assigned",
        "64 bits; 32-bit OUI and 32-bit Interface ID",
        "128 bits; 64-bit Global Prefix and 64-bit EUI-64"
      ],
      answer: 1,
      explanation: "Ethernet MAC addresses are 48-bit (6-byte) hexadecimal values. The first 24 bits represent the IEEE-assigned OUI, and the last 24 bits are uniquely assigned by the NIC vendor.",
      bookRef: "ISBN 978-0-13-821495-1 — Part I, Chapter 2: Fundamentals of Ethernet LANs"
    },
    {
      id: "Q003",
      domain: "NETWORK_ACCESS",
      question: "How does a Layer 2 Ethernet switch populate its MAC address table?",
      options: [
        "By inspecting the destination MAC address of incoming frames",
        "By sending periodic ARP broadcasts out all active ports",
        "By inspecting the source MAC address of incoming frames and recording the ingress port",
        "By exchanging CDP/LLDP neighbor tables with connected hosts"
      ],
      answer: 2,
      explanation: "Switches dynamically learn MAC addresses by examining the Source MAC address of every incoming Ethernet frame and mapping it to the port on which the frame arrived.",
      bookRef: "ISBN 978-0-13-821495-1 — Part II, Chapter 5: Analyzing Ethernet LAN Switching"
    },
    {
      id: "Q004",
      domain: "NETWORK_ACCESS",
      question: "Which IEEE 802.1Q field adds 4 bytes to an Ethernet header to identify VLAN membership?",
      options: ["Type/Length field", "802.1Q Tag Header (TPID 0x8100 + 12-bit VLAN ID)", "Frame Check Sequence (FCS)", "Preamble"],
      answer: 1,
      explanation: "802.1Q trunking inserts a 4-byte tag between the Source MAC and Type fields containing a 16-bit TPID (0x8100), 3-bit PCP, 1-bit DEI, and 12-bit VLAN ID (supporting up to 4,096 VLANs).",
      bookRef: "ISBN 978-0-13-821495-1 — Part II, Chapter 8: Implementing Ethernet Virtual LANs"
    },
    {
      id: "Q005",
      domain: "NETWORK_ACCESS",
      question: "In Rapid Spanning Tree Protocol (RSTP / 802.1w), which port role provides an immediate backup path to the root bridge if the current Root Port fails?",
      options: ["Designated Port", "Backup Port", "Alternate Port", "Disabled Port"],
      answer: 2,
      explanation: "In RSTP, an Alternate Port receives superior BPDUs from another switch and serves as an immediate standby replacement for the Root Port without waiting for forward-delay timers.",
      bookRef: "ISBN 978-0-13-821495-1 — Part II, Chapter 9: Spanning Tree Protocol Concepts"
    },
    {
      id: "Q006",
      domain: "IP_CONNECTIVITY",
      question: "Which command configures a floating static route to 10.20.0.0/16 via next-hop 192.168.1.2 that acts as a backup to OSPF (AD 110)?",
      options: [
        "ip route 10.20.0.0 255.255.0.0 192.168.1.2 90",
        "ip route 10.20.0.0 255.255.0.0 192.168.1.2 120",
        "ip route 10.20.0.0 255.255.0.0 192.168.1.2 1",
        "ip route 10.20.0.0 255.255.0.0 192.168.1.2 110"
      ],
      answer: 1,
      explanation: "A floating static route must have an Administrative Distance (AD) higher than the primary routing protocol. Since OSPF has an AD of 110, setting the static route AD to 120 keeps it out of the routing table until OSPF fails.",
      bookRef: "ISBN 978-0-13-821495-1 — Part IV, Chapter 16: Configuring IPv4 Static and Connected Routes"
    },
    {
      id: "Q007",
      domain: "IP_CONNECTIVITY",
      question: "Which two OSPF neighbor states represent full adjacency versus two-way bidirectional communication on a broadcast multiaccess segment (DR/BDR election)?",
      options: ["INIT and EXSTART", "2-WAY and FULL", "LOADING and EXCHANGE", "DOWN and ATTEMPT"],
      answer: 1,
      explanation: "DROTHER routers on an Ethernet segment reach the 2-WAY state with each other after DR/BDR election, while all routers reach the FULL state with the DR and BDR.",
      bookRef: "ISBN 978-0-13-821495-1 — Part V, Chapter 19: Understanding OSPF Concepts"
    },
    {
      id: "Q008",
      domain: "IP_CONNECTIVITY",
      question: "How does a router select the best route when multiple routing protocols advertise the exact same prefix length?",
      options: [
        "Lowest metric value across protocols",
        "Lowest Administrative Distance (AD)",
        "Highest interface bandwidth",
        "Most recently learned route"
      ],
      answer: 1,
      explanation: "Metrics cannot be compared across different routing protocols. When prefix lengths match identically, IOS compares Administrative Distance (AD) and installs the route from the source with the lowest AD.",
      bookRef: "ISBN 978-0-13-821495-1 — Part IV, Chapter 17: IPv4 Routing in the LAN"
    },
    {
      id: "Q009",
      domain: "IPV6",
      question: "Which IPv6 address prefix identifies a Link-Local unicast address?",
      options: ["2000::/3", "FC00::/7", "FE80::/10", "FF00::/8"],
      answer: 2,
      explanation: "IPv6 Link-Local addresses always begin with FE80::/10 and are mandatory on every IPv6-enabled interface for local link communication, NDP, and routing protocol next-hops.",
      bookRef: "ISBN 978-0-13-821495-1 — Part VI, Chapter 23: IPv6 Addressing and Subnetting"
    },
    {
      id: "Q010",
      domain: "IPV6",
      question: "Which protocol replaces ARP in IPv6 to resolve Layer 3 IPv6 addresses to Layer 2 MAC addresses?",
      options: ["DHCPv6", "ICMPv6 Neighbor Discovery Protocol (NDP)", "OSPFv3", "IGMPv3"],
      answer: 1,
      explanation: "IPv6 eliminates broadcasts and ARP, using ICMPv6 Neighbor Solicitation (NS) and Neighbor Advertisement (NA) messages within Neighbor Discovery Protocol (NDP).",
      bookRef: "ISBN 978-0-13-821495-1 — Part VI, Chapter 24: Implementing IPv6 Addressing on Routers"
    },
    {
      id: "Q011",
      domain: "NETWORK_ACCESS",
      question: "Which EtherChannel negotiation protocol is an open IEEE standard (802.3ad) rather than Cisco-proprietary?",
      options: ["PAgP (Port Aggregation Protocol)", "LACP (Link Aggregation Control Protocol)", "VTP (VLAN Trunking Protocol)", "DTP (Dynamic Trunking Protocol)"],
      answer: 1,
      explanation: "LACP (IEEE 802.3ad / 802.1AX) is the vendor-neutral standard using Active and Passive modes, whereas PAgP is Cisco-proprietary (Desirable/Auto).",
      bookRef: "ISBN 978-0-13-821495-1 — Part II, Chapter 10: Implementing EtherChannel"
    },
    {
      id: "Q012",
      domain: "NETWORK_FUNDAMENTALS",
      question: "Which cable type is required to connect a host's RJ-45 NIC directly to a standard switch Ethernet port (without Auto-MDIX)?",
      options: ["Crossover UTP cable", "Straight-through UTP cable", "Rollover console cable", "Single-mode fiber patch cable"],
      answer: 1,
      explanation: "Hosts transmit on pins 1 & 2 and receive on pins 3 & 6, while switches receive on pins 1 & 2 and transmit on pins 3 & 6—requiring a straight-through cable.",
      bookRef: "ISBN 978-0-13-821495-1 — Part I, Chapter 2: Fundamentals of Ethernet LANs"
    },
    {
      id: "Q013",
      domain: "NETWORK_FUNDAMENTALS",
      question: "Which TCP mechanism ensures reliable delivery by requiring the receiver to acknowledge received segments and retransmit lost segments?",
      options: ["Windowing & Positive Acknowledgment with Retransmission (PAR)", "UDP Best-Effort Datagrams", "ICMP Echo Reply", "CSMA/CD Collision Detection"],
      answer: 0,
      explanation: "TCP uses sequence numbers, acknowledgment numbers, and sliding window flow control to guarantee ordered, error-free byte-stream delivery.",
      bookRef: "ISBN 978-0-13-821495-1 — Part I, Chapter 1: Introduction to TCP/IP Networking"
    },
    {
      id: "Q014",
      domain: "IP_CONNECTIVITY",
      question: "What is the default Administrative Distance (AD) of an internal EIGRP route vs. an OSPF route in Cisco IOS?",
      options: ["EIGRP: 90, OSPF: 110", "EIGRP: 110, OSPF: 90", "EIGRP: 100, OSPF: 120", "EIGRP: 1, OSPF: 115"],
      answer: 0,
      explanation: "Cisco IOS assigns an AD of 90 to Internal EIGRP, 110 to OSPF, 115 to IS-IS, and 120 to RIP.",
      bookRef: "ISBN 978-0-13-821495-1 — Part IV, Chapter 16: Configuring IPv4 Static and Connected Routes"
    },
    {
      id: "Q015",
      domain: "NETWORK_ACCESS",
      question: "What happens when a switch port configured with 'switchport mode access' and 'switchport voice vlan 50' connects to a Cisco IP Phone with a PC daisy-chained behind it?",
      options: [
        "Both PC and Phone traffic are tagged with VLAN 50",
        "Voice frames are 802.1Q tagged with VLAN 50, while PC data frames remain untagged in the access VLAN",
        "The port enters err-disabled state due to dual MAC addresses",
        "DTP negotiates a full 802.1Q trunk carrying all VLANs"
      ],
      answer: 1,
      explanation: "Configuring a voice VLAN creates a special multi-VLAN access port where the IP phone tags voice frames with the Voice VLAN ID (CoS priority) while forwarding PC frames untagged.",
      bookRef: "ISBN 978-0-13-821495-1 — Part II, Chapter 8: Implementing Ethernet Virtual LANs"
    },
    {
      id: "Q016",
      domain: "IP_CONNECTIVITY",
      question: "Which OSPF packet type is used to discover neighbors and maintain neighbor adjacencies via multicast 224.0.0.5?",
      options: ["LSA (Link-State Advertisement)", "Hello Packet", "DBD (Database Description)", "LSU (Link-State Update)"],
      answer: 1,
      explanation: "OSPF routers send Hello packets every 10 seconds (on broadcast/P2P links) to multicast address 224.0.0.5 (AllSPFRouters) to discover and verify neighbors.",
      bookRef: "ISBN 978-0-13-821495-1 — Part V, Chapter 19: Understanding OSPF Concepts"
    },
    {
      id: "Q017",
      domain: "IPV6",
      question: "Which compressed representation is valid for the IPv6 address 2001:0DB8:0000:0000:0042:0000:0000:0001?",
      options: [
        "2001:DB8::42::1",
        "2001:DB8::42:0:0:1",
        "2001:DB8:0:0:42:0:0:1",
        "Both B and C are valid representations"
      ],
      answer: 3,
      explanation: "Leading zeros in any hextet may be omitted, and ONE contiguous block of all-zero hextets may be replaced with '::'. Using '::' twice (Option A) is illegal because it is ambiguous.",
      bookRef: "ISBN 978-0-13-821495-1 — Part VI, Chapter 23: IPv6 Addressing and Subnetting"
    },
    {
      id: "Q018",
      domain: "NETWORK_FUNDAMENTALS",
      question: "In Cisco IOS CLI, which command saves the active running configuration in RAM to NVRAM so it persists across reboots?",
      options: ["copy startup-config running-config", "copy running-config startup-config", "write erase", "reload"],
      answer: 1,
      explanation: "'copy running-config startup-config' (or 'write memory') copies the active configuration from volatile RAM into non-volatile NVRAM.",
      bookRef: "ISBN 978-0-13-821495-1 — Part I, Chapter 4: Using the Command-Line Interface"
    },
    {
      id: "Q019",
      domain: "NETWORK_ACCESS",
      question: "Which Spanning Tree feature allows an access port connected to an end host to transition immediately to the Forwarding state without waiting 30 seconds?",
      options: ["BPDU Guard", "Root Guard", "PortFast", "Loop Guard"],
      answer: 2,
      explanation: "PortFast bypasses the Listening and Learning states on access ports connected to end stations, preventing DHCP timeouts during boot.",
      bookRef: "ISBN 978-0-13-821495-1 — Part II, Chapter 10: Implementing Ethernet Virtual LANs & STP"
    },
    {
      id: "Q020",
      domain: "IP_CONNECTIVITY",
      question: "What is the OSPF reference bandwidth default in Cisco IOS, and how is OSPF interface cost calculated?",
      options: [
        "10 Mbps; Cost = Interface Bandwidth / Reference Bandwidth",
        "100 Mbps; Cost = Reference Bandwidth / Interface Bandwidth",
        "1 Gbps; Cost = Reference Bandwidth / Interface Bandwidth",
        "10 Gbps; Cost = Interface Bandwidth * 100"
      ],
      answer: 1,
      explanation: "By default, Cisco IOS uses a 100 Mbps (10^8 bps) reference bandwidth. Cost = 100 Mbps / Interface Bandwidth (with any result < 1 rounded up to 1, meaning FastEthernet, Gigabit, and 10Gig all default to Cost 1 unless 'auto-cost reference-bandwidth' is adjusted).",
      bookRef: "ISBN 978-0-13-821495-1 — Part V, Chapter 20: Implementing OSPF"
    }
  ];
}

/**
 * Generates unique, randomized, non-repeating CCNA subnetting, binary, wildcard, and IOS questions
 * mapped directly to chapters in ISBN 978-0-13-821495-1 to guarantee a full 100-question exam.
 */
function generateProceduralQuestions(count, examTrack) {
  const generated = [];
  const usedSignatures = new Set();
  const prefixes = [25, 26, 27, 28, 29, 30, 22, 23, 21, 20, 19, 18, 17];
  let seed = 1;

  while (generated.length < count) {
    const type = generated.length % 4;
    const prefix = prefixes[(seed * 7) % prefixes.length];
    const octet3 = (seed * 13) % 254 + 1;
    const octet4 = (seed * 29) % 250 + 2;
    const sig = `${type}-${prefix}-${octet3}-${octet4}`;
    seed++;

    if (usedSignatures.has(sig)) continue;
    usedSignatures.add(sig);

    if (type === 0) {
      // Usable hosts calculation (Part III, Ch. 11-13)
      const hostBits = 32 - prefix;
      const usableHosts = Math.pow(2, hostBits) - 2;
      const wrong1 = Math.pow(2, hostBits);
      const wrong2 = Math.pow(2, hostBits - 1) - 2;
      const wrong3 = Math.pow(2, hostBits + 1) - 2;

      const options = shuffleOptions([
        `${usableHosts.toLocaleString()} usable host addresses`,
        `${wrong1.toLocaleString()} usable host addresses`,
        `${Math.max(2, wrong2).toLocaleString()} usable host addresses`,
        `${wrong3.toLocaleString()} usable host addresses`
      ], `${usableHosts.toLocaleString()} usable host addresses`);

      generated.push({
        id: `GEN-${generated.length + 1}`,
        domain: examTrack === 'ALL' ? 'IP_CONNECTIVITY' : examTrack,
        question: `How many usable host IPv4 addresses are available in the subnet 172.16.${octet3}.0/${prefix}?`,
        options: options.list,
        answer: options.correctIndex,
        explanation: `A /${prefix} mask leaves ${hostBits} host bits (32 - ${prefix} = ${hostBits}). Subtracting 2 for the network ID and broadcast address gives 2^${hostBits} - 2 = ${usableHosts.toLocaleString()} usable hosts.`,
        bookRef: "ISBN 978-0-13-821495-1 — Part III, Chapter 12: Analyzing Classless IPv4 Networks"
      });
    } else if (type === 1) {
      // Subnet mask / CIDR conversion (Part III, Ch. 11)
      const mask = cidrToMask(prefix);
      const wrongMasks = [
        cidrToMask(prefix === 30 ? 29 : prefix + 1),
        cidrToMask(prefix === 17 ? 18 : prefix - 1),
        cidrToMask(prefix >= 24 ? prefix - 2 : prefix + 2)
      ];
      const options = shuffleOptions([mask, ...wrongMasks], mask);

      generated.push({
        id: `GEN-${generated.length + 1}`,
        domain: examTrack === 'ALL' ? 'NETWORK_FUNDAMENTALS' : examTrack,
        question: `What is the dotted-decimal subnet mask equivalent for the CIDR prefix /${prefix} on network 10.${octet3}.${octet4}.0/${prefix}?`,
        options: options.list,
        answer: options.correctIndex,
        explanation: `A /${prefix} prefix sets the first ${prefix} bits to binary 1 and the remaining ${32 - prefix} bits to 0, translating to dotted-decimal ${mask}.`,
        bookRef: "ISBN 978-0-13-821495-1 — Part III, Chapter 11: Perspectives on IPv4 Subnetting"
      });
    } else if (type === 2) {
      // Wildcard mask for OSPF / ACLs (Part V, Ch. 20)
      const mask = cidrToMask(prefix);
      const wildcard = cidrToWildcard(prefix);
      const options = shuffleOptions([
        wildcard,
        mask,
        cidrToWildcard(prefix === 30 ? 28 : prefix + 1),
        "0.0.0.255"
      ], wildcard);

      generated.push({
        id: `GEN-${generated.length + 1}`,
        domain: examTrack === 'ALL' ? 'IP_CONNECTIVITY' : examTrack,
        question: `You are configuring single-area OSPF for interface subnet 192.168.${octet3}.0/${prefix}. Which wildcard mask accurately matches ONLY this subnet?`,
        options: options.list,
        answer: options.correctIndex,
        explanation: `Subtracting the subnet mask (${mask}) from 255.255.255.255 yields the inverse wildcard mask ${wildcard}.`,
        bookRef: "ISBN 978-0-13-821495-1 — Part V, Chapter 20: Implementing OSPF"
      });
    } else {
      // Network ID calculation for /25 to /30 (Part III, Ch. 13)
      const subPrefix = 25 + (seed % 6); // 25..30
      const blockSize = Math.pow(2, 32 - subPrefix);
      const hostIp = ((seed * 19) % 250) + 1;
      // Avoid landing right on network/broadcast for clarity
      const cleanHost = (hostIp % blockSize === 0 || (hostIp + 1) % blockSize === 0) ? hostIp + 2 : hostIp;
      const safeHost = Math.min(254, cleanHost);
      const netId = Math.floor(safeHost / blockSize) * blockSize;
      const correctNet = `10.${octet3}.10.${netId}/${subPrefix}`;

      const options = shuffleOptions([
        correctNet,
        `10.${octet3}.10.${Math.max(0, netId - blockSize)}/${subPrefix}`,
        `10.${octet3}.10.${Math.min(252, netId + blockSize)}/${subPrefix}`,
        `10.${octet3}.10.0/${subPrefix}`
      ], correctNet);

      generated.push({
        id: `GEN-${generated.length + 1}`,
        domain: examTrack === 'ALL' ? 'IP_CONNECTIVITY' : examTrack,
        question: `Identify the resident subnet ID for host IP address 10.${octet3}.10.${safeHost}/${subPrefix}.`,
        options: options.list,
        answer: options.correctIndex,
        explanation: `For a /${subPrefix} mask (255.255.255.${256 - blockSize}), the magic-number block size in the 4th octet is ${blockSize}. The highest multiple of ${blockSize} less than or equal to ${safeHost} is ${netId}, making the network ID ${correctNet}.`,
        bookRef: "ISBN 978-0-13-821495-1 — Part III, Chapter 13: Analyzing Existing Subnets"
      });
    }
  }
  return generated;
}

function cidrToMask(prefix) {
  let mask = [];
  for (let i = 0; i < 4; i++) {
    let bits = Math.min(8, Math.max(0, prefix - i * 8));
    mask.push(256 - Math.pow(2, 8 - bits));
  }
  return mask.join('.');
}

function cidrToWildcard(prefix) {
  return cidrToMask(prefix).split('.').map(o => 255 - parseInt(o, 10)).join('.');
}

function shuffleOptions(arr, correctValue) {
  // Ensure unique option text
  const unique = Array.from(new Set(arr));
  while (unique.length < 4) {
    unique.push(`Option ${unique.length + 1} (Reserved)`);
  }
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return {
    list: unique,
    correctIndex: unique.indexOf(correctValue)
  };
}
