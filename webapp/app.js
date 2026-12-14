(function () {
  const DATA = window.MALL_DATA;
  if (!DATA) return;

  const devMap = {};
  DATA.devices.forEach((d) => {
    devMap[d.name] = d;
  });

  const ZONE_STYLE = {
    backbone: { bg: "#e0f2fe", stroke: "#0284c7", title: "BACKBONE ROUTING (OSPF AREA 0) | 10.10.100.0/30" },
    admin:    { bg: "#fffbeb", stroke: "#d97706", title: "DEPT 1: ADMIN (VLAN 10) | 10.10.10.0/26" },
    it:       { bg: "#eef2ff", stroke: "#4f46e5", title: "DEPT 2: IT & SERVERS (VLAN 20) | 10.10.20.0/26" },
    retail:   { bg: "#fdf2f8", stroke: "#db2777", title: "DEPT 3: RETAIL (VLAN 30) | 10.10.30.0/26" },
    food:     { bg: "#ecfdf5", stroke: "#059669", title: "DEPT 4: FOOD COURT (VLAN 40) & GUEST WI-FI (VLAN 50)" },
    guest:    { bg: "#ecfdf5", stroke: "#059669", title: "" },
  };

  // -------------------------------------------------------------------------
  // 1. TAB NAVIGATION
  // -------------------------------------------------------------------------
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
    });
  });

  // -------------------------------------------------------------------------
  // 2. INTERACTIVE SVG TOPOLOGY & DEVICE INSPECTOR
  // -------------------------------------------------------------------------
  function renderTopologySVG() {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 1260 490");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Grand Horizon Shopping Mall Topology");

    const zones = [
      { x: 16, y: 16, w: 1228, h: 126, fill: "#e0f2fe", stroke: "#0284c7", lbl: "BACKBONE ROUTING (OSPF AREA 0)  |  R1 G0/1 (.100.1) <--- Cross-Over ---> R2 G0/1 (.100.2)  |  Password: admin" },
      { x: 16, y: 156, w: 248, h: 318, fill: "#fffbeb", stroke: "#d97706", lbl: "DEPT 1: ADMIN (VLAN 10)\n10.10.10.0/26 | GW: .10.1" },
      { x: 278, y: 156, w: 346, h: 318, fill: "#eef2ff", stroke: "#4f46e5", lbl: "DEPT 2: IT & SERVERS (VLAN 20)\n10.10.20.0/26 | Web .10 | DNS .11" },
      { x: 638, y: 156, w: 206, h: 318, fill: "#fdf2f8", stroke: "#db2777", lbl: "DEPT 3: RETAIL (VLAN 30)\n10.10.30.0/26 | GW: .30.1" },
      { x: 858, y: 156, w: 386, h: 318, fill: "#ecfdf5", stroke: "#059669", lbl: "DEPT 4: FOOD (VLAN 40) & WI-FI (VLAN 50)\n.40.1 (/26) & .50.1 (/25) | GrandHorizon-Guest" },
    ];

    zones.forEach((z) => {
      const r = document.createElementNS(svgNS, "rect");
      r.setAttribute("x", z.x);
      r.setAttribute("y", z.y);
      r.setAttribute("width", z.w);
      r.setAttribute("height", z.h);
      r.setAttribute("rx", "8");
      r.setAttribute("fill", z.fill);
      r.setAttribute("stroke", z.stroke);
      r.setAttribute("stroke-width", "1.5");
      svg.appendChild(r);

      const lines = z.lbl.split("\n");
      lines.forEach((ln, idx) => {
        const t = document.createElementNS(svgNS, "text");
        t.setAttribute("x", z.x + 12);
        t.setAttribute("y", z.y + 20 + idx * 14);
        t.setAttribute("font-size", idx === 0 ? "11" : "10");
        t.setAttribute("font-weight", idx === 0 ? "700" : "600");
        t.setAttribute("fill", "#111827");
        t.textContent = ln;
        svg.appendChild(t);
      });
    });

    // Draw cables first so nodes render cleanly on top
    DATA.links.forEach((lk) => {
      const a = devMap[lk.from];
      const b = devMap[lk.to];
      if (!a || !b) return;
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", a.x);
      line.setAttribute("y1", a.y);
      line.setAttribute("x2", b.x);
      line.setAttribute("y2", b.y);
      if (lk.cable === "Wireless") {
        line.setAttribute("stroke", "#059669");
        line.setAttribute("stroke-width", "1.8");
        line.setAttribute("stroke-dasharray", "3,4");
      } else if (lk.cable === "eCrossOver") {
        line.setAttribute("stroke", "#334155");
        line.setAttribute("stroke-width", "2");
        line.setAttribute("stroke-dasharray", "6,4");
      } else {
        line.setAttribute("stroke", "#475569");
        line.setAttribute("stroke-width", "1.6");
      }
      svg.appendChild(line);
    });

    // ACL badges near R1 and R2
    const aclNotes = [
      { x: 235, y: 124, txt: "ACL: PROTECT_ADMIN (G0/0.10 out)" },
      { x: 785, y: 124, txt: "ACL: GUEST_WIFI_ISOLATE (G0/0.50 in)" },
    ];
    aclNotes.forEach((an) => {
      const bg = document.createElementNS(svgNS, "rect");
      bg.setAttribute("x", an.x);
      bg.setAttribute("y", an.y - 11);
      bg.setAttribute("width", "195");
      bg.setAttribute("height", "16");
      bg.setAttribute("rx", "3");
      bg.setAttribute("fill", "#ffffff");
      bg.setAttribute("stroke", "#0284c7");
      bg.setAttribute("stroke-width", "0.9");
      svg.appendChild(bg);

      const t = document.createElementNS(svgNS, "text");
      t.setAttribute("x", an.x + 97);
      t.setAttribute("y", an.y);
      t.setAttribute("text-anchor", "middle");
      t.setAttribute("font-size", "9.5");
      t.setAttribute("font-weight", "600");
      t.setAttribute("fill", "#0369a1");
      t.textContent = an.txt;
      svg.appendChild(t);
    });

    // Draw device nodes
    DATA.devices.forEach((d) => {
      const g = document.createElementNS(svgNS, "g");
      g.setAttribute("class", "dev-node");
      g.dataset.device = d.name;

      const isNet = d.type === "Router" || d.type === "Switch";
      const isSrv = d.type === "Server" || d.type === "AccessPoint";
      const w = d.type === "Router" ? 114 : d.type === "Switch" ? 110 : isSrv ? 94 : d.type === "Laptop" ? 88 : 74;
      const h = isNet ? 34 : 30;

      const strokeColor = ZONE_STYLE[d.zone]?.stroke || "#334155";
      const fillColor = d.type === "Router" ? "#bae6fd" : d.type === "Switch" ? "#e2e8f0" : d.type === "Server" ? "#e0e7ff" : "#ffffff";

      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("class", "node-box");
      rect.setAttribute("x", d.x - w / 2);
      rect.setAttribute("y", d.y - h / 2);
      rect.setAttribute("width", w);
      rect.setAttribute("height", h);
      rect.setAttribute("rx", d.type === "Router" ? "14" : "5");
      rect.setAttribute("fill", fillColor);
      rect.setAttribute("stroke", strokeColor);
      rect.setAttribute("stroke-width", "1.6");
      g.appendChild(rect);

      const tagText = document.createElementNS(svgNS, "text");
      tagText.setAttribute("x", d.x);
      tagText.setAttribute("y", d.y - 2);
      tagText.setAttribute("text-anchor", "middle");
      tagText.setAttribute("font-size", "9.2");
      tagText.setAttribute("font-weight", "700");
      tagText.setAttribute("fill", "#0f172a");
      tagText.textContent = d.name;
      g.appendChild(tagText);

      const subText = document.createElementNS(svgNS, "text");
      subText.setAttribute("x", d.x);
      subText.setAttribute("y", d.y + 10);
      subText.setAttribute("text-anchor", "middle");
      subText.setAttribute("font-size", "8.2");
      subText.setAttribute("fill", "#475569");
      if (d.type === "Router") subText.textContent = "Cisco 1941";
      else if (d.type === "Switch") subText.textContent = d.ip_display.split(" ")[0];
      else if (d.name === "MALL-WEB-SRV") subText.textContent = ".20.10 (HTTP)";
      else if (d.name === "MALL-DNS-SRV") subText.textContent = ".20.11 (DNS)";
      else if (d.type === "AccessPoint") subText.textContent = "VLAN 50 AP";
      else if (d.type === "Laptop") subText.textContent = "Wi-Fi DHCP";
      else subText.textContent = "DHCP";
      g.appendChild(subText);

      g.addEventListener("click", () => selectDevice(d.name));
      svg.appendChild(g);
    });

    const container = document.getElementById("svgContainer");
    container.innerHTML = "";
    container.appendChild(svg);
  }

  function selectDevice(name) {
    const d = devMap[name];
    if (!d) return;

    document.querySelectorAll(".dev-node").forEach((n) => {
      n.classList.toggle("selected", n.dataset.device === name);
    });

    const body = document.getElementById("inspectorBody");
    const connsHtml = d.connections.map((c) => `<li>${c}</li>`).join("");
    const cliHtml = d.running_config
      ? `<div style="margin-top:10px;"><strong style="font-size:0.84rem;">IOS Running Config:</strong><pre class="cli-box" style="margin-top:5px;max-height:220px;">${escapeHtml(d.running_config)}</pre></div>`
      : "";

    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <h3 style="font-size:1.05rem;font-weight:700;color:#0f172a;">${d.name}</h3>
        <span class="badge badge-vlan">${d.type} (${d.model || d.type})</span>
      </div>
      <p style="font-size:0.84rem;color:#374151;margin-top:6px;">${d.role}</p>
      <div class="inspector-kv">
        <div class="inspector-k">Department</div><div class="inspector-v">${d.dept}</div>
        <div class="inspector-k">VLAN</div><div class="inspector-v">${d.vlan}</div>
        <div class="inspector-k">IP / Mode</div><div class="inspector-v mono">${d.ip_display}</div>
        <div class="inspector-k">Subnet Mask</div><div class="inspector-v mono">${d.mask}</div>
        <div class="inspector-k">Gateway</div><div class="inspector-v mono">${d.gw}</div>
        <div class="inspector-k">DNS Server</div><div class="inspector-v mono">${d.dns}</div>
      </div>
      <div style="margin-top:10px;">
        <strong style="font-size:0.84rem;">Physical / Wireless Connections (${d.connections.length}):</strong>
        <ul class="conn-list">${connsHtml}</ul>
      </div>
      ${cliHtml}
    `;
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // -------------------------------------------------------------------------
  // 3. TAB 2: SUBNETS & 29-DEVICE FILTERABLE TABLE
  // -------------------------------------------------------------------------
  function renderAddressingTab() {
    const sb = document.getElementById("subnetTableBody");
    sb.innerHTML = DATA.subnets
      .map(
        (s) => `
      <tr>
        <td><strong>${s.dept}</strong></td>
        <td><span class="badge badge-vlan">${s.vlan}</span></td>
        <td class="mono">${s.cidr}</td>
        <td class="mono">${s.mask}</td>
        <td class="mono">${s.wildcard}</td>
        <td>${s.hosts}</td>
        <td class="mono">${s.gw}</td>
        <td class="mono">${s.range}</td>
        <td>${s.router}</td>
      </tr>`
      )
      .join("");

    let currentZone = "all";
    let currentQuery = "";

    function updateDeviceTable() {
      const tb = document.getElementById("deviceTableBody");
      const filtered = DATA.devices.filter((d) => {
        const zOk = currentZone === "all" || d.zone === currentZone;
        const text = `${d.name} ${d.type} ${d.vlan} ${d.ip_display} ${d.connections.join(" ")}`.toLowerCase();
        const qOk = !currentQuery || text.includes(currentQuery);
        return zOk && qOk;
      });

      tb.innerHTML = filtered
        .map(
          (d) => `
        <tr>
          <td><strong>${d.name}</strong></td>
          <td>${d.type} (${d.model || d.type})</td>
          <td>${d.vlan}</td>
          <td class="mono">${d.ip_display}</td>
          <td class="mono">${d.gw}</td>
          <td class="mono">${d.connections.join("<br>")}</td>
        </tr>`
        )
        .join("");
    }

    document.querySelectorAll("#zoneFilters .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentZone = btn.dataset.zone;
        document.querySelectorAll("#zoneFilters .pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
        updateDeviceTable();
      });
    });

    document.getElementById("deviceSearch").addEventListener("input", (e) => {
      currentQuery = e.target.value.trim().toLowerCase();
      updateDeviceTable();
    });

    updateDeviceTable();
  }

  // -------------------------------------------------------------------------
  // 4. TAB 3: SERVICES, ACL CARDS & CLI VIEWER
  // -------------------------------------------------------------------------
  function renderServicesTab() {
    document.getElementById("dhcpTableBody").innerHTML = DATA.dhcp_pools
      .map(
        (p) => `
      <tr>
        <td><strong>${p.router}</strong></td>
        <td class="mono">${p.pool}</td>
        <td class="mono">${p.network}</td>
        <td class="mono">${p.excluded}</td>
      </tr>`
      )
      .join("");

    document.getElementById("dnsTableBody").innerHTML = DATA.dns_records
      .map((r) => {
        const role = r.ip === "10.10.20.10" ? "MALL-WEB-SRV (HTTP Portal)" : "MALL-DNS-SRV (DNS Server)";
        return `
        <tr>
          <td class="mono">${r.name}</td>
          <td class="mono">${r.ip}</td>
          <td>${role}</td>
        </tr>`;
      })
      .join("");

    document.getElementById("aclCardsContainer").innerHTML = DATA.acls
      .map(
        (a) => `
      <div class="card">
        <div class="card-title">
          <span>Extended ACL: ${a.name}</span>
          <span class="badge badge-vlan">${a.applied}</span>
        </div>
        <p class="card-sub">${a.goal}</p>
        <pre class="cli-box" style="max-height:185px;">${a.rules.join("\n")}</pre>
      </div>`
      )
      .join("");

    const cliViewer = document.getElementById("cliViewer");
    function loadCli(devName) {
      cliViewer.textContent = devMap[devName]?.running_config || "";
    }

    document.querySelectorAll("#cliSelector .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#cliSelector .pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
        loadCli(btn.dataset.cli);
      });
    });

    document.getElementById("copyCliBtn").addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(cliViewer.textContent);
        const btn = document.getElementById("copyCliBtn");
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = "Copy Config"; }, 1400);
      }
    });

    loadCli("R1-MALL-OFFICE");
  }

  // -------------------------------------------------------------------------
  // 5. TAB 4: LIVE PACKET & ACL POLICY SIMULATOR
  // -------------------------------------------------------------------------
  function renderSimulatorTab() {
    const endpoints = DATA.devices.filter((d) => ["Pc", "Laptop", "Server"].includes(d.type));
    const srcSel = document.getElementById("simSrc");
    const dstSel = document.getElementById("simDst");

    const optsHtml = endpoints.map((d) => `<option value="${d.name}">${d.name} (${d.vlan})</option>`).join("");
    srcSel.innerHTML = optsHtml;
    dstSel.innerHTML = optsHtml;

    srcSel.value = "GUEST-LAPTOP-1";
    dstSel.value = "MALL-WEB-SRV";

    function vlanOf(dev) {
      if (dev.name.startsWith("ADMIN-")) return 10;
      if (dev.name.startsWith("IT-") || dev.type === "Server") return 20;
      if (dev.name.startsWith("SHOP-")) return 30;
      if (dev.name.startsWith("FOOD-")) return 40;
      return 50;
    }

    function switchOf(dev) {
      const v = vlanOf(dev);
      if (v === 10) return "SW1-ADMIN";
      if (v === 20) return "SW2-IT-SERVERS";
      if (v === 30) return "SW3-RETAIL";
      return "SW4-FOOD-WIFI";
    }

    function runSim() {
      const src = devMap[srcSel.value];
      const dst = devMap[dstSel.value];
      const proto = document.getElementById("simProto").value;
      const out = document.getElementById("simOutput");

      if (!src || !dst) return;
      if (src.name === dst.name) {
        out.innerHTML = `<div class="verdict-box allow"><strong>ALLOWED (Loopback / Local Host)</strong> — Source and destination are the same device (${src.name}).</div>`;
        return;
      }

      const vSrc = vlanOf(src);
      const vDst = vlanOf(dst);
      const swSrc = switchOf(src);
      const swDst = switchOf(dst);

      // Same VLAN -> pure Layer 2 switching
      if (vSrc === vDst) {
        const hops = swSrc === swDst ? [src.name, swSrc, dst.name] : [src.name, swSrc, swDst, dst.name];
        out.innerHTML = `
          <div class="verdict-box allow">
            <div><span class="badge badge-pass">ALLOWED — SAME-VLAN LAYER 2</span></div>
            <p style="margin-top:6px;font-size:0.88rem;">Both devices are inside <strong>VLAN ${vSrc}</strong>. ${swSrc} switches the Ethernet frame directly at Layer 2 without needing a router.</p>
            <div class="hop-chain">${hops.map((h) => `<span class="hop-chip">${h}</span>`).join('<span class="hop-arrow">&rarr;</span>')}</div>
          </div>`;
        return;
      }

      // Check ACL #1: GUEST_WIFI_ISOLATE on R2 G0/0.50 IN
      if (vSrc === 50) {
        let allowed = false;
        let reason = "";
        if (dst.name === "MALL-DNS-SRV" && (proto === "DNS" || proto === "ICMP")) {
          allowed = true;
          reason = `Matched Rule 10/40 in GUEST_WIFI_ISOLATE on R2 G0/0.50 IN (${proto} to 10.10.20.11 permitted).`;
        } else if (dst.name === "MALL-WEB-SRV" && (proto === "HTTP" || proto === "ICMP")) {
          allowed = true;
          reason = `Matched Rule 20/30 in GUEST_WIFI_ISOLATE on R2 G0/0.50 IN (${proto} to 10.10.20.10 permitted).`;
        } else {
          allowed = false;
          reason = `Matched Rule 50 in GUEST_WIFI_ISOLATE on R2 Gig0/0.50 IN: "deny ip 10.10.50.0 0.0.0.127 10.10.0.0 0.0.255.255". Reply from 10.10.50.1: Destination host unreachable.`;
        }

        if (!allowed) {
          const hops = [src.name, "AP-GUEST-WIFI", "SW4-FOOD-WIFI", "SW3-RETAIL", "R2-MALL-FLOOR (DROPPED AT G0/0.50 IN)"];
          out.innerHTML = `
            <div class="verdict-box deny">
              <div><span class="badge badge-block">BLOCKED BY ACL: GUEST_WIFI_ISOLATE</span></div>
              <p style="margin-top:6px;font-size:0.88rem;">${reason}</p>
              <div class="hop-chain">${hops.map((h) => `<span class="hop-chip">${h}</span>`).join('<span class="hop-arrow">&rarr;</span>')}</div>
            </div>`;
          return;
        }
        const hops = [src.name, "AP-GUEST-WIFI", "SW4-FOOD-WIFI", "SW3-RETAIL", "R2-MALL-FLOOR (.50.1)", "R1-MALL-OFFICE (OSPF)", "SW1-ADMIN", "SW2-IT-SERVERS", dst.name];
        out.innerHTML = `
          <div class="verdict-box allow">
            <div><span class="badge badge-pass">ALLOWED — GUEST PORTAL / DNS SERVICE</span></div>
            <p style="margin-top:6px;font-size:0.88rem;">${reason} Routed via OSPF Area 0 across 10.10.100.0/30 to VLAN 20.</p>
            <div class="hop-chain">${hops.map((h) => `<span class="hop-chip">${h}</span>`).join('<span class="hop-arrow">&rarr;</span>')}</div>
          </div>`;
        return;
      }

      // Check ACL #2: PROTECT_ADMIN on R1 G0/0.10 OUT
      if (vDst === 10 && vSrc !== 20) {
        const prefix = vSrc >= 30
          ? [src.name, swSrc, ...(swSrc === "SW4-FOOD-WIFI" ? ["SW3-RETAIL"] : []), "R2-MALL-FLOOR (OSPF)", "R1-MALL-OFFICE (DROPPED AT G0/0.10 OUT)"]
          : [src.name, swSrc, "R1-MALL-OFFICE (DROPPED AT G0/0.10 OUT)"];
        out.innerHTML = `
          <div class="verdict-box deny">
            <div><span class="badge badge-block">BLOCKED BY ACL: PROTECT_ADMIN</span></div>
            <p style="margin-top:6px;font-size:0.88rem;">Matched Rule 40 in PROTECT_ADMIN on R1 Gig0/0.10 OUT: "deny ip any 10.10.10.0 0.0.0.63". Unsolicited traffic from VLAN ${vSrc} to Admin is rejected. Reply from 10.10.100.1: Destination host unreachable.</p>
            <div class="hop-chain">${prefix.map((h) => `<span class="hop-chip">${h}</span>`).join('<span class="hop-arrow">&rarr;</span>')}</div>
          </div>`;
        return;
      }

      // Build allowed routed path
      let hops = [src.name, swSrc];
      if (vSrc === 20) hops.push("SW1-ADMIN");
      if (vSrc === 40) hops.push("SW3-RETAIL");
      if (vSrc <= 20 && vDst <= 20) {
        hops.push("R1-MALL-OFFICE (ROAS)");
      } else if (vSrc >= 30 && vDst >= 30) {
        hops.push("R2-MALL-FLOOR (ROAS)");
      } else if (vSrc <= 20 && vDst >= 30) {
        hops.push("R1-MALL-OFFICE", "R2-MALL-FLOOR (OSPF)");
      } else {
        hops.push("R2-MALL-FLOOR", "R1-MALL-OFFICE (OSPF)");
      }
      if (vDst === 40 || vDst === 50) hops.push("SW3-RETAIL");
      if (vDst === 20) hops.push("SW1-ADMIN");
      hops.push(swDst);
      if (vDst === 50) hops.push("AP-GUEST-WIFI");
      hops.push(dst.name);

      if (vDst === 50) {
        out.innerHTML = `
          <div class="verdict-box deny">
            <div><span class="badge badge-block">RETURN REPLY BLOCKED BY ACL: GUEST_WIFI_ISOLATE</span></div>
            <p style="margin-top:6px;font-size:0.88rem;">Request reaches ${dst.name}, but Guest Wi-Fi return traffic entering R2 G0/0.50 IN matches Rule 50 ("deny ip 10.10.50.0/25 10.10.0.0/16"), isolating Guest Wi-Fi from internal staff PCs.</p>
            <div class="hop-chain">${hops.map((h) => `<span class="hop-chip">${h}</span>`).join('<span class="hop-arrow">&rarr;</span>')}</div>
          </div>`;
        return;
      }

      let extraNote = "Routed cleanly via IEEE 802.1Q ROAS subinterfaces.";
      if ((vSrc <= 20 && vDst >= 30) || (vSrc >= 30 && vDst <= 20)) {
        extraNote = "Routed dynamically via OSPF Process 1 Area 0 across R1 <-> R2 (10.10.100.0/30).";
      }
      if (vSrc === 20 && vDst === 10) {
        extraNote = "Allowed by PROTECT_ADMIN Rule 10 (permit ip 10.10.20.0/26 -> 10.10.10.0/26) for IT Administration.";
      }
      if (vSrc === 10) {
        extraNote += " Return replies back into Admin succeed because PROTECT_ADMIN Rules 20 & 30 allow 'established' and 'echo-reply'.";
      }

      out.innerHTML = `
        <div class="verdict-box allow">
          <div><span class="badge badge-pass">ALLOWED — ${proto} DELIVERED</span></div>
          <p style="margin-top:6px;font-size:0.88rem;">${extraNote}</p>
          <div class="hop-chain">${hops.map((h) => `<span class="hop-chip">${h}</span>`).join('<span class="hop-arrow">&rarr;</span>')}</div>
        </div>`;
    }

    document.getElementById("runSimBtn").addEventListener("click", runSim);
    document.querySelectorAll("#simPresets .pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        srcSel.value = btn.dataset.src;
        dstSel.value = btn.dataset.dst;
        document.getElementById("simProto").value = btn.dataset.proto;
        runSim();
      });
    });

    runSim();
  }

  // -------------------------------------------------------------------------
  // 6. TAB 5: COMPLIANCE & VERIFICATION TESTS
  // -------------------------------------------------------------------------
  function renderVerificationTab() {
    document.getElementById("complianceTableBody").innerHTML = DATA.compliance
      .map(
        (c) => `
      <tr>
        <td><strong>${c.req}</strong></td>
        <td>${c.min}</td>
        <td><span class="badge badge-pass">${c.ours}</span></td>
        <td>${c.impl}</td>
      </tr>`
      )
      .join("");

    document.getElementById("testsTableBody").innerHTML = DATA.tests
      .map(
        (t) => `
      <tr>
        <td><strong>${t.id}</strong></td>
        <td>${t.case}</td>
        <td class="mono">${t.protocol}</td>
        <td><span class="badge badge-pass">${t.result}</span></td>
      </tr>`
      )
      .join("");
  }

  // Initialize all tabs cleanly
  renderTopologySVG();
  selectDevice("R1-MALL-OFFICE");
  renderAddressingTab();
  renderServicesTab();
  renderSimulatorTab();
  renderVerificationTab();
})();
