  {
    id: "micke-latch",
    title: "MICKE Drawer Child Latch (Rev A)",
    status: "delivered",
    statusNote:
      "Uncertified child-safety device — engineering best-effort, not a tested consumer product. Pull-test weekly, inspect the tape monthly, and wall-anchor the MICKE regardless.",
    date: "2026-12",
    material: "PETG",
    filament: "~20 g / drawer (est.)",
    printTime: "~1.5 h / drawer (est.)",
    image: "img/micke_latch_preview_v1.png",
    summary:
      "Two adhesive-mounted printed parts per drawer — zero drilling into IKEA particleboard. A tapered-arm latch bonds under the rail above the drawer; an L-wrap catch saddle wraps the drawer front's top edge. Click-closes on its 30° ramp, opens one-handed by pressing the tab up. Toddler-resistant, adult-trivial, removable without a trace.",
    specs: [
      ["MEASURE — PANEL_T", "Drawer front thickness. Model default 15.8 mm. Caliper YOUR drawer; if it differs by more than 0.5 mm, edit PANEL_T at the top of build_latch.py and rerun — the catch saddle is sized to it."],
      ["MEASURE — D", "Underside of the rail above the drawer down to the drawer front's top edge. Model default 10.0 mm → HOOK_DROP = D − 7. The hook must reach ~1 mm above the panel edge plane."],
      ["Fit gauge", "Print micke_fit_gauge.stl FIRST — its 8×3 mm stem must pass through the rail-to-edge gap before you commit to printing the kit."],
      ["Catch architecture", "L-wrap saddle over the drawer front's top edge: a yank loads the particleboard edge in bearing, not the tape bond in peel (Lucius ruling)."],
      ["Rest state", "Zero preload — the flex arm is undeflected with the drawer closed, so there is no creep relaxation over months of service (Lucius ruling)."],
      ["Arm", "Tapered 3.0 → 2.0 mm with a 3 mm root fillet — strain distributes along the arm instead of concentrating at the root (Lucius ruling)."],
      ["Design credit", "Lala — geometry & build script · Lucius — fabrication rulings (tapered arm, zero preload, L-wrap saddle, VHB-not-Command, print-flat orientation)"]
    ],
    parts: [
      ["micke_latch.stl", "1 / drawer", "Latch body — VHB pad, tapered flex arm, drop hook, press tab with tactile bump. Prints FLAT, pad face down."],
      ["micke_catch.stl", "1 / drawer", "L-wrap catch saddle with 30° entry ramp. Prints flat on its outer-lip side."],
      ["micke_fit_gauge.stl", "1", "Print FIRST — go/no-go check for the rail-to-edge gap."]
    ],
    hardware: [
      ["3M VHB 5952 (or GPH) foam tape", "~120 mm / drawer", "NOT Command strips — those are engineered to release on demand, the opposite of a child latch (Lucius ruling). VHB is the structural bond."],
      ["Isopropyl alcohol + lint-free wipe", "—", "Surface prep on both bonding faces. Skipping this halves the bond."]
    ],
    settings:
      "PETG · 0.20 mm layers · 5–6 walls so the flex arm is SOLID wall, no infill boundary inside it · 40 %+ infill · supports OFF. Latch prints FLAT, pad face down — layer lines run ALONG the arm, never across the flex root (Lucius). Catch prints on its outer-lip side. Filament/time figures are estimates; your slicer is the authority.",
    steps: [
      "Print micke_fit_gauge.stl and check it: the 8×3 mm stem must pass through the gap between the drawer front's top edge and the rail above. No pass → measure D and rerun the build script before printing anything else.",
      "Caliper PANEL_T (drawer front thickness) and D (rail underside → drawer-front top edge). Within 0.5 mm of 15.8 / 10.0 → print the stock STLs. Otherwise edit the two values at the top of build_latch.py and rerun — it regenerates all three STLs.",
      {
        txt: "Install the LATCH: IPA-wipe the rail underside, apply VHB to the latch pad, and bond it under the rail above the drawer — arm pointing toward the drawer front, hook leg ~1 mm behind the drawer front's inner face.",
        img: "img/steps/micke_assembly_section_v1.png",
        caption: "Install cross-section in true STL coordinates — latch pad (top) bonded under the rail, tapered arm and hook dropping behind the drawer front, L-wrap catch saddle wrapping the drawer front's top edge."
      },
      "Install the CATCH: snap the saddle over the drawer front's top edge, aligned with the hook; the glue face bonds against the drawer front's inner face. Press each bond firmly for 15 seconds.",
      "CURE: leave the drawer alone for 72 HOURS. VHB builds structural strength slowly — an early yank ruins the bond and there is no second chance on the same tape.",
      "Operation check: close the drawer — the catch ramp deflects the hook and you get an audible CLICK. To open, find the tab blind by its tactile bump, press UP, pull. With the drawer at rest the arm must sit undeflected — if it is preloaded, your D measurement is off; rerun the script."
    ],
    warnings: [
      "Uncertified safety device. Pull-test it weekly and inspect the tape monthly — if the hook, arm, or bond shows creep or lift, re-print or re-tape before trusting it again.",
      "This latch does NOT prevent furniture tip-over. Wall-anchor the MICKE regardless — tip-over is the hazard that actually kills toddlers.",
      "VHB removes cleanly from melamine faces (dental floss through the bond, citrus remover for residue). Do NOT bond to raw particleboard edges — removal tears the substrate."
    ],
    openItems: [
      "Physical pull-test on a live MICKE unit pending — defaults (PANEL_T 15.8 mm, D 10.0 mm) are reference measurements; always caliper your own unit.",
      "Filament and print-time figures are solid-volume estimates, not slicer output."
    ],
    downloads: [
      ["micke_latch_kit_revA.zip", "files/micke_latch_kit_revA.zip", "3 STLs (latch, catch, fit gauge) + parametric source (build_latch.py) + README + preview & section renders"]
    ]
  }
