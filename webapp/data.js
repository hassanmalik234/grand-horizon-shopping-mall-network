// Auto-generated from network_manifest.json (GrandHorizon_ShoppingMall.pkt)
window.MALL_DATA = {
  "devices": [
    {
      "name": "R1-MALL-OFFICE",
      "type": "Router",
      "model": "1941",
      "zone": "backbone",
      "dept": "Core / Back-Office Routing",
      "vlan": "Trunks 10, 20 + P2P",
      "ip_display": "G0/0.10: .10.1 | G0/0.20: .20.1 | G0/1: .100.1",
      "mask": "255.255.255.192 (/26) & .252 (/30)",
      "gw": "OSPF Area 0 Router ID: 10.10.100.1",
      "dns": "N/A",
      "role": "ROAS Gateway for Admin (VLAN 10) & IT/Servers (VLAN 20), DHCP (ADMIN_POOL, IT_POOL), OSPF Area 0, ACL PROTECT_ADMIN (G0/0.10 out).",
      "x": 335,
      "y": 92,
      "connections": [
        "GigabitEthernet0/1 -> R2-MALL-FLOOR (GigabitEthernet0/1) [eCrossOver]",
        "GigabitEthernet0/0 -> SW1-ADMIN (GigabitEthernet0/1) [eStraightThrough]"
      ],
      "running_config": "version 15.1\nno service timestamps log datetime msec\nno service timestamps debug datetime msec\nservice password-encryption\nhostname R1-MALL-OFFICE\nenable secret 5 $1$mERr$vTbHul1N28cEp8lkLqr0f/\nno ip domain lookup\nip dhcp excluded-address 10.10.10.1 10.10.10.10\nip dhcp excluded-address 10.10.20.1 10.10.20.15\nip dhcp pool ADMIN_POOL\n network 10.10.10.0 255.255.255.192\n default-router 10.10.10.1\n dns-server 10.10.20.11\nip dhcp pool IT_POOL\n network 10.10.20.0 255.255.255.192\n default-router 10.10.20.1\n dns-server 10.10.20.11\ninterface GigabitEthernet0/0\n no ip address\n duplex auto\n speed auto\n no shutdown\ninterface GigabitEthernet0/0.10\n encapsulation dot1Q 10\n ip address 10.10.10.1 255.255.255.192\n ip access-group PROTECT_ADMIN out\ninterface GigabitEthernet0/0.20\n encapsulation dot1Q 20\n ip address 10.10.20.1 255.255.255.192\ninterface GigabitEthernet0/1\n ip address 10.10.100.1 255.255.255.252\n duplex auto\n speed auto\n no shutdown\nrouter ospf 1\n router-id 10.10.100.1\n log-adjacency-changes\n network 10.10.10.0 0.0.0.63 area 0\n network 10.10.20.0 0.0.0.63 area 0\n network 10.10.100.0 0.0.0.3 area 0\nip access-list extended PROTECT_ADMIN\n permit ip 10.10.20.0 0.0.0.63 10.10.10.0 0.0.0.63\n permit tcp any 10.10.10.0 0.0.0.63 established\n permit icmp any 10.10.10.0 0.0.0.63 echo-reply\n deny ip any 10.10.10.0 0.0.0.63\nline con 0\n password 7 082048430017\n login\nline aux 0\nline vty 0 4\n password 7 082048430017\n login\nend"
    },
    {
      "name": "R2-MALL-FLOOR",
      "type": "Router",
      "model": "1941",
      "zone": "backbone",
      "dept": "Core / Commercial Floor Routing",
      "vlan": "Trunks 30, 40, 50 + P2P",
      "ip_display": "G0/0.30: .30.1 | .40: .40.1 | .50: .50.1 | G0/1: .100.2",
      "mask": "/26 (VLAN 30/40), /25 (VLAN 50), /30 (P2P)",
      "gw": "OSPF Area 0 Router ID: 10.10.100.2",
      "dns": "N/A",
      "role": "ROAS Gateway for Retail (30), Food (40) & Guest Wi-Fi (50), DHCP (RETAIL, FOOD, GUEST_WIFI pools), OSPF Area 0, ACL GUEST_WIFI_ISOLATE (G0/0.50 in).",
      "x": 895,
      "y": 92,
      "connections": [
        "GigabitEthernet0/1 <-> R1-MALL-OFFICE (GigabitEthernet0/1) [eCrossOver]",
        "GigabitEthernet0/0 -> SW3-RETAIL (GigabitEthernet0/1) [eStraightThrough]"
      ],
      "running_config": "version 15.1\nno service timestamps log datetime msec\nno service timestamps debug datetime msec\nservice password-encryption\nhostname R2-MALL-FLOOR\nenable secret 5 $1$mERr$vTbHul1N28cEp8lkLqr0f/\nno ip domain lookup\nip dhcp excluded-address 10.10.30.1 10.10.30.10\nip dhcp excluded-address 10.10.40.1 10.10.40.10\nip dhcp excluded-address 10.10.50.1 10.10.50.10\nip dhcp pool RETAIL_POOL\n network 10.10.30.0 255.255.255.192\n default-router 10.10.30.1\n dns-server 10.10.20.11\nip dhcp pool FOOD_POOL\n network 10.10.40.0 255.255.255.192\n default-router 10.10.40.1\n dns-server 10.10.20.11\nip dhcp pool GUEST_WIFI_POOL\n network 10.10.50.0 255.255.255.128\n default-router 10.10.50.1\n dns-server 10.10.20.11\ninterface GigabitEthernet0/0\n no ip address\n duplex auto\n speed auto\n no shutdown\ninterface GigabitEthernet0/0.30\n encapsulation dot1Q 30\n ip address 10.10.30.1 255.255.255.192\ninterface GigabitEthernet0/0.40\n encapsulation dot1Q 40\n ip address 10.10.40.1 255.255.255.192\ninterface GigabitEthernet0/0.50\n encapsulation dot1Q 50\n ip address 10.10.50.1 255.255.255.128\n ip access-group GUEST_WIFI_ISOLATE in\ninterface GigabitEthernet0/1\n ip address 10.10.100.2 255.255.255.252\n duplex auto\n speed auto\n no shutdown\nrouter ospf 1\n router-id 10.10.100.2\n log-adjacency-changes\n network 10.10.30.0 0.0.0.63 area 0\n network 10.10.40.0 0.0.0.63 area 0\n network 10.10.50.0 0.0.0.127 area 0\n network 10.10.100.0 0.0.0.3 area 0\nip access-list extended GUEST_WIFI_ISOLATE\n permit udp 10.10.50.0 0.0.0.127 host 10.10.20.11 eq domain\n permit tcp 10.10.50.0 0.0.0.127 host 10.10.20.10 eq www\n permit icmp 10.10.50.0 0.0.0.127 host 10.10.20.10\n permit icmp 10.10.50.0 0.0.0.127 host 10.10.20.11\n deny ip 10.10.50.0 0.0.0.127 10.10.0.0 0.0.255.255\n permit ip any any\nline con 0\n password 7 082048430017\n login\nline aux 0\nline vty 0 4\n password 7 082048430017\n login\nend"
    },
    {
      "name": "SW1-ADMIN",
      "type": "Switch",
      "model": "2960-24TT",
      "zone": "admin",
      "dept": "Mall Administration",
      "vlan": "VLAN 10 (ADMIN) | Trunks G0/1-2",
      "ip_display": "10.10.10.2 (SVI Vlan10)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.10.1",
      "dns": "N/A",
      "role": "L2 Distribution/Access switch for 5 Admin PCs (Fa0/1-5, PortFast) + 802.1Q trunks to R1 and SW2.",
      "x": 140,
      "y": 232,
      "connections": [
        "GigabitEthernet0/1 <-> R1-MALL-OFFICE (GigabitEthernet0/0) [eStraightThrough]",
        "GigabitEthernet0/2 -> SW2-IT-SERVERS (GigabitEthernet0/1) [eCrossOver]",
        "FastEthernet0/1 -> ADMIN-PC1 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/2 -> ADMIN-PC2 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/3 -> ADMIN-PC3 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/4 -> ADMIN-PC4 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/5 -> ADMIN-PC5 (FastEthernet0) [eStraightThrough]"
      ],
      "running_config": "version 12.2\nno service timestamps log datetime msec\nno service timestamps debug datetime msec\nservice password-encryption\nhostname SW1-ADMIN\nenable secret 5 $1$mERr$vTbHul1N28cEp8lkLqr0f/\nspanning-tree mode rapid-pvst\nspanning-tree extend system-id\ninterface FastEthernet0/1\n switchport access vlan 10\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/2\n switchport access vlan 10\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/3\n switchport access vlan 10\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/4\n switchport access vlan 10\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/5\n switchport access vlan 10\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/6\ninterface FastEthernet0/7\ninterface FastEthernet0/8\ninterface FastEthernet0/9\ninterface FastEthernet0/10\ninterface FastEthernet0/11\ninterface FastEthernet0/12\ninterface FastEthernet0/13\ninterface FastEthernet0/14\ninterface FastEthernet0/15\ninterface FastEthernet0/16\ninterface FastEthernet0/17\ninterface FastEthernet0/18\ninterface FastEthernet0/19\ninterface FastEthernet0/20\ninterface FastEthernet0/21\ninterface FastEthernet0/22\ninterface FastEthernet0/23\ninterface FastEthernet0/24\ninterface GigabitEthernet0/1\n switchport mode trunk\ninterface GigabitEthernet0/2\n switchport mode trunk\ninterface Vlan1\n no ip address\n shutdown\ninterface Vlan10\n ip address 10.10.10.2 255.255.255.192\nip default-gateway 10.10.10.1\nline con 0\n password 7 082048430017\n login\nline vty 0 4\n password 7 082048430017\n login\nline vty 5 15\n password 7 082048430017\n login\nend"
    },
    {
      "name": "SW2-IT-SERVERS",
      "type": "Switch",
      "model": "2960-24TT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS) | Trunk G0/1",
      "ip_display": "10.10.20.2 (SVI Vlan20)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "N/A",
      "role": "L2 Access switch for Web & DNS Servers (Fa0/1-2) and 5 IT PCs (Fa0/3-7, PortFast) + trunk to SW1.",
      "x": 451,
      "y": 232,
      "connections": [
        "GigabitEthernet0/1 <-> SW1-ADMIN (GigabitEthernet0/2) [eCrossOver]",
        "FastEthernet0/1 -> MALL-WEB-SRV (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/2 -> MALL-DNS-SRV (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/3 -> IT-PC1 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/4 -> IT-PC2 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/5 -> IT-PC3 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/6 -> IT-PC4 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/7 -> IT-PC5 (FastEthernet0) [eStraightThrough]"
      ],
      "running_config": "version 12.2\nno service timestamps log datetime msec\nno service timestamps debug datetime msec\nservice password-encryption\nhostname SW2-IT-SERVERS\nenable secret 5 $1$mERr$vTbHul1N28cEp8lkLqr0f/\nspanning-tree mode rapid-pvst\nspanning-tree extend system-id\ninterface FastEthernet0/1\n switchport access vlan 20\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/2\n switchport access vlan 20\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/3\n switchport access vlan 20\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/4\n switchport access vlan 20\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/5\n switchport access vlan 20\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/6\n switchport access vlan 20\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/7\n switchport access vlan 20\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/8\ninterface FastEthernet0/9\ninterface FastEthernet0/10\ninterface FastEthernet0/11\ninterface FastEthernet0/12\ninterface FastEthernet0/13\ninterface FastEthernet0/14\ninterface FastEthernet0/15\ninterface FastEthernet0/16\ninterface FastEthernet0/17\ninterface FastEthernet0/18\ninterface FastEthernet0/19\ninterface FastEthernet0/20\ninterface FastEthernet0/21\ninterface FastEthernet0/22\ninterface FastEthernet0/23\ninterface FastEthernet0/24\ninterface GigabitEthernet0/1\n switchport mode trunk\ninterface GigabitEthernet0/2\ninterface Vlan1\n no ip address\n shutdown\ninterface Vlan20\n ip address 10.10.20.2 255.255.255.192\nip default-gateway 10.10.20.1\nline con 0\n password 7 082048430017\n login\nline vty 0 4\n password 7 082048430017\n login\nline vty 5 15\n password 7 082048430017\n login\nend"
    },
    {
      "name": "SW3-RETAIL",
      "type": "Switch",
      "model": "2960-24TT",
      "zone": "retail",
      "dept": "Retail Shops",
      "vlan": "VLAN 30 (RETAIL) | Trunks G0/1-2",
      "ip_display": "10.10.30.2 (SVI Vlan30)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.30.1",
      "dns": "N/A",
      "role": "L2 Distribution/Access switch for 4 Retail Shop PCs (Fa0/1-4, PortFast) + trunks to R2 and SW4.",
      "x": 741,
      "y": 232,
      "connections": [
        "GigabitEthernet0/1 <-> R2-MALL-FLOOR (GigabitEthernet0/0) [eStraightThrough]",
        "GigabitEthernet0/2 -> SW4-FOOD-WIFI (GigabitEthernet0/1) [eCrossOver]",
        "FastEthernet0/1 -> SHOP-PC1 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/2 -> SHOP-PC2 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/3 -> SHOP-PC3 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/4 -> SHOP-PC4 (FastEthernet0) [eStraightThrough]"
      ],
      "running_config": "version 12.2\nno service timestamps log datetime msec\nno service timestamps debug datetime msec\nservice password-encryption\nhostname SW3-RETAIL\nenable secret 5 $1$mERr$vTbHul1N28cEp8lkLqr0f/\nspanning-tree mode rapid-pvst\nspanning-tree extend system-id\ninterface FastEthernet0/1\n switchport access vlan 30\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/2\n switchport access vlan 30\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/3\n switchport access vlan 30\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/4\n switchport access vlan 30\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/5\ninterface FastEthernet0/6\ninterface FastEthernet0/7\ninterface FastEthernet0/8\ninterface FastEthernet0/9\ninterface FastEthernet0/10\ninterface FastEthernet0/11\ninterface FastEthernet0/12\ninterface FastEthernet0/13\ninterface FastEthernet0/14\ninterface FastEthernet0/15\ninterface FastEthernet0/16\ninterface FastEthernet0/17\ninterface FastEthernet0/18\ninterface FastEthernet0/19\ninterface FastEthernet0/20\ninterface FastEthernet0/21\ninterface FastEthernet0/22\ninterface FastEthernet0/23\ninterface FastEthernet0/24\ninterface GigabitEthernet0/1\n switchport mode trunk\ninterface GigabitEthernet0/2\n switchport mode trunk\ninterface Vlan1\n no ip address\n shutdown\ninterface Vlan30\n ip address 10.10.30.2 255.255.255.192\nip default-gateway 10.10.30.1\nline con 0\n password 7 082048430017\n login\nline vty 0 4\n password 7 082048430017\n login\nline vty 5 15\n password 7 082048430017\n login\nend"
    },
    {
      "name": "SW4-FOOD-WIFI",
      "type": "Switch",
      "model": "2960-24TT",
      "zone": "food",
      "dept": "Food Court & Guest Wi-Fi",
      "vlan": "VLAN 40 (Fa0/1-3) & VLAN 50 (Fa0/4)",
      "ip_display": "10.10.40.2 (SVI Vlan40)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.40.1",
      "dns": "N/A",
      "role": "L2 Access switch isolating Food Court PCs (VLAN 40) from Guest Wi-Fi AP (Fa0/4 in VLAN 50) + trunk to SW3.",
      "x": 1051,
      "y": 232,
      "connections": [
        "GigabitEthernet0/1 <-> SW3-RETAIL (GigabitEthernet0/2) [eCrossOver]",
        "FastEthernet0/1 -> FOOD-PC1 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/2 -> FOOD-PC2 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/3 -> FOOD-PC3 (FastEthernet0) [eStraightThrough]",
        "FastEthernet0/4 -> AP-GUEST-WIFI (Port 0) [eStraightThrough]"
      ],
      "running_config": "version 12.2\nno service timestamps log datetime msec\nno service timestamps debug datetime msec\nservice password-encryption\nhostname SW4-FOOD-WIFI\nenable secret 5 $1$mERr$vTbHul1N28cEp8lkLqr0f/\nspanning-tree mode rapid-pvst\nspanning-tree extend system-id\ninterface FastEthernet0/1\n switchport access vlan 40\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/2\n switchport access vlan 40\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/3\n switchport access vlan 40\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/4\n switchport access vlan 50\n switchport mode access\n spanning-tree portfast\ninterface FastEthernet0/5\ninterface FastEthernet0/6\ninterface FastEthernet0/7\ninterface FastEthernet0/8\ninterface FastEthernet0/9\ninterface FastEthernet0/10\ninterface FastEthernet0/11\ninterface FastEthernet0/12\ninterface FastEthernet0/13\ninterface FastEthernet0/14\ninterface FastEthernet0/15\ninterface FastEthernet0/16\ninterface FastEthernet0/17\ninterface FastEthernet0/18\ninterface FastEthernet0/19\ninterface FastEthernet0/20\ninterface FastEthernet0/21\ninterface FastEthernet0/22\ninterface FastEthernet0/23\ninterface FastEthernet0/24\ninterface GigabitEthernet0/1\n switchport mode trunk\ninterface GigabitEthernet0/2\ninterface Vlan1\n no ip address\n shutdown\ninterface Vlan40\n ip address 10.10.40.2 255.255.255.192\nip default-gateway 10.10.40.1\nline con 0\n password 7 082048430017\n login\nline vty 0 4\n password 7 082048430017\n login\nline vty 5 15\n password 7 082048430017\n login\nend"
    },
    {
      "name": "MALL-WEB-SRV",
      "type": "Server",
      "model": "Server-PT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS)",
      "ip_display": "10.10.20.10 (Static)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "role": "Official Mall HTTP Intranet Portal (port 80 enabled, DNS off). Accessible across all 5 VLANs.",
      "x": 340,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW2-IT-SERVERS (FastEthernet0/1) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "MALL-DNS-SRV",
      "type": "Server",
      "model": "Server-PT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS)",
      "ip_display": "10.10.20.11 (Static)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "role": "Mall DNS Server (UDP/53 enabled) with 3 A-records for www/portal/dns.grandhorizonmall.local.",
      "x": 451,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW2-IT-SERVERS (FastEthernet0/2) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "AP-GUEST-WIFI",
      "type": "AccessPoint",
      "model": "AccessPoint-PT-N",
      "zone": "guest",
      "dept": "Mall Guest Wi-Fi",
      "vlan": "VLAN 50 (GUEST_WIFI via SW4 Fa0/4)",
      "ip_display": "L2 Wireless Bridge (No IP)",
      "mask": "Bridged to 10.10.50.0/25",
      "gw": "10.10.50.1 (R2 G0/0.50)",
      "dns": "N/A",
      "role": "802.11n Access Point broadcasting open SSID 'GrandHorizon-Guest' into SW4 Fa0/4 (VLAN 50).",
      "x": 1182,
      "y": 345,
      "connections": [
        "Port 0 <-> SW4-FOOD-WIFI (FastEthernet0/4) [eStraightThrough]",
        "Port 1 (802.11n) -> GUEST-LAPTOP-1 (Wireless0) [Wireless]",
        "Port 1 (802.11n) -> GUEST-LAPTOP-2 (Wireless0) [Wireless]",
        "Port 1 (802.11n) -> GUEST-LAPTOP-3 (Wireless0) [Wireless]"
      ],
      "running_config": ""
    },
    {
      "name": "ADMIN-PC1",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "admin",
      "dept": "Mall Administration",
      "vlan": "VLAN 10 (ADMIN)",
      "ip_display": "10.10.10.11\u201362 (DHCP ADMIN_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.10.1",
      "dns": "10.10.20.11",
      "role": "Mall Administration workstation protected by PROTECT_ADMIN ACL.",
      "x": 58,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW1-ADMIN (FastEthernet0/1) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "ADMIN-PC2",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "admin",
      "dept": "Mall Administration",
      "vlan": "VLAN 10 (ADMIN)",
      "ip_display": "10.10.10.11\u201362 (DHCP ADMIN_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.10.1",
      "dns": "10.10.20.11",
      "role": "Mall Administration workstation protected by PROTECT_ADMIN ACL.",
      "x": 140,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW1-ADMIN (FastEthernet0/2) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "ADMIN-PC3",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "admin",
      "dept": "Mall Administration",
      "vlan": "VLAN 10 (ADMIN)",
      "ip_display": "10.10.10.11\u201362 (DHCP ADMIN_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.10.1",
      "dns": "10.10.20.11",
      "role": "Mall Administration workstation protected by PROTECT_ADMIN ACL.",
      "x": 222,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW1-ADMIN (FastEthernet0/3) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "ADMIN-PC4",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "admin",
      "dept": "Mall Administration",
      "vlan": "VLAN 10 (ADMIN)",
      "ip_display": "10.10.10.11\u201362 (DHCP ADMIN_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.10.1",
      "dns": "10.10.20.11",
      "role": "Mall Administration workstation protected by PROTECT_ADMIN ACL.",
      "x": 95,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW1-ADMIN (FastEthernet0/4) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "ADMIN-PC5",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "admin",
      "dept": "Mall Administration",
      "vlan": "VLAN 10 (ADMIN)",
      "ip_display": "10.10.10.11\u201362 (DHCP ADMIN_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.10.1",
      "dns": "10.10.20.11",
      "role": "Mall Administration workstation protected by PROTECT_ADMIN ACL.",
      "x": 185,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW1-ADMIN (FastEthernet0/5) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "IT-PC1",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS)",
      "ip_display": "10.10.20.16\u201362 (DHCP IT_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "role": "IT Administrator workstation permitted to manage servers, switches, and Admin PCs.",
      "x": 562,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW2-IT-SERVERS (FastEthernet0/3) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "IT-PC2",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS)",
      "ip_display": "10.10.20.16\u201362 (DHCP IT_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "role": "IT Administrator workstation permitted to manage servers, switches, and Admin PCs.",
      "x": 326,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW2-IT-SERVERS (FastEthernet0/4) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "IT-PC3",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS)",
      "ip_display": "10.10.20.16\u201362 (DHCP IT_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "role": "IT Administrator workstation permitted to manage servers, switches, and Admin PCs.",
      "x": 409,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW2-IT-SERVERS (FastEthernet0/5) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "IT-PC4",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS)",
      "ip_display": "10.10.20.16\u201362 (DHCP IT_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "role": "IT Administrator workstation permitted to manage servers, switches, and Admin PCs.",
      "x": 492,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW2-IT-SERVERS (FastEthernet0/6) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "IT-PC5",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "it",
      "dept": "IT & Server Room",
      "vlan": "VLAN 20 (IT_SERVERS)",
      "ip_display": "10.10.20.16\u201362 (DHCP IT_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "role": "IT Administrator workstation permitted to manage servers, switches, and Admin PCs.",
      "x": 575,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW2-IT-SERVERS (FastEthernet0/7) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "SHOP-PC1",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "retail",
      "dept": "Retail Shops",
      "vlan": "VLAN 30 (RETAIL)",
      "ip_display": "10.10.30.11\u201362 (DHCP RETAIL_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.30.1",
      "dns": "10.10.20.11",
      "role": "Retail shop POS/staff terminal; accesses Web/DNS & Food Court, blocked from Admin.",
      "x": 690,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW3-RETAIL (FastEthernet0/1) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "SHOP-PC2",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "retail",
      "dept": "Retail Shops",
      "vlan": "VLAN 30 (RETAIL)",
      "ip_display": "10.10.30.11\u201362 (DHCP RETAIL_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.30.1",
      "dns": "10.10.20.11",
      "role": "Retail shop POS/staff terminal; accesses Web/DNS & Food Court, blocked from Admin.",
      "x": 792,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW3-RETAIL (FastEthernet0/2) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "SHOP-PC3",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "retail",
      "dept": "Retail Shops",
      "vlan": "VLAN 30 (RETAIL)",
      "ip_display": "10.10.30.11\u201362 (DHCP RETAIL_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.30.1",
      "dns": "10.10.20.11",
      "role": "Retail shop POS/staff terminal; accesses Web/DNS & Food Court, blocked from Admin.",
      "x": 690,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW3-RETAIL (FastEthernet0/3) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "SHOP-PC4",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "retail",
      "dept": "Retail Shops",
      "vlan": "VLAN 30 (RETAIL)",
      "ip_display": "10.10.30.11\u201362 (DHCP RETAIL_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.30.1",
      "dns": "10.10.20.11",
      "role": "Retail shop POS/staff terminal; accesses Web/DNS & Food Court, blocked from Admin.",
      "x": 792,
      "y": 435,
      "connections": [
        "FastEthernet0 <-> SW3-RETAIL (FastEthernet0/4) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "FOOD-PC1",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "food",
      "dept": "Food Court",
      "vlan": "VLAN 40 (FOOD_COURT)",
      "ip_display": "10.10.40.11\u201362 (DHCP FOOD_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.40.1",
      "dns": "10.10.20.11",
      "role": "Food court POS/staff terminal; accesses Web/DNS & Retail, blocked from Admin.",
      "x": 908,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW4-FOOD-WIFI (FastEthernet0/1) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "FOOD-PC2",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "food",
      "dept": "Food Court",
      "vlan": "VLAN 40 (FOOD_COURT)",
      "ip_display": "10.10.40.11\u201362 (DHCP FOOD_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.40.1",
      "dns": "10.10.20.11",
      "role": "Food court POS/staff terminal; accesses Web/DNS & Retail, blocked from Admin.",
      "x": 994,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW4-FOOD-WIFI (FastEthernet0/2) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "FOOD-PC3",
      "type": "Pc",
      "model": "PC-PT",
      "zone": "food",
      "dept": "Food Court",
      "vlan": "VLAN 40 (FOOD_COURT)",
      "ip_display": "10.10.40.11\u201362 (DHCP FOOD_POOL)",
      "mask": "255.255.255.192 (/26)",
      "gw": "10.10.40.1",
      "dns": "10.10.20.11",
      "role": "Food court POS/staff terminal; accesses Web/DNS & Retail, blocked from Admin.",
      "x": 1080,
      "y": 345,
      "connections": [
        "FastEthernet0 <-> SW4-FOOD-WIFI (FastEthernet0/3) [eStraightThrough]"
      ],
      "running_config": ""
    },
    {
      "name": "GUEST-LAPTOP-1",
      "type": "Laptop",
      "model": "Laptop-PT",
      "zone": "guest",
      "dept": "Mall Guest Wi-Fi",
      "vlan": "VLAN 50 (GUEST_WIFI)",
      "ip_display": "10.10.50.11\u2013126 (DHCP GUEST_WIFI_POOL)",
      "mask": "255.255.255.128 (/25)",
      "gw": "10.10.50.1",
      "dns": "10.10.20.11",
      "role": "Visitor wireless laptop connected to SSID 'GrandHorizon-Guest'; allowed Web/DNS only, isolated from internal PCs.",
      "x": 926,
      "y": 435,
      "connections": [
        "Wireless0 <-> AP-GUEST-WIFI (Port 1 (802.11n)) [Wireless]"
      ],
      "running_config": ""
    },
    {
      "name": "GUEST-LAPTOP-2",
      "type": "Laptop",
      "model": "Laptop-PT",
      "zone": "guest",
      "dept": "Mall Guest Wi-Fi",
      "vlan": "VLAN 50 (GUEST_WIFI)",
      "ip_display": "10.10.50.11\u2013126 (DHCP GUEST_WIFI_POOL)",
      "mask": "255.255.255.128 (/25)",
      "gw": "10.10.50.1",
      "dns": "10.10.20.11",
      "role": "Visitor wireless laptop connected to SSID 'GrandHorizon-Guest'; allowed Web/DNS only, isolated from internal PCs.",
      "x": 1051,
      "y": 435,
      "connections": [
        "Wireless0 <-> AP-GUEST-WIFI (Port 1 (802.11n)) [Wireless]"
      ],
      "running_config": ""
    },
    {
      "name": "GUEST-LAPTOP-3",
      "type": "Laptop",
      "model": "Laptop-PT",
      "zone": "guest",
      "dept": "Mall Guest Wi-Fi",
      "vlan": "VLAN 50 (GUEST_WIFI)",
      "ip_display": "10.10.50.11\u2013126 (DHCP GUEST_WIFI_POOL)",
      "mask": "255.255.255.128 (/25)",
      "gw": "10.10.50.1",
      "dns": "10.10.20.11",
      "role": "Visitor wireless laptop connected to SSID 'GrandHorizon-Guest'; allowed Web/DNS only, isolated from internal PCs.",
      "x": 1176,
      "y": 435,
      "connections": [
        "Wireless0 <-> AP-GUEST-WIFI (Port 1 (802.11n)) [Wireless]"
      ],
      "running_config": ""
    }
  ],
  "links": [
    {
      "from": "R1-MALL-OFFICE",
      "from_port": "GigabitEthernet0/1",
      "to": "R2-MALL-FLOOR",
      "to_port": "GigabitEthernet0/1",
      "cable": "eCrossOver"
    },
    {
      "from": "R1-MALL-OFFICE",
      "from_port": "GigabitEthernet0/0",
      "to": "SW1-ADMIN",
      "to_port": "GigabitEthernet0/1",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW1-ADMIN",
      "from_port": "GigabitEthernet0/2",
      "to": "SW2-IT-SERVERS",
      "to_port": "GigabitEthernet0/1",
      "cable": "eCrossOver"
    },
    {
      "from": "R2-MALL-FLOOR",
      "from_port": "GigabitEthernet0/0",
      "to": "SW3-RETAIL",
      "to_port": "GigabitEthernet0/1",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW3-RETAIL",
      "from_port": "GigabitEthernet0/2",
      "to": "SW4-FOOD-WIFI",
      "to_port": "GigabitEthernet0/1",
      "cable": "eCrossOver"
    },
    {
      "from": "SW1-ADMIN",
      "from_port": "FastEthernet0/1",
      "to": "ADMIN-PC1",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW1-ADMIN",
      "from_port": "FastEthernet0/2",
      "to": "ADMIN-PC2",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW1-ADMIN",
      "from_port": "FastEthernet0/3",
      "to": "ADMIN-PC3",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW1-ADMIN",
      "from_port": "FastEthernet0/4",
      "to": "ADMIN-PC4",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW1-ADMIN",
      "from_port": "FastEthernet0/5",
      "to": "ADMIN-PC5",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW2-IT-SERVERS",
      "from_port": "FastEthernet0/1",
      "to": "MALL-WEB-SRV",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW2-IT-SERVERS",
      "from_port": "FastEthernet0/2",
      "to": "MALL-DNS-SRV",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW2-IT-SERVERS",
      "from_port": "FastEthernet0/3",
      "to": "IT-PC1",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW2-IT-SERVERS",
      "from_port": "FastEthernet0/4",
      "to": "IT-PC2",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW2-IT-SERVERS",
      "from_port": "FastEthernet0/5",
      "to": "IT-PC3",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW2-IT-SERVERS",
      "from_port": "FastEthernet0/6",
      "to": "IT-PC4",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW2-IT-SERVERS",
      "from_port": "FastEthernet0/7",
      "to": "IT-PC5",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW3-RETAIL",
      "from_port": "FastEthernet0/1",
      "to": "SHOP-PC1",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW3-RETAIL",
      "from_port": "FastEthernet0/2",
      "to": "SHOP-PC2",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW3-RETAIL",
      "from_port": "FastEthernet0/3",
      "to": "SHOP-PC3",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW3-RETAIL",
      "from_port": "FastEthernet0/4",
      "to": "SHOP-PC4",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW4-FOOD-WIFI",
      "from_port": "FastEthernet0/1",
      "to": "FOOD-PC1",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW4-FOOD-WIFI",
      "from_port": "FastEthernet0/2",
      "to": "FOOD-PC2",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW4-FOOD-WIFI",
      "from_port": "FastEthernet0/3",
      "to": "FOOD-PC3",
      "to_port": "FastEthernet0",
      "cable": "eStraightThrough"
    },
    {
      "from": "SW4-FOOD-WIFI",
      "from_port": "FastEthernet0/4",
      "to": "AP-GUEST-WIFI",
      "to_port": "Port 0",
      "cable": "eStraightThrough"
    },
    {
      "from": "AP-GUEST-WIFI",
      "from_port": "Port 1 (802.11n)",
      "to": "GUEST-LAPTOP-1",
      "to_port": "Wireless0",
      "cable": "Wireless"
    },
    {
      "from": "AP-GUEST-WIFI",
      "from_port": "Port 1 (802.11n)",
      "to": "GUEST-LAPTOP-2",
      "to_port": "Wireless0",
      "cable": "Wireless"
    },
    {
      "from": "AP-GUEST-WIFI",
      "from_port": "Port 1 (802.11n)",
      "to": "GUEST-LAPTOP-3",
      "to_port": "Wireless0",
      "cable": "Wireless"
    }
  ],
  "subnets": [
    {
      "dept": "Mall Administration",
      "vlan": "10",
      "cidr": "10.10.10.0/26",
      "mask": "255.255.255.192",
      "wildcard": "0.0.0.63",
      "hosts": "62",
      "gw": "10.10.10.1",
      "range": "10.10.10.2 \u2013 10.10.10.62",
      "router": "R1 G0/0.10"
    },
    {
      "dept": "IT & Server Room",
      "vlan": "20",
      "cidr": "10.10.20.0/26",
      "mask": "255.255.255.192",
      "wildcard": "0.0.0.63",
      "hosts": "62",
      "gw": "10.10.20.1",
      "range": "10.10.20.2 \u2013 10.10.20.62",
      "router": "R1 G0/0.20"
    },
    {
      "dept": "Retail Shops",
      "vlan": "30",
      "cidr": "10.10.30.0/26",
      "mask": "255.255.255.192",
      "wildcard": "0.0.0.63",
      "hosts": "62",
      "gw": "10.10.30.1",
      "range": "10.10.30.2 \u2013 10.10.30.62",
      "router": "R2 G0/0.30"
    },
    {
      "dept": "Food Court",
      "vlan": "40",
      "cidr": "10.10.40.0/26",
      "mask": "255.255.255.192",
      "wildcard": "0.0.0.63",
      "hosts": "62",
      "gw": "10.10.40.1",
      "range": "10.10.40.2 \u2013 10.10.40.62",
      "router": "R2 G0/0.40"
    },
    {
      "dept": "Mall Guest Wi-Fi",
      "vlan": "50",
      "cidr": "10.10.50.0/25",
      "mask": "255.255.255.128",
      "wildcard": "0.0.0.127",
      "hosts": "126",
      "gw": "10.10.50.1",
      "range": "10.10.50.2 \u2013 10.10.50.126",
      "router": "R2 G0/0.50"
    },
    {
      "dept": "R1 <-> R2 Backbone",
      "vlan": "P2P",
      "cidr": "10.10.100.0/30",
      "mask": "255.255.255.252",
      "wildcard": "0.0.0.3",
      "hosts": "2",
      "gw": ".100.1 / .100.2",
      "range": "10.10.100.1 \u2013 10.10.100.2",
      "router": "R1 G0/1 <-> R2 G0/1"
    }
  ],
  "dhcp_pools": [
    {
      "router": "R1-MALL-OFFICE",
      "pool": "ADMIN_POOL",
      "network": "10.10.10.0/26",
      "gw": "10.10.10.1",
      "dns": "10.10.20.11",
      "excluded": "10.10.10.1 \u2013 10.10.10.10"
    },
    {
      "router": "R1-MALL-OFFICE",
      "pool": "IT_POOL",
      "network": "10.10.20.0/26",
      "gw": "10.10.20.1",
      "dns": "10.10.20.11",
      "excluded": "10.10.20.1 \u2013 10.10.20.15"
    },
    {
      "router": "R2-MALL-FLOOR",
      "pool": "RETAIL_POOL",
      "network": "10.10.30.0/26",
      "gw": "10.10.30.1",
      "dns": "10.10.20.11",
      "excluded": "10.10.30.1 \u2013 10.10.30.10"
    },
    {
      "router": "R2-MALL-FLOOR",
      "pool": "FOOD_POOL",
      "network": "10.10.40.0/26",
      "gw": "10.10.40.1",
      "dns": "10.10.20.11",
      "excluded": "10.10.40.1 \u2013 10.10.40.10"
    },
    {
      "router": "R2-MALL-FLOOR",
      "pool": "GUEST_WIFI_POOL",
      "network": "10.10.50.0/25",
      "gw": "10.10.50.1",
      "dns": "10.10.20.11",
      "excluded": "10.10.50.1 \u2013 10.10.50.10"
    }
  ],
  "dns_records": [
    {
      "name": "www.grandhorizonmall.local",
      "ip": "10.10.20.10"
    },
    {
      "name": "portal.grandhorizonmall.local",
      "ip": "10.10.20.10"
    },
    {
      "name": "dns.grandhorizonmall.local",
      "ip": "10.10.20.11"
    }
  ],
  "acls": [
    {
      "name": "GUEST_WIFI_ISOLATE",
      "applied": "R2-MALL-FLOOR Gig0/0.50 IN",
      "goal": "Allows Guest Wi-Fi visitors to query DNS (10.10.20.11) and browse the Mall Web Portal (10.10.20.10), while blocking all access to internal Admin, IT, Retail, and Food Court PCs.",
      "rules": [
        "10 permit udp 10.10.50.0 0.0.0.127 host 10.10.20.11 eq domain",
        "20 permit tcp 10.10.50.0 0.0.0.127 host 10.10.20.10 eq www",
        "30 permit icmp 10.10.50.0 0.0.0.127 host 10.10.20.10",
        "40 permit icmp 10.10.50.0 0.0.0.127 host 10.10.20.11",
        "50 deny ip 10.10.50.0 0.0.0.127 10.10.0.0 0.0.255.255",
        "60 permit ip any any"
      ]
    },
    {
      "name": "PROTECT_ADMIN",
      "applied": "R1-MALL-OFFICE Gig0/0.10 OUT",
      "goal": "Allows IT Staff (VLAN 20) plus return TCP/ICMP replies into Admin (VLAN 10), while blocking Retail, Food Court, and Guests from initiating connections to Admin.",
      "rules": [
        "10 permit ip 10.10.20.0 0.0.0.63 10.10.10.0 0.0.0.63",
        "20 permit tcp any 10.10.10.0 0.0.0.63 established",
        "30 permit icmp any 10.10.10.0 0.0.0.63 echo-reply",
        "40 deny ip any 10.10.10.0 0.0.0.63"
      ]
    }
  ],
  "compliance": [
    {
      "req": "Routers",
      "min": "2",
      "ours": "2",
      "impl": "R1-MALL-OFFICE & R2-MALL-FLOOR (Cisco 1941)"
    },
    {
      "req": "Switches",
      "min": "4",
      "ours": "4",
      "impl": "SW1-ADMIN, SW2-IT-SERVERS, SW3-RETAIL, SW4-FOOD-WIFI (2960-24TT)"
    },
    {
      "req": "End Devices",
      "min": "20",
      "ours": "20",
      "impl": "17 Wired Desktop PCs + 3 Wireless Guest Laptops"
    },
    {
      "req": "Servers",
      "min": "2",
      "ours": "2",
      "impl": "MALL-WEB-SRV (HTTP 10.10.20.10) & MALL-DNS-SRV (DNS 10.10.20.11)"
    },
    {
      "req": "Departments / VLANs",
      "min": "4 / 4",
      "ours": "4 / 5",
      "impl": "Admin (10), IT (20), Retail (30), Food (40) + Guest Wi-Fi (50)"
    },
    {
      "req": "Wireless Network",
      "min": "1",
      "ours": "1",
      "impl": "AP-GUEST-WIFI (SSID: GrandHorizon-Guest on VLAN 50)"
    },
    {
      "req": "Routing & ACL Security",
      "min": "Required",
      "ours": "OSPF + 2 ACLs",
      "impl": "OSPF Area 0 + GUEST_WIFI_ISOLATE + PROTECT_ADMIN"
    }
  ],
  "tests": [
    {
      "id": "Test 1",
      "case": "Same-VLAN Switching (ADMIN-PC1 -> ADMIN-PC2)",
      "protocol": "ICMP Ping (L2)",
      "result": "PASSED (0% Loss)"
    },
    {
      "id": "Test 2",
      "case": "Same-Router Inter-VLAN ROAS (SHOP-PC1 -> FOOD-PC1)",
      "protocol": "ICMP Ping (L3 ROAS)",
      "result": "PASSED (0% Loss)"
    },
    {
      "id": "Test 3",
      "case": "Cross-Router OSPF Routing (IT-PC1 -> SHOP-PC1)",
      "protocol": "ICMP Ping + tracert (3 hops)",
      "result": "PASSED (TTL=126)"
    },
    {
      "id": "Test 4",
      "case": "Dynamic DHCP Address Assignment (All 20 Clients)",
      "protocol": "DHCP DORA",
      "result": "PASSED (20/20 Leases)"
    },
    {
      "id": "Test 5",
      "case": "Internal DNS Name Resolution (nslookup www.grandhorizonmall.local)",
      "protocol": "DNS (UDP/53)",
      "result": "PASSED -> 10.10.20.10"
    },
    {
      "id": "Test 6",
      "case": "Mall Intranet Portal (www & portal.grandhorizonmall.local)",
      "protocol": "HTTP (TCP/80)",
      "result": "PASSED (Portal Loaded)"
    },
    {
      "id": "Test 7a",
      "case": "ACL Permits: Guest -> Web/DNS | IT -> Admin | Admin -> Retail",
      "protocol": "ICMP / TCP / UDP",
      "result": "PASSED (Allowed + Matches)"
    },
    {
      "id": "Test 7b",
      "case": "ACL Blocks: Guest -> Internal PCs | Retail/Food -> Admin",
      "protocol": "ICMP / TCP",
      "result": "PASSED (Denied Unreachable)"
    },
    {
      "id": "Test 8",
      "case": "OSPF Adjacency & Route Table (show ip ospf neighbor / route)",
      "protocol": "OSPF Area 0",
      "result": "PASSED (FULL State, All Routes)"
    }
  ]
};
