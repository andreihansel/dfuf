/**
 * Shodan Query Templates for DFUF Multi-Engine OSINT Platform
 * Comprehensive collection of Shodan search operators and patterns
 */

import type { SearchEngineId } from './searchEngines';

export interface ShodanTemplate {
  id: string;
  query: string;
  description: string;
  engine: SearchEngineId;
}

export interface ShodanCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  engine: SearchEngineId;
  templates: ShodanTemplate[];
}

export const SHODAN_CATEGORIES: ShodanCategory[] = [
  // ============================================
  // CATEGORY 1: Exposed Databases
  // ============================================
  {
    id: 'shodan-databases',
    label: 'Exposed Databases',
    description: 'Find exposed database servers and management interfaces',
    icon: '🗄️',
    engine: 'shodan',
    templates: [
      { id: 's-db-1', query: 'org:"{company}" port:3306', description: 'MySQL servers', engine: 'shodan' },
      { id: 's-db-2', query: 'org:"{company}" port:5432', description: 'PostgreSQL servers', engine: 'shodan' },
      { id: 's-db-3', query: 'org:"{company}" port:1433', description: 'Microsoft SQL Server', engine: 'shodan' },
      { id: 's-db-4', query: 'org:"{company}" port:27017', description: 'MongoDB servers', engine: 'shodan' },
      { id: 's-db-5', query: 'org:"{company}" port:6379', description: 'Redis servers', engine: 'shodan' },
      { id: 's-db-6', query: 'org:"{company}" port:9200', description: 'Elasticsearch servers', engine: 'shodan' },
      { id: 's-db-7', query: 'org:"{company}" port:5984', description: 'CouchDB servers', engine: 'shodan' },
      { id: 's-db-8', query: 'org:"{company}" port:9042', description: 'Cassandra servers', engine: 'shodan' },
      { id: 's-db-9', query: 'org:"{company}" "MongoDB Server Information"', description: 'MongoDB info pages', engine: 'shodan' },
      { id: 's-db-10', query: 'org:"{company}" product:"elastic"', description: 'Elasticsearch instances', engine: 'shodan' },
      { id: 's-db-11', query: 'port:27017 "MongoDB Server Information" country:{location}', description: 'MongoDB by country', engine: 'shodan' },
      { id: 's-db-12', query: '"MongoDB Server Information" -authentication', description: 'MongoDB without auth', engine: 'shodan' },
      { id: 's-db-13', query: 'port:9200 "cluster_name"', description: 'Elasticsearch clusters exposed', engine: 'shodan' },
      { id: 's-db-14', query: 'port:6379 -authentication', description: 'Redis without authentication', engine: 'shodan' },
      { id: 's-db-15', query: 'product:"MySQL" "unauthorized"', description: 'MySQL unauthorized access', engine: 'shodan' },
    ],
  },

  // ============================================
  // CATEGORY 2: Remote Access Services
  // ============================================
  {
    id: 'shodan-remote-access',
    label: 'Remote Access',
    description: 'Find exposed RDP, VNC, SSH, and remote access services',
    icon: '🖥️',
    engine: 'shodan',
    templates: [
      { id: 's-remote-1', query: 'org:"{company}" port:3389', description: 'RDP servers', engine: 'shodan' },
      { id: 's-remote-2', query: 'org:"{company}" port:5900', description: 'VNC servers', engine: 'shodan' },
      { id: 's-remote-3', query: 'org:"{company}" port:22', description: 'SSH servers', engine: 'shodan' },
      { id: 's-remote-4', query: 'org:"{company}" port:23', description: 'Telnet servers', engine: 'shodan' },
      { id: 's-remote-5', query: 'org:"{company}" port:5901,5902,5903', description: 'VNC additional displays', engine: 'shodan' },
      { id: 's-remote-6', query: 'org:"{company}" "Remote Desktop Protocol"', description: 'RDP services', engine: 'shodan' },
      { id: 's-remote-7', query: '"authentication disabled" port:5900', description: 'VNC without auth', engine: 'shodan' },
      { id: 's-remote-8', query: 'org:"{company}" port:3389 os:"Windows"', description: 'Windows RDP servers', engine: 'shodan' },
      { id: 's-remote-9', query: 'org:"{company}" product:"OpenSSH"', description: 'OpenSSH servers', engine: 'shodan' },
      { id: 's-remote-10', query: 'port:3389 "PC Network Control"', description: 'RDP with default config', engine: 'shodan' },
      { id: 's-remote-11', query: 'org:"{company}" port:4899', description: 'Radmin remote access', engine: 'shodan' },
      { id: 's-remote-12', query: 'org:"{company}" port:5631,5632', description: 'pcAnywhere', engine: 'shodan' },
      { id: 's-remote-13', query: '"TeamViewer"', description: 'TeamViewer instances', engine: 'shodan' },
      { id: 's-remote-14', query: 'org:"{company}" product:"AnyDesk"', description: 'AnyDesk instances', engine: 'shodan' },
    ],
  },

  // ============================================
  // CATEGORY 3: Web Servers & Services
  // ============================================
  {
    id: 'shodan-web-servers',
    label: 'Web Servers',
    description: 'Find web servers, misconfigurations, and exposed services',
    icon: '🌐',
    engine: 'shodan',
    templates: [
      { id: 's-web-1', query: 'org:"{company}" port:80,443', description: 'HTTP/HTTPS servers', engine: 'shodan' },
      { id: 's-web-2', query: 'org:"{company}" product:"Apache"', description: 'Apache web servers', engine: 'shodan' },
      { id: 's-web-3', query: 'org:"{company}" product:"nginx"', description: 'Nginx web servers', engine: 'shodan' },
      { id: 's-web-4', query: 'org:"{company}" product:"Microsoft IIS"', description: 'IIS web servers', engine: 'shodan' },
      { id: 's-web-5', query: 'org:"{company}" http.title:"Index of /"', description: 'Directory listings', engine: 'shodan' },
      { id: 's-web-6', query: 'org:"{company}" http.title:"Dashboard"', description: 'Dashboard pages', engine: 'shodan' },
      { id: 's-web-7', query: 'org:"{company}" http.status:200', description: 'Active web pages', engine: 'shodan' },
      { id: 's-web-8', query: 'hostname:"{keyword}" port:443', description: 'HTTPS by hostname', engine: 'shodan' },
      { id: 's-web-9', query: 'ssl.cert.subject.cn:"{keyword}"', description: 'SSL certs by domain', engine: 'shodan' },
      { id: 's-web-10', query: 'org:"{company}" http.title:"phpMyAdmin"', description: 'phpMyAdmin instances', engine: 'shodan' },
      { id: 's-web-11', query: 'org:"{company}" http.title:"Tomcat"', description: 'Tomcat servers', engine: 'shodan' },
      { id: 's-web-12', query: 'org:"{company}" http.component:"wordpress"', description: 'WordPress sites', engine: 'shodan' },
      { id: 's-web-13', query: 'org:"{company}" http.title:"Login" OR http.title:"Sign in"', description: 'Login pages', engine: 'shodan' },
      { id: 's-web-14', query: '"default password" http.title:"login"', description: 'Default password login pages', engine: 'shodan' },
    ],
  },

  // ============================================
  // CATEGORY 4: Industrial Control Systems (ICS/SCADA)
  // ============================================
  {
    id: 'shodan-ics-scada',
    label: 'ICS/SCADA',
    description: 'Find industrial control systems and SCADA devices',
    icon: '🏭',
    engine: 'shodan',
    templates: [
      { id: 's-ics-1', query: 'port:502 "Modbus"', description: 'Modbus devices', engine: 'shodan' },
      { id: 's-ics-2', query: 'port:102 "Siemens"', description: 'Siemens S7 PLCs', engine: 'shodan' },
      { id: 's-ics-3', query: 'port:44818 "EtherNet/IP"', description: 'EtherNet/IP devices', engine: 'shodan' },
      { id: 's-ics-4', query: 'port:47808 "BACnet"', description: 'BACnet building automation', engine: 'shodan' },
      { id: 's-ics-5', query: 'port:20000 "DNP3"', description: 'DNP3 devices', engine: 'shodan' },
      { id: 's-ics-6', query: '"Schneider Electric"', description: 'Schneider Electric devices', engine: 'shodan' },
      { id: 's-ics-7', query: '"Allen-Bradley"', description: 'Allen-Bradley PLCs', engine: 'shodan' },
      { id: 's-ics-8', query: 'product:"Siemens" country:{location}', description: 'Siemens devices by location', engine: 'shodan' },
      { id: 's-ics-9', query: '"PLC" OR "SCADA" OR "HMI"', description: 'General ICS devices', engine: 'shodan' },
      { id: 's-ics-10', query: 'port:1911,4911 "Niagara"', description: 'Niagara Fox building automation', engine: 'shodan' },
      { id: 's-ics-11', query: '"GE" "SCADA"', description: 'GE SCADA systems', engine: 'shodan' },
      { id: 's-ics-12', query: 'port:789 "Red Lion"', description: 'Red Lion controls', engine: 'shodan' },
      { id: 's-ics-13', query: 'org:"{company}" tag:ics', description: 'ICS devices by org', engine: 'shodan' },
      { id: 's-ics-14', query: '"ABB" "Robotics"', description: 'ABB industrial robots', engine: 'shodan' },
      // Additional ICS/SCADA Protocols
      { id: 's-ics-15', query: 'port:2222 "EtherNet/IP"', description: 'EtherNet/IP additional', engine: 'shodan' },
      { id: 's-ics-16', query: 'port:18245,18246 "GE-SRTP"', description: 'GE SRTP protocol', engine: 'shodan' },
      { id: 's-ics-17', query: 'port:5007 "Mitsubishi" "MELSEC"', description: 'Mitsubishi MELSEC PLCs', engine: 'shodan' },
      { id: 's-ics-18', query: 'port:9600 "OMRON" "FINS"', description: 'Omron FINS protocol', engine: 'shodan' },
      { id: 's-ics-19', query: 'port:2455 "CODESYS"', description: 'CODESYS runtime', engine: 'shodan' },
      { id: 's-ics-20', query: 'port:1962 "PCWorx"', description: 'Phoenix Contact PCWorx', engine: 'shodan' },
      { id: 's-ics-21', query: 'port:20547 "ProConOS"', description: 'ProConOS PLCs', engine: 'shodan' },
      { id: 's-ics-22', query: '"Honeywell" "Experion"', description: 'Honeywell Experion DCS', engine: 'shodan' },
      { id: 's-ics-23', query: '"Emerson" "DeltaV"', description: 'Emerson DeltaV DCS', engine: 'shodan' },
      { id: 's-ics-24', query: '"Yokogawa" "CENTUM"', description: 'Yokogawa CENTUM DCS', engine: 'shodan' },
      { id: 's-ics-25', query: '"Rockwell" "FactoryTalk"', description: 'Rockwell FactoryTalk', engine: 'shodan' },
      { id: 's-ics-26', query: 'port:4840 "OPC-UA"', description: 'OPC Unified Architecture', engine: 'shodan' },
      { id: 's-ics-27', query: 'port:4843 "OPC-UA" "secure"', description: 'OPC-UA Secure Channel', engine: 'shodan' },
      { id: 's-ics-28', query: '"IEC 61850" OR "IEC61850"', description: 'IEC 61850 substations', engine: 'shodan' },
      { id: 's-ics-29', query: 'port:2404 "IEC-104"', description: 'IEC 60870-5-104', engine: 'shodan' },
      { id: 's-ics-30', query: '"TRICONEX" OR "Triton"', description: 'Schneider Triconex SIS', engine: 'shodan' },
      // Building Automation & Energy
      { id: 's-ics-31', query: 'port:47808 "BACnet" "HVAC"', description: 'BACnet HVAC systems', engine: 'shodan' },
      { id: 's-ics-32', query: '"Tridium" "Niagara"', description: 'Tridium Niagara Framework', engine: 'shodan' },
      { id: 's-ics-33', query: 'port:1911 "Fox Protocol"', description: 'Niagara Fox Protocol', engine: 'shodan' },
      { id: 's-ics-34', query: '"Johnson Controls" "Metasys"', description: 'Johnson Controls BAS', engine: 'shodan' },
      { id: 's-ics-35', query: '"Siemens" "Desigo"', description: 'Siemens Desigo BMS', engine: 'shodan' },
      { id: 's-ics-36', query: '"EnergyICT" OR "smart meter"', description: 'Smart energy meters', engine: 'shodan' },
      { id: 's-ics-37', query: '"SEL" "relay" port:23', description: 'SEL protective relays', engine: 'shodan' },
      { id: 's-ics-38', query: '"wind turbine" OR "vestas"', description: 'Wind turbine systems', engine: 'shodan' },
      { id: 's-ics-39', query: '"solar" "inverter" OR "SMA"', description: 'Solar inverters', engine: 'shodan' },
      { id: 's-ics-40', query: 'country:{location} tag:ics', description: 'ICS by country', engine: 'shodan' },
    ],
  },

  // ============================================
  // CATEGORY 5: IoT & Cameras
  // ============================================
  {
    id: 'shodan-iot-cameras',
    label: 'IoT & Cameras',
    description: 'Find IP cameras, DVRs, and IoT devices',
    icon: '📹',
    engine: 'shodan',
    templates: [
      { id: 's-iot-1', query: 'product:"webcam"', description: 'Webcams', engine: 'shodan' },
      { id: 's-iot-2', query: '"Hikvision" port:80,8080', description: 'Hikvision cameras', engine: 'shodan' },
      { id: 's-iot-3', query: '"Dahua" port:80,8080', description: 'Dahua cameras', engine: 'shodan' },
      { id: 's-iot-4', query: 'product:"DVR"', description: 'Digital Video Recorders', engine: 'shodan' },
      { id: 's-iot-5', query: '"Network Camera" has_screenshot:true', description: 'Cameras with screenshots', engine: 'shodan' },
      { id: 's-iot-6', query: 'http.title:"DVR" -"login"', description: 'DVR without login required', engine: 'shodan' },
      { id: 's-iot-7', query: '"Axis" "Network Camera"', description: 'Axis network cameras', engine: 'shodan' },
      { id: 's-iot-8', query: 'port:554 "rtsp"', description: 'RTSP streaming', engine: 'shodan' },
      { id: 's-iot-9', query: '"Foscam" OR "D-Link Camera"', description: 'Foscam/D-Link cameras', engine: 'shodan' },
      { id: 's-iot-10', query: 'http.title:"IP Camera"', description: 'IP cameras by title', engine: 'shodan' },
      { id: 's-iot-11', query: '"Samsung" "SmartCam"', description: 'Samsung SmartCams', engine: 'shodan' },
      { id: 's-iot-12', query: 'port:37777 "Dahua"', description: 'Dahua binary protocol', engine: 'shodan' },
      { id: 's-iot-13', query: 'org:"{company}" product:"camera"', description: 'Cameras by organization', engine: 'shodan' },
      { id: 's-iot-14', query: '"yawcam" OR "webcamXP"', description: 'Yawcam/WebcamXP', engine: 'shodan' },
      { id: 's-iot-15', query: 'country:{location} has_screenshot:true product:"webcam"', description: 'Webcams with screenshots by country', engine: 'shodan' },
      // Additional IP Cameras
      { id: 's-iot-16', query: '"Vivotek" "Network Camera"', description: 'Vivotek cameras', engine: 'shodan' },
      { id: 's-iot-17', query: '"Panasonic" "Network Camera"', description: 'Panasonic cameras', engine: 'shodan' },
      { id: 's-iot-18', query: '"Sony" "SNC-" OR "IPELA"', description: 'Sony IPELA cameras', engine: 'shodan' },
      { id: 's-iot-19', query: '"ACTi" "camera"', description: 'ACTi cameras', engine: 'shodan' },
      { id: 's-iot-20', query: '"Bosch" "camera" OR "DINION"', description: 'Bosch cameras', engine: 'shodan' },
      { id: 's-iot-21', query: '"Mobotix" "camera"', description: 'Mobotix cameras', engine: 'shodan' },
      { id: 's-iot-22', query: '"Avigilon" "camera"', description: 'Avigilon cameras', engine: 'shodan' },
      { id: 's-iot-23', query: '"Geovision" "GV-"', description: 'GeoVision cameras/DVR', engine: 'shodan' },
      { id: 's-iot-24', query: '"Uniview" OR "UNV" camera', description: 'Uniview cameras', engine: 'shodan' },
      { id: 's-iot-25', query: '"Reolink" camera', description: 'Reolink cameras', engine: 'shodan' },
      { id: 's-iot-26', query: '"Amcrest" camera', description: 'Amcrest cameras', engine: 'shodan' },
      { id: 's-iot-27', query: '"Lorex" camera OR DVR', description: 'Lorex cameras/DVR', engine: 'shodan' },
      { id: 's-iot-28', query: '"Swann" DVR OR camera', description: 'Swann security systems', engine: 'shodan' },
      // NVR/DVR Systems
      { id: 's-iot-29', query: '"NVR" http.title:"login"', description: 'Network Video Recorders', engine: 'shodan' },
      { id: 's-iot-30', query: '"XVR" OR "Pentaplex"', description: 'XVR/Pentaplex DVRs', engine: 'shodan' },
      { id: 's-iot-31', query: '"Blue Iris" port:81', description: 'Blue Iris NVR', engine: 'shodan' },
      { id: 's-iot-32', query: '"Milestone" "XProtect"', description: 'Milestone XProtect VMS', engine: 'shodan' },
      { id: 's-iot-33', query: '"Genetec" "Security Center"', description: 'Genetec VMS', engine: 'shodan' },
      // Smart Home IoT
      { id: 's-iot-34', query: '"SmartThings" OR "Samsung Hub"', description: 'Samsung SmartThings', engine: 'shodan' },
      { id: 's-iot-35', query: '"Home Assistant" port:8123', description: 'Home Assistant', engine: 'shodan' },
      { id: 's-iot-36', query: '"openHAB" port:8080', description: 'openHAB home automation', engine: 'shodan' },
      { id: 's-iot-37', query: '"Philips Hue" OR "hue bridge"', description: 'Philips Hue bridges', engine: 'shodan' },
      { id: 's-iot-38', query: '"Nest" thermostat OR camera', description: 'Google Nest devices', engine: 'shodan' },
      { id: 's-iot-39', query: '"Ring" doorbell OR camera', description: 'Ring doorbells/cameras', engine: 'shodan' },
      { id: 's-iot-40', query: '"ecobee" thermostat', description: 'Ecobee thermostats', engine: 'shodan' },
      { id: 's-iot-41', query: '"Wemo" OR "Belkin Wemo"', description: 'Belkin Wemo devices', engine: 'shodan' },
      { id: 's-iot-42', query: '"Tuya" OR "Smart Life"', description: 'Tuya IoT devices', engine: 'shodan' },
      { id: 's-iot-43', query: '"MQTT" port:1883', description: 'MQTT brokers (IoT)', engine: 'shodan' },
      { id: 's-iot-44', query: '"CoAP" port:5683', description: 'CoAP IoT protocol', engine: 'shodan' },
      // Printers & Office IoT
      { id: 's-iot-45', query: 'port:9100 "HP" OR "LaserJet"', description: 'HP printers', engine: 'shodan' },
      { id: 's-iot-46', query: 'port:9100 "Canon" OR "PIXMA"', description: 'Canon printers', engine: 'shodan' },
      { id: 's-iot-47', query: 'port:9100 "Epson"', description: 'Epson printers', engine: 'shodan' },
      { id: 's-iot-48', query: 'port:9100 "Brother"', description: 'Brother printers', engine: 'shodan' },
      { id: 's-iot-49', query: 'port:9100 "Xerox"', description: 'Xerox printers', engine: 'shodan' },
      { id: 's-iot-50', query: 'http.title:"Printer" "ready"', description: 'Web-enabled printers', engine: 'shodan' },
      { id: 's-iot-51', query: '"Konica Minolta" OR "bizhub"', description: 'Konica Minolta MFPs', engine: 'shodan' },
      { id: 's-iot-52', query: '"Ricoh" printer OR MFP', description: 'Ricoh printers', engine: 'shodan' },
      // Medical IoT
      { id: 's-iot-53', query: '"DICOM" port:104', description: 'DICOM medical imaging', engine: 'shodan' },
      { id: 's-iot-54', query: '"HL7" OR "Health Level"', description: 'HL7 medical systems', engine: 'shodan' },
      { id: 's-iot-55', query: '"PACS" medical OR imaging', description: 'Medical PACS systems', engine: 'shodan' },
      { id: 's-iot-56', query: '"GE Healthcare" OR "Carescape"', description: 'GE Healthcare devices', engine: 'shodan' },
      { id: 's-iot-57', query: '"Philips" "medical" OR "IntelliVue"', description: 'Philips medical', engine: 'shodan' },
      // Access Control & Security
      { id: 's-iot-58', query: '"HID" "access control"', description: 'HID access control', engine: 'shodan' },
      { id: 's-iot-59', query: '"Lenel" "OnGuard"', description: 'Lenel OnGuard access', engine: 'shodan' },
      { id: 's-iot-60', query: '"ZKTeco" OR "ZKAccess"', description: 'ZKTeco access control', engine: 'shodan' },
      { id: 's-iot-61', query: '"Paxton" "Net2"', description: 'Paxton Net2 access', engine: 'shodan' },
      { id: 's-iot-62', query: '"DSC" alarm OR "PowerSeries"', description: 'DSC alarm systems', engine: 'shodan' },
      { id: 's-iot-63', query: '"Honeywell" alarm OR "VISTA"', description: 'Honeywell alarms', engine: 'shodan' },
    ],
  },

  // ============================================
  // CATEGORY 6: Network Infrastructure
  // ============================================
  {
    id: 'shodan-network',
    label: 'Network Devices',
    description: 'Find routers, switches, firewalls, and network equipment',
    icon: '🔀',
    engine: 'shodan',
    templates: [
      { id: 's-net-1', query: 'org:"{company}" product:"Cisco"', description: 'Cisco devices', engine: 'shodan' },
      { id: 's-net-2', query: 'org:"{company}" product:"Juniper"', description: 'Juniper devices', engine: 'shodan' },
      { id: 's-net-3', query: 'org:"{company}" product:"MikroTik"', description: 'MikroTik routers', engine: 'shodan' },
      { id: 's-net-4', query: 'org:"{company}" product:"Netgear"', description: 'Netgear devices', engine: 'shodan' },
      { id: 's-net-5', query: 'org:"{company}" product:"Fortinet"', description: 'Fortinet firewalls', engine: 'shodan' },
      { id: 's-net-6', query: 'org:"{company}" product:"Palo Alto"', description: 'Palo Alto firewalls', engine: 'shodan' },
      { id: 's-net-7', query: 'org:"{company}" product:"SonicWall"', description: 'SonicWall firewalls', engine: 'shodan' },
      { id: 's-net-8', query: 'org:"{company}" port:161 "SNMP"', description: 'SNMP enabled devices', engine: 'shodan' },
      { id: 's-net-9', query: '"Cisco" "CISCO-IOS" -"FWSM"', description: 'Cisco IOS devices', engine: 'shodan' },
      { id: 's-net-10', query: 'org:"{company}" "ASUS" "router"', description: 'ASUS routers', engine: 'shodan' },
      { id: 's-net-11', query: 'org:"{company}" "TP-LINK"', description: 'TP-Link devices', engine: 'shodan' },
      { id: 's-net-12', query: '"Ubiquiti" "UniFi"', description: 'Ubiquiti UniFi devices', engine: 'shodan' },
      { id: 's-net-13', query: 'http.title:"RouterOS"', description: 'MikroTik RouterOS', engine: 'shodan' },
      { id: 's-net-14', query: 'org:"{company}" port:8291', description: 'MikroTik Winbox', engine: 'shodan' },
      // Additional Routers & Switches
      { id: 's-net-15', query: '"Aruba" "Networks"', description: 'Aruba Networks devices', engine: 'shodan' },
      { id: 's-net-16', query: '"Arista" "EOS"', description: 'Arista switches', engine: 'shodan' },
      { id: 's-net-17', query: '"Brocade" switch OR router', description: 'Brocade network devices', engine: 'shodan' },
      { id: 's-net-18', query: '"Extreme Networks"', description: 'Extreme Networks', engine: 'shodan' },
      { id: 's-net-19', query: '"Dell" "Networking" OR "PowerSwitch"', description: 'Dell networking', engine: 'shodan' },
      { id: 's-net-20', query: '"HPE" "Comware" OR "ProCurve"', description: 'HPE networking', engine: 'shodan' },
      { id: 's-net-21', query: '"Huawei" router OR switch', description: 'Huawei network devices', engine: 'shodan' },
      { id: 's-net-22', query: '"ZTE" router', description: 'ZTE routers', engine: 'shodan' },
      { id: 's-net-23', query: '"D-Link" router', description: 'D-Link routers', engine: 'shodan' },
      { id: 's-net-24', query: '"Linksys" router', description: 'Linksys routers', engine: 'shodan' },
      { id: 's-net-25', query: '"Belkin" router', description: 'Belkin routers', engine: 'shodan' },
      { id: 's-net-26', query: '"Synology" "Router"', description: 'Synology routers', engine: 'shodan' },
      { id: 's-net-27', query: '"pfSense" http.title', description: 'pfSense firewalls', engine: 'shodan' },
      { id: 's-net-28', query: '"OPNsense" http.title', description: 'OPNsense firewalls', engine: 'shodan' },
      // Firewalls & UTM
      { id: 's-net-29', query: '"Check Point" firewall', description: 'Check Point firewalls', engine: 'shodan' },
      { id: 's-net-30', query: '"WatchGuard" firewall', description: 'WatchGuard firewalls', engine: 'shodan' },
      { id: 's-net-31', query: '"Sophos" "XG" OR "UTM"', description: 'Sophos firewalls', engine: 'shodan' },
      { id: 's-net-32', query: '"Barracuda" firewall', description: 'Barracuda firewalls', engine: 'shodan' },
      { id: 's-net-33', query: '"Zyxel" firewall OR "USG"', description: 'Zyxel firewalls', engine: 'shodan' },
      { id: 's-net-34', query: '"Kerio" "Control"', description: 'Kerio Control', engine: 'shodan' },
      { id: 's-net-35', query: '"Untangle" firewall', description: 'Untangle NG Firewall', engine: 'shodan' },
      // VPN Appliances
      { id: 's-net-36', query: '"Cisco" "AnyConnect"', description: 'Cisco AnyConnect VPN', engine: 'shodan' },
      { id: 's-net-37', query: '"GlobalProtect" Palo Alto', description: 'Palo Alto GlobalProtect', engine: 'shodan' },
      { id: 's-net-38', query: '"Pulse Secure" VPN', description: 'Pulse Secure VPN', engine: 'shodan' },
      { id: 's-net-39', query: '"F5" "BIG-IP" VPN', description: 'F5 BIG-IP VPN', engine: 'shodan' },
      { id: 's-net-40', query: '"Citrix" "Gateway" OR "NetScaler"', description: 'Citrix ADC/Gateway', engine: 'shodan' },
      { id: 's-net-41', query: '"OpenVPN" port:1194', description: 'OpenVPN servers', engine: 'shodan' },
      { id: 's-net-42', query: '"WireGuard" port:51820', description: 'WireGuard VPN', engine: 'shodan' },
      // Load Balancers & ADC
      { id: 's-net-43', query: '"F5" "BIG-IP"', description: 'F5 BIG-IP', engine: 'shodan' },
      { id: 's-net-44', query: '"A10" "Thunder"', description: 'A10 Thunder ADC', engine: 'shodan' },
      { id: 's-net-45', query: '"Radware" "Alteon"', description: 'Radware Alteon', engine: 'shodan' },
      { id: 's-net-46', query: '"HAProxy" http.title', description: 'HAProxy load balancer', engine: 'shodan' },
      { id: 's-net-47', query: '"NGINX" "Plus"', description: 'NGINX Plus', engine: 'shodan' },
      // Wireless & Access Points
      { id: 's-net-48', query: '"Cisco" "WAP" OR "Aironet"', description: 'Cisco wireless APs', engine: 'shodan' },
      { id: 's-net-49', query: '"Ruckus" wireless', description: 'Ruckus wireless', engine: 'shodan' },
      { id: 's-net-50', query: '"Ubiquiti" "UAP" OR "UniFi AP"', description: 'Ubiquiti APs', engine: 'shodan' },
      { id: 's-net-51', query: '"Aerohive" OR "ExtremeCloud"', description: 'Aerohive/Extreme APs', engine: 'shodan' },
      { id: 's-net-52', query: '"Meraki" "MR" OR wireless', description: 'Cisco Meraki APs', engine: 'shodan' },
      { id: 's-net-53', query: '"Cambium" "cnPilot"', description: 'Cambium wireless', engine: 'shodan' },
      // Storage & NAS
      { id: 's-net-54', query: '"Synology" "DiskStation"', description: 'Synology NAS', engine: 'shodan' },
      { id: 's-net-55', query: '"QNAP" "NAS"', description: 'QNAP NAS', engine: 'shodan' },
      { id: 's-net-56', query: '"Western Digital" "My Cloud"', description: 'WD My Cloud NAS', engine: 'shodan' },
      { id: 's-net-57', query: '"Netgear" "ReadyNAS"', description: 'Netgear ReadyNAS', engine: 'shodan' },
      { id: 's-net-58', query: '"FreeNAS" OR "TrueNAS"', description: 'FreeNAS/TrueNAS', engine: 'shodan' },
      { id: 's-net-59', query: '"Dell" "EMC" "Isilon"', description: 'Dell EMC Isilon', engine: 'shodan' },
      { id: 's-net-60', query: '"NetApp" "ONTAP"', description: 'NetApp storage', engine: 'shodan' },
    ],
  },

  // ============================================
  // CATEGORY 7: Cloud & Virtualization
  // ============================================
  {
    id: 'shodan-cloud',
    label: 'Cloud Infrastructure',
    description: 'Find cloud services, virtualization, and containerization',
    icon: '☁️',
    engine: 'shodan',
    templates: [
      { id: 's-cloud-1', query: 'org:"{company}" product:"VMware"', description: 'VMware instances', engine: 'shodan' },
      { id: 's-cloud-2', query: 'org:"{company}" http.title:"vSphere"', description: 'VMware vSphere', engine: 'shodan' },
      { id: 's-cloud-3', query: 'org:"{company}" port:2375,2376', description: 'Docker API exposed', engine: 'shodan' },
      { id: 's-cloud-4', query: 'org:"{company}" product:"Kubernetes"', description: 'Kubernetes instances', engine: 'shodan' },
      { id: 's-cloud-5', query: 'org:"{company}" port:10250', description: 'Kubernetes kubelet', engine: 'shodan' },
      { id: 's-cloud-6', query: 'org:"{company}" port:6443', description: 'Kubernetes API', engine: 'shodan' },
      { id: 's-cloud-7', query: '"etcd" port:2379', description: 'etcd key-value store', engine: 'shodan' },
      { id: 's-cloud-8', query: 'org:"{company}" http.title:"Proxmox"', description: 'Proxmox VE', engine: 'shodan' },
      { id: 's-cloud-9', query: 'org:"{company}" http.title:"XenServer"', description: 'Citrix XenServer', engine: 'shodan' },
      { id: 's-cloud-10', query: 'org:"Amazon" net:{ipAddress}', description: 'AWS resources by IP', engine: 'shodan' },
      { id: 's-cloud-11', query: 'org:"Microsoft Azure" net:{ipAddress}', description: 'Azure resources by IP', engine: 'shodan' },
      { id: 's-cloud-12', query: 'org:"Google Cloud" net:{ipAddress}', description: 'GCP resources by IP', engine: 'shodan' },
      { id: 's-cloud-13', query: '"Docker" http.title:"Portainer"', description: 'Portainer Docker UI', engine: 'shodan' },
      { id: 's-cloud-14', query: 'http.title:"Rancher"', description: 'Rancher Kubernetes', engine: 'shodan' },
    ],
  },

  // ============================================
  // CATEGORY 8: Vulnerable Services
  // ============================================
  {
    id: 'shodan-vulns',
    label: 'Vulnerable Services',
    description: 'Find services with known vulnerabilities',
    icon: '⚠️',
    engine: 'shodan',
    templates: [
      { id: 's-vuln-1', query: 'vuln:{cveId}', description: 'Specific CVE search', engine: 'shodan' },
      { id: 's-vuln-2', query: 'vuln:CVE-2021-44228', description: 'Log4Shell vulnerable', engine: 'shodan' },
      { id: 's-vuln-3', query: 'vuln:CVE-2021-34473', description: 'ProxyShell vulnerable', engine: 'shodan' },
      { id: 's-vuln-4', query: 'vuln:CVE-2019-19781', description: 'Citrix ADC vulnerable', engine: 'shodan' },
      { id: 's-vuln-5', query: 'vuln:CVE-2020-0796', description: 'SMBGhost vulnerable', engine: 'shodan' },
      { id: 's-vuln-6', query: 'vuln:CVE-2017-0144', description: 'EternalBlue vulnerable', engine: 'shodan' },
      { id: 's-vuln-7', query: 'org:"{company}" vuln:*', description: 'Any vulnerability by org', engine: 'shodan' },
      { id: 's-vuln-8', query: '"SMB" port:445 os:"Windows"', description: 'Windows SMB exposed', engine: 'shodan' },
      { id: 's-vuln-9', query: 'product:"Apache" version:"2.4.49"', description: 'Apache path traversal', engine: 'shodan' },
      { id: 's-vuln-10', query: '"OpenSSL/1.0.1" OR "OpenSSL/1.0.2"', description: 'Old OpenSSL versions', engine: 'shodan' },
      { id: 's-vuln-11', query: 'product:"Microsoft Exchange"', description: 'Exchange servers', engine: 'shodan' },
      { id: 's-vuln-12', query: '"pulse secure" port:443', description: 'Pulse Secure VPN', engine: 'shodan' },
      { id: 's-vuln-13', query: '"Atlassian Confluence"', description: 'Confluence servers', engine: 'shodan' },
      { id: 's-vuln-14', query: '"SolarWinds"', description: 'SolarWinds products', engine: 'shodan' },
      { id: 's-vuln-15', query: 'http.title:"GitLab" port:80,443', description: 'GitLab instances', engine: 'shodan' },
    ],
  },
];

// Export all templates flattened
export const ALL_SHODAN_TEMPLATES = SHODAN_CATEGORIES.flatMap(cat => cat.templates);
