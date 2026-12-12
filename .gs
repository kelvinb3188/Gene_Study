/**
 * ============================================================================
 * Cisco CCNA 200-301 Study Portal - Server-Side Google Apps Script (Code.gs)
 * ============================================================================
 * Deployment URL:
 *   https://script.google.com/macros/s/AKfycbyiVpVxHKDPK7OqkflpEJn4bHzsNDkxPHjKDWw0z3_0PPoXQy2U1fSHXRI3TmchvRyi/exec
 *
 * Textbook References:
 *   - Volume 1, 2nd Ed.: ISBN 978-0-13-821495-1 (Wendell Odom)
 *   - Volume 2, 2nd Ed.: ISBN 0-13-822139-1 / 978-0-13-822139-3 (Wendell Odom)
 * ============================================================================
 */

function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'questions') {
    const track = e.parameter.track || 'ALL';
    const questions = getExamQuestions(track);
    return ContentService
      .createTextOutput(JSON.stringify(questions))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('CCNA 200-301 Study Portal | Vol. 1 & Vol. 2')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getExamQuestions(examTrack) {
  const coreBank = getCoreQuestionBank();
  let filtered;

  if (!examTrack || examTrack === 'ALL') {
    filtered = coreBank.slice();
  } else if (examTrack === 'VOL1_ONLY') {
    filtered = coreBank.filter(function (q) { return q.volume === 1; });
  } else if (examTrack === 'VOL2_ONLY') {
    filtered = coreBank.filter(function (q) { return q.volume === 2; });
  } else {
    filtered = coreBank.filter(function (q) { return q.domain === examTrack; });
  }

  const usedQuestions = new Set(filtered.map(function (q) { return q.question; }));
  const needed = Math.max(0, 100 - filtered.length);
  const generated = generateProceduralQuestions(needed, examTrack, usedQuestions);
  const fullPool = filtered.concat(generated);

  // Fisher-Yates unbiased shuffle
  for (let i = fullPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = fullPool[i];
    fullPool[i] = fullPool[j];
    fullPool[j] = temp;
  }

  return fullPool.slice(0, 100);
}

function getCoreQuestionBank() {
  return [
    // ================= VOLUME 1 (ISBN 978-0-13-821495-1) =================
    {
      id: "V1-001",
      volume: 1,
      domain: "NETWORK_FUNDAMENTALS",
      question: "Which OSI layer is responsible for logical addressing, path determination, and routing packets across different subnets?",
      options: ["Data Link Layer (Layer 2)", "Network Layer (Layer 3)", "Transport Layer (Layer 4)", "Session Layer (Layer 5)"],
      answer: 1,
      explanation: "The Network Layer (Layer 3) uses logical IPv4/IPv6 addresses and routing tables to forward packets between distinct networks.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part I, Chapter 1: Introduction to TCP/IP Networking"
    },
    {
      id: "V1-002",
      volume: 1,
      domain: "NETWORK_FUNDAMENTALS",
      question: "How are the 48 bits of a standard Ethernet MAC address structured?",
      options: [
        "16-bit Network ID and 32-bit Host ID",
        "24-bit OUI (Organizationally Unique Identifier) and 24-bit Vendor-Assigned NIC value",
        "32-bit OUI and 16-bit Interface ID",
        "24-bit VLAN ID and 24-bit Switch Port ID"
      ],
      answer: 1,
      explanation: "Ethernet MAC addresses are 48 bits (6 bytes): the first 24 bits identify the manufacturer (OUI) assigned by IEEE, and the last 24 bits are uniquely assigned by the vendor.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part I, Chapter 2: Fundamentals of Ethernet LANs"
    },
    {
      id: "V1-003",
      volume: 1,
      domain: "NETWORK_FUNDAMENTALS",
      question: "Which UTP Ethernet cable type connects a PC's RJ-45 NIC directly to a standard switch Ethernet port when Auto-MDIX is disabled?",
      options: ["Crossover UTP cable", "Straight-through UTP cable", "Rollover console cable", "Single-mode LC fiber patch cable"],
      answer: 1,
      explanation: "PCs transmit on pins 1 & 2 and receive on pins 3 & 6, while switches receive on pins 1 & 2 and transmit on pins 3 & 6—requiring a straight-through cable.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part I, Chapter 2: Fundamentals of Ethernet LANs"
    },
    {
      id: "V1-004",
      volume: 1,
      domain: "NETWORK_FUNDAMENTALS",
      question: "Which TCP mechanism guarantees reliable byte-stream delivery by requiring acknowledgments and retransmitting unacknowledged segments?",
      options: [
        "Positive Acknowledgment with Retransmission (PAR) and Sliding Windowing",
        "CSMA/CD Collision Avoidance",
        "UDP Checksum Verification",
        "ICMP Echo Request/Reply"
      ],
      answer: 0,
      explanation: "TCP uses sequence numbers, acknowledgment numbers, and sliding window flow control to detect dropped segments and retransmit them reliably.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part I, Chapter 1: Introduction to TCP/IP Networking"
    },
    {
      id: "V1-005",
      volume: 1,
      domain: "NETWORK_FUNDAMENTALS",
      question: "Which Cisco IOS CLI command saves the active configuration in RAM into non-volatile memory so it persists after a reload?",
      options: ["copy startup-config running-config", "copy running-config startup-config", "write erase", "show running-config"],
      answer: 1,
      explanation: "'copy running-config startup-config' (or 'write memory') writes the active configuration from volatile RAM into NVRAM.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part I, Chapter 4: Using the Command-Line Interface"
    },
    {
      id: "V1-006",
      volume: 1,
      domain: "NETWORK_ACCESS",
      question: "How does a Layer 2 Ethernet switch dynamically populate its MAC address table?",
      options: [
        "By inspecting the destination MAC address of incoming frames",
        "By inspecting the source MAC address of incoming frames and recording the ingress port",
        "By sending periodic ARP broadcasts out all trunk ports",
        "By reading Layer 3 IP headers on incoming packets"
      ],
      answer: 1,
      explanation: "A switch examines the Source MAC address of every incoming Ethernet frame and maps it to the ingress interface.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part II, Chapter 5: Analyzing Ethernet LAN Switching"
    },
    {
      id: "V1-007",
      volume: 1,
      domain: "NETWORK_ACCESS",
      question: "How many bytes does an IEEE 802.1Q VLAN tag add to an Ethernet frame header, and how many bits are allocated for the VLAN ID?",
      options: ["2 bytes; 8-bit VLAN ID", "4 bytes; 12-bit VLAN ID", "8 bytes; 16-bit VLAN ID", "4 bytes; 24-bit VLAN ID"],
      answer: 1,
      explanation: "802.1Q inserts a 4-byte tag containing a 16-bit TPID (0x8100), 3-bit PCP, 1-bit DEI, and a 12-bit VLAN ID (allowing up to 4,096 VLANs).",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part II, Chapter 8: Implementing Ethernet Virtual LANs"
    },
    {
      id: "V1-008",
      volume: 1,
      domain: "NETWORK_ACCESS",
      question: "In Rapid Spanning Tree Protocol (RSTP / 802.1w), which port role provides an immediate backup path to the root bridge if the active Root Port fails?",
      options: ["Designated Port", "Backup Port", "Alternate Port", "Edge Port"],
      answer: 2,
      explanation: "An Alternate Port receives superior BPDUs from a neighbor switch and acts as an immediate warm-standby replacement for the Root Port.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part II, Chapter 9: Spanning Tree Protocol Concepts"
    },
    {
      id: "V1-009",
      volume: 1,
      domain: "NETWORK_ACCESS",
      question: "Which IEEE standard defines open-standard Link Aggregation (LACP) for bundling physical switch ports into an EtherChannel?",
      options: ["IEEE 802.1Q", "IEEE 802.1X", "IEEE 802.3ad / 802.1AX", "IEEE 802.1w"],
      answer: 2,
      explanation: "LACP (IEEE 802.3ad / 802.1AX) is the vendor-neutral link aggregation protocol using Active and Passive modes, unlike Cisco-proprietary PAgP.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part II, Chapter 10: Implementing EtherChannel"
    },
    {
      id: "V1-010",
      volume: 1,
      domain: "NETWORK_ACCESS",
      question: "Which Spanning Tree feature allows an access port connected to an end workstation to transition immediately to Forwarding without waiting 30 seconds?",
      options: ["BPDU Guard", "Root Guard", "PortFast", "Loop Guard"],
      answer: 2,
      explanation: "PortFast bypasses the Listening and Learning states on access ports connected to end hosts, preventing DHCP timeouts during OS startup.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part II, Chapter 10: Implementing Ethernet Virtual LANs & STP"
    },
    {
      id: "V1-011",
      volume: 1,
      domain: "IP_CONNECTIVITY",
      question: "Which static route command configures a floating static route to 10.50.0.0/16 via 192.168.1.2 that takes over only if OSPF (AD 110) fails?",
      options: [
        "ip route 10.50.0.0 255.255.0.0 192.168.1.2 90",
        "ip route 10.50.0.0 255.255.0.0 192.168.1.2 120",
        "ip route 10.50.0.0 255.255.0.0 192.168.1.2 1",
        "ip route 10.50.0.0 255.255.0.0 192.168.1.2 110"
      ],
      answer: 1,
      explanation: "A floating static route requires an Administrative Distance higher than the primary routing protocol (OSPF = 110). Setting AD to 120 keeps it inactive until OSPF routes fail.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part IV, Chapter 16: Configuring IPv4 Static and Connected Routes"
    },
    {
      id: "V1-012",
      volume: 1,
      domain: "IP_CONNECTIVITY",
      question: "What is the default Administrative Distance (AD) of an internal EIGRP route compared to an OSPF route in Cisco IOS?",
      options: ["EIGRP: 90, OSPF: 110", "EIGRP: 110, OSPF: 90", "EIGRP: 100, OSPF: 120", "EIGRP: 1, OSPF: 115"],
      answer: 0,
      explanation: "Cisco IOS defaults to AD 90 for Internal EIGRP, 110 for OSPF, 115 for IS-IS, and 120 for RIP.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part IV, Chapter 16: Configuring IPv4 Static and Connected Routes"
    },
    {
      id: "V1-013",
      volume: 1,
      domain: "IP_CONNECTIVITY",
      question: "Which two OSPF neighbor states represent full database adjacency vs. bidirectional hello communication between two DROTHER routers on an Ethernet segment?",
      options: ["INIT and EXSTART", "FULL and 2-WAY", "LOADING and EXCHANGE", "DOWN and ATTEMPT"],
      answer: 1,
      explanation: "DROTHER routers on a broadcast segment remain in the 2-WAY state with each other while forming FULL adjacencies with the DR and BDR.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part V, Chapter 19: Understanding OSPF Concepts"
    },
    {
      id: "V1-014",
      volume: 1,
      domain: "IPV6",
      question: "Which IPv6 address prefix identifies a Link-Local unicast address?",
      options: ["2000::/3", "FC00::/7", "FE80::/10", "FF00::/8"],
      answer: 2,
      explanation: "Link-Local IPv6 addresses begin with FE80::/10 and are mandatory on IPv6 interfaces for local link communication, NDP, and routing next-hops.",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part VI, Chapter 23: IPv6 Addressing and Subnetting"
    },
    {
      id: "V1-015",
      volume: 1,
      domain: "IPV6",
      question: "Which protocol replaces ARP in IPv6 to map Layer 3 IPv6 addresses to Layer 2 MAC addresses?",
      options: ["DHCPv6", "ICMPv6 Neighbor Discovery Protocol (NDP)", "OSPFv3", "IGMPv3"],
      answer: 1,
      explanation: "IPv6 eliminates broadcasts and ARP, using ICMPv6 Neighbor Solicitation (NS) and Neighbor Advertisement (NA) messages within Neighbor Discovery Protocol (NDP).",
      bookRef: "Vol. 1 (ISBN 978-0-13-821495-1) — Part VI, Chapter 24: Implementing IPv6 Addressing on Routers"
    },

    // ================= VOLUME 2 (ISBN 0-13-822139-1) =================
    {
      id: "V2-001",
      volume: 2,
      domain: "IP_SERVICES",
      question: "In Cisco NAT terminology, what does the 'Inside Global' address represent?",
      options: [
        "The private RFC 1918 IP address assigned to a host on the internal LAN",
        "The public, routable IP address that represents an inside host to the external internet",
        "The private IP address of an external server",
        "The public IP address of an external web server on the internet"
      ],
      answer: 1,
      explanation: "Inside Global is the public IP address assigned to an internal host after NAT translation so it can communicate across the public internet.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part II, Chapter 10: Network Address Translation (NAT)"
    },
    {
      id: "V2-002",
      volume: 2,
      domain: "IP_SERVICES",
      question: "Which NAT mechanism allows hundreds of internal private hosts to share a single public IPv4 address simultaneously by tracking unique TCP/UDP source ports?",
      options: ["Static 1-to-1 NAT", "Dynamic NAT without overload", "PAT (Port Address Translation / NAT Overload)", "Twice NAT"],
      answer: 2,
      explanation: "PAT (NAT Overload) maps multiple Inside Local IP addresses to a single Inside Global IP address by translating and tracking unique Layer 4 source port numbers.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part II, Chapter 10: Network Address Translation (NAT)"
    },
    {
      id: "V2-003",
      volume: 2,
      domain: "IP_SERVICES",
      question: "Which Syslog severity level (0–7) represents 'Notifications' (normal but significant conditions), and which represents 'Errors'?",
      options: [
        "Notifications = Level 5, Errors = Level 3",
        "Notifications = Level 3, Errors = Level 5",
        "Notifications = Level 6, Errors = Level 2",
        "Notifications = Level 4, Errors = Level 1"
      ],
      answer: 0,
      explanation: "Syslog severity levels run 0–7: 0=Emergency, 1=Alert, 2=Critical, 3=Error, 4=Warning, 5=Notification, 6=Informational, 7=Debugging.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part II, Chapter 9: Device Management Protocols (NTP, Syslog, SNMP)"
    },
    {
      id: "V2-004",
      volume: 2,
      domain: "IP_SERVICES",
      question: "Which multicast IPv4 address does HSRPv2 use to exchange Hello messages between active and standby gateway routers?",
      options: ["224.0.0.2", "224.0.0.102", "224.0.0.18", "224.0.0.5"],
      answer: 1,
      explanation: "HSRPv1 uses 224.0.0.2, whereas HSRPv2 uses 224.0.0.102 (and VRRP uses 224.0.0.18).",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part II, Chapter 11: Miscellaneous IP Services (FHRP / HSRP)"
    },
    {
      id: "V2-005",
      volume: 2,
      domain: "IP_SERVICES",
      question: "Which SNMPv3 security level provides both packet authentication (HMAC-MD5/SHA) and payload encryption (AES/DES)?",
      options: ["noAuthNoPriv", "authNoPriv", "authPriv", "communityReadOnly"],
      answer: 2,
      explanation: "SNMPv3 supports three security levels: noAuthNoPriv, authNoPriv (authentication only), and authPriv (both authentication and encryption).",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part II, Chapter 9: Device Management Protocols (SNMP)"
    },
    {
      id: "V2-006",
      volume: 2,
      domain: "SECURITY_FUNDAMENTALS",
      question: "Where should a Standard IPv4 Access Control List (ACL) be placed according to Cisco best practices?",
      options: [
        "As close to the source IP address as possible",
        "As close to the destination as possible",
        "Only on WAN serial interfaces",
        "Only on Layer 2 access ports"
      ],
      answer: 1,
      explanation: "Standard ACLs filter solely on Source IP address; placing them near the source blocks traffic to all destinations. Standard ACLs go close to the destination, while Extended ACLs go close to the source.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part I, Chapter 2: Standard IPv4 ACLs"
    },
    {
      id: "V2-007",
      volume: 2,
      domain: "SECURITY_FUNDAMENTALS",
      question: "Which Layer 2 switch security feature intercepts DHCP messages on untrusted ports to build a binding table and stop rogue DHCP servers?",
      options: ["Dynamic ARP Inspection (DAI)", "DHCP Snooping", "PortFast", "802.1X Supplicant"],
      answer: 1,
      explanation: "DHCP Snooping classifies ports as Trusted (uplinks toward legitimate DHCP servers) or Untrusted (host ports), blocking rogue DHCP Offer/ACK packets from untrusted ports and building the DHCP Snooping Binding Database.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part I, Chapter 6: Switch Port Security, DHCP Snooping, and DAI"
    },
    {
      id: "V2-008",
      volume: 2,
      domain: "SECURITY_FUNDAMENTALS",
      question: "Which Layer 2 security mechanism validates incoming ARP packets against the DHCP Snooping Binding Database to defeat ARP spoofing attacks?",
      options: ["IP Source Guard", "Dynamic ARP Inspection (DAI)", "BPDU Guard", "Storm Control"],
      answer: 1,
      explanation: "Dynamic ARP Inspection (DAI) intercepts ARP packets on untrusted ports and drops any packet whose IP-to-MAC mapping does not match the DHCP Snooping binding table.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part I, Chapter 6: Switch Port Security, DHCP Snooping, and DAI"
    },
    {
      id: "V2-009",
      volume: 2,
      domain: "SECURITY_FUNDAMENTALS",
      question: "What is the default Switch Port Security violation mode when an unauthorized MAC address connects to a secured port?",
      options: ["Protect", "Restrict", "Shutdown", "Warning"],
      answer: 2,
      explanation: "By default, Port Security uses 'Shutdown' mode, which immediately places the interface into the err-disabled state, drops all frames, and generates a Syslog/SNMP alert.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part I, Chapter 6: Configuring Switch Port Security"
    },
    {
      id: "V2-010",
      volume: 2,
      domain: "SECURITY_FUNDAMENTALS",
      question: "Which wireless security standard replaces PSK with Simultaneous Authentication of Equals (SAE) to protect against offline dictionary attacks?",
      options: ["WEP", "WPA2-Personal", "WPA3-Personal", "TKIP"],
      answer: 2,
      explanation: "WPA3-Personal introduces SAE (Simultaneous Authentication of Equals), providing forward secrecy and strong resistance against offline brute-force dictionary attacks.",
      bookRef: "Vol. 2 (ISBN 0-13-822139-1) — Part I, Chapter 7: Wireless LAN Security (WPA2 & WPA3)"
    },
    {
      id: "V2-011",
      volume: 2,
