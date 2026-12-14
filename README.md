# Grand Horizon Shopping Mall Network

## Overview
A clean, standards-compliant enterprise shopping mall network designed and implemented in **Cisco Packet Tracer 9.0.1**. The topology connects **4 core departments** (**Mall Administration**, **IT & Server Room**, **Retail Shops**, and **Food Court**) along with a **Mall Guest Wi-Fi** wireless zone using **29 active devices**.

## Project Structure
- [GrandHorizon_ShoppingMall.pkt](GrandHorizon_ShoppingMall.pkt) — Complete Cisco Packet Tracer 9.0.1 network simulation file (`29` active devices, `25` wired cables + `3` wireless links).
- [GrandHorizon_ShoppingMall_Presentation.pptx](GrandHorizon_ShoppingMall_Presentation.pptx) — Concise project presentation slides covering topology, VLSM addressing, VLANs, OSPF routing, services, ACL security, and testing.
- [GrandHorizon_ShoppingMall_Report.docx](GrandHorizon_ShoppingMall_Report.docx) — Complete project documentation report with design requirements, topology, IP addressing, configurations, security rules, and verification results.
- [webapp/index.html](webapp/index.html) — Interactive offline presentation web app displaying the 29-device SVG topology, device inspector, VLSM/VLAN plan, IOS CLI configs, live ACL packet simulator, and compliance verification.

## Network Architecture & Addressing

### Core Hardware (29 Active Devices)
- **Routers (2)**: `R1-MALL-OFFICE` and `R2-MALL-FLOOR` (Cisco 1941, interconnected via OSPF Process 1 Area 0 on `10.10.100.0/30`)
- **Switches (4)**: `SW1-ADMIN`, `SW2-IT-SERVERS`, `SW3-RETAIL`, and `SW4-FOOD-WIFI` (Cisco 2960-24TT)
- **Servers (2)**: `MALL-WEB-SRV` (`10.10.20.10`, HTTP) and `MALL-DNS-SRV` (`10.10.20.11`, DNS)
- **Wireless Access Point (1)**: `AP-GUEST-WIFI` (SSID: `GrandHorizon-Guest`, VLAN 50)
- **End Devices (20)**: `17` wired PCs (`ADMIN-PC1..5`, `IT-PC1..5`, `SHOP-PC1..4`, `FOOD-PC1..3`) and `3` wireless laptops (`GUEST-LAPTOP-1..3`)

### VLSM Subnets & VLANs
| Department | VLAN | Network / CIDR | Subnet Mask | Gateway |
| :--- | :---: | :--- | :--- | :--- |
| Mall Administration | 10 | `10.10.10.0/26` | `255.255.255.192` | `10.10.10.1` |
| IT & Server Room | 20 | `10.10.20.0/26` | `255.255.255.192` | `10.10.20.1` |
| Retail Shops | 30 | `10.10.30.0/26` | `255.255.255.192` | `10.10.30.1` |
| Food Court | 40 | `10.10.40.0/26` | `255.255.255.192` | `10.10.40.1` |
| Mall Guest Wi-Fi | 50 | `10.10.50.0/25` | `255.255.255.128` | `10.10.50.1` |
| Router P2P Backbone | — | `10.10.100.0/30` | `255.255.255.252` | `.1` / `.2` |

### Services & Security ACLs
- **Services**: Router-based DHCP pools for all 5 VLANs, internal DNS (`www.grandhorizonmall.local` -> `10.10.20.10`), and HTTP mall intranet portal.
- **Security Rules**:
  - `GUEST_WIFI_ISOLATE` (`R2 G0/0.50 in`): Permits Guest Wi-Fi visitors to query DNS (`10.10.20.11`) and open the Mall Web Portal (`10.10.20.10`) while blocking access to internal PCs.
  - `PROTECT_ADMIN` (`R1 G0/0.10 out`): Permits IT Staff (`10.10.20.0/26`) and return reply traffic into Admin (`10.10.10.0/26`) while blocking Retail, Food Court, and Guest users from initiating connections to Admin terminals.

## Usage
1. Open [GrandHorizon_ShoppingMall.pkt](GrandHorizon_ShoppingMall.pkt) in **Cisco Packet Tracer 9.0.1** (or newer).
2. Wait ~30 seconds (or press Fast Forward Time) for Spanning Tree trunks and wireless laptops to link up.
3. Verify DHCP (`ipconfig`), DNS (`nslookup www.grandhorizonmall.local`), HTTP web browsing, cross-VLAN `ping`, and ACL isolation rules.
4. Cisco IOS console/enable/VTY password across routers and switches: `admin`.
