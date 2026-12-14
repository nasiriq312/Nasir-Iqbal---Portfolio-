const PROJECTS = [
  {
    "title": "Oil cup assembly",
    "cat": [
      "cad"
    ],
    "label": "Reverse engineering · CAD",
    "thumb": "oil-cup-cad.jpg",
    "desc": "A physical oil cup housing was represented as a 3D assembly, including the flange, side port and oil-level indicator. The gallery shows the original component and its digital representation.",
    "approach": "Review physical component geometry and dimensional references; reconstruct the assembly and document key visual features.",
    "deliverables": "3D assembly visualization, multi-view CAD sheet and physical reference photographs.",
    "media": [
      {
        "type": "image",
        "file": "oil-cup-cad.jpg",
        "caption": "Multi-view CAD assembly sheet"
      },
      {
        "type": "video",
        "file": "8968.mp4",
        "poster": "8968.jpg",
        "caption": "SolidWorks assembly rotation"
      },
      {
        "type": "image",
        "file": "8945.jpg",
        "caption": "Physical housing and caliper reference"
      },
      {
        "type": "image",
        "file": "8946.jpg",
        "caption": "Top view and oil-level indicator"
      },
      {
        "type": "image",
        "file": "8944.jpg",
        "caption": "Alternate orientation"
      },
      {
        "type": "image",
        "file": "8947.jpg",
        "caption": "Bench reference with inspection tools"
      }
    ],
    "note": "Dimensional accuracy and functional acceptance are not established by the supplied media alone.",
    "metrics": []
  },
  {
    "title": "Flanged wheel hub — R 25.14",
    "cat": [
      "cad"
    ],
    "label": "Mechanical design · CAD",
    "thumb": "hub-cad-r2514.jpg",
    "desc": "A flanged wheel hub shown as a 3D model and engineering views. The flange connects the hub to adjoining components, while the bore defines internal fitting geometry.",
    "approach": "Represent the component using orthographic, isometric and sectional views.",
    "deliverables": "CAD sheet with 10-hole flange, internal geometry and section A:A.",
    "media": [
      {
        "type": "image",
        "file": "hub-cad-r2514.jpg",
        "caption": "CAD sheet with orthographic, sectional and isometric views"
      }
    ],
    "note": "The R 25.14 CAD sheet is presented separately from the R 25.09 FEA results.",
    "metrics": []
  },
  {
    "title": "Flanged hub stress assessment — R 25.09",
    "cat": [
      "fea",
      "cad"
    ],
    "label": "Structural analysis · ANSYS",
    "thumb": "8963.png",
    "desc": "A computer simulation shows where stresses concentrate in a flanged hub under the modelled loading. The colour scale expresses equivalent stress in MPa; higher values highlight areas needing engineering review.",
    "approach": "Review equivalent stress contour plots and animation from multiple orientations.",
    "deliverables": "Reported stress range and three static result views, plus CAD and result animations.",
    "media": [
      {
        "type": "image",
        "file": "8963.png",
        "caption": "Isometric equivalent stress contour"
      },
      {
        "type": "image",
        "file": "8960.png",
        "caption": "Axial equivalent stress view"
      },
      {
        "type": "image",
        "file": "8961.png",
        "caption": "Opposite axial stress view"
      },
      {
        "type": "video",
        "file": "8962.mp4",
        "poster": "8962.jpg",
        "caption": "Hub CAD visualization"
      },
      {
        "type": "video",
        "file": "8964.mp4",
        "poster": "8964.jpg",
        "caption": "Structural analysis animation"
      },
      {
        "type": "video",
        "file": "8967.mp4",
        "poster": "8967.jpg",
        "caption": "Additional side-view animation"
      }
    ],
    "note": "Reported values are specific simulation outputs. Material properties, loads, constraints and safety factor are not confirmed; no pass/fail conclusion is implied.",
    "metrics": [
      {
        "value": "292.2 MPa",
        "label": "Maximum equivalent stress"
      },
      {
        "value": "0.18522 MPa",
        "label": "Minimum equivalent stress"
      },
      {
        "value": "2020 R1",
        "label": "ANSYS version"
      }
    ]
  },
  {
    "title": "Casting study A — hub geometry",
    "cat": [
      "casting"
    ],
    "label": "Casting simulation · CAE",
    "thumb": "8970.jpg",
    "desc": "Casting-system visualization for a complex hub-like component.",
    "approach": "Casting simulations help engineers study how metal enters a mould and how the casting process behaves. The supplied animations visualize the component and feed-system geometry; exact plotted variables and process parameters require confirmation.",
    "deliverables": "Three playable engineering simulation animations.",
    "media": [
      {
        "type": "video",
        "file": "8970.mp4",
        "poster": "8970.jpg",
        "caption": "Simulation view 01"
      },
      {
        "type": "video",
        "file": "8971.mp4",
        "poster": "8971.jpg",
        "caption": "Simulation view 02"
      },
      {
        "type": "video",
        "file": "8972.mp4",
        "poster": "8972.jpg",
        "caption": "Simulation view 03"
      }
    ],
    "note": "Study grouping is based on visible geometry. Exact result variables, alloy, process parameters and quantitative improvements are not confirmed.",
    "metrics": []
  },
  {
    "title": "Casting study B — circular component",
    "cat": [
      "casting"
    ],
    "label": "Casting simulation · CAE",
    "thumb": "8976.jpg",
    "desc": "Circular casting geometry with a central feed-system representation.",
    "approach": "Casting simulations help engineers study how metal enters a mould and how the casting process behaves. The supplied animations visualize the component and feed-system geometry; exact plotted variables and process parameters require confirmation.",
    "deliverables": "Three playable engineering simulation animations.",
    "media": [
      {
        "type": "video",
        "file": "8974.mp4",
        "poster": "8974.jpg",
        "caption": "Simulation view 01"
      },
      {
        "type": "video",
        "file": "8975.mp4",
        "poster": "8975.jpg",
        "caption": "Simulation view 02"
      },
      {
        "type": "video",
        "file": "8976.mp4",
        "poster": "8976.jpg",
        "caption": "Simulation view 03"
      }
    ],
    "note": "Study grouping is based on visible geometry. Exact result variables, alloy, process parameters and quantitative improvements are not confirmed.",
    "metrics": []
  },
  {
    "title": "Casting study C — flanged component",
    "cat": [
      "casting"
    ],
    "label": "Casting simulation · CAE",
    "thumb": "8978.jpg",
    "desc": "Flanged component casting-system geometry with contour animations.",
    "approach": "Casting simulations help engineers study how metal enters a mould and how the casting process behaves. The supplied animations visualize the component and feed-system geometry; exact plotted variables and process parameters require confirmation.",
    "deliverables": "Three playable engineering simulation animations.",
    "media": [
      {
        "type": "video",
        "file": "8978.mp4",
        "poster": "8978.jpg",
        "caption": "Simulation view 01"
      },
      {
        "type": "video",
        "file": "8979.mp4",
        "poster": "8979.jpg",
        "caption": "Simulation view 02"
      },
      {
        "type": "video",
        "file": "8980.mp4",
        "poster": "8980.jpg",
        "caption": "Simulation view 03"
      }
    ],
    "note": "Study grouping is based on visible geometry. Exact result variables, alloy, process parameters and quantitative improvements are not confirmed.",
    "metrics": []
  },
  {
    "title": "Casting study D — ring component",
    "cat": [
      "casting"
    ],
    "label": "Casting simulation · CAE",
    "thumb": "8983.jpg",
    "desc": "Ring-shaped casting system with runner and feeding features.",
    "approach": "Casting simulations help engineers study how metal enters a mould and how the casting process behaves. The supplied animations visualize the component and feed-system geometry; exact plotted variables and process parameters require confirmation.",
    "deliverables": "Three playable engineering simulation animations.",
    "media": [
      {
        "type": "video",
        "file": "8982.mp4",
        "poster": "8982.jpg",
        "caption": "Simulation view 01"
      },
      {
        "type": "video",
        "file": "8983.mp4",
        "poster": "8983.jpg",
        "caption": "Simulation view 02"
      },
      {
        "type": "video",
        "file": "8984.mp4",
        "poster": "8984.jpg",
        "caption": "Simulation view 03"
      }
    ],
    "note": "Study grouping is based on visible geometry. Exact result variables, alloy, process parameters and quantitative improvements are not confirmed.",
    "metrics": []
  },
  {
    "title": "Demand-first net-zero energy village — Pakistan",
    "cat": [
      "energy"
    ],
    "label": "Completed FYP · Net-Zero Energy",
    "thumb": "pk-test-cell.jpg",
    "desc": "How can remote communities stay comfortable while using less electricity? This award-winning final-year project reduced building energy needs before designing a solar-and-battery system.",
    "approach": "Model building heat transfer in EnergyPlus, compare insulation materials, check the thermal model against a physical test cell, then use HOMER Pro to size the solar and battery system.",
    "deliverables": "Climate-specific building models, experimental thermal comparison, renewable system sizing and cost analysis. First position at the 2024 final-year project exhibition.",
    "metrics": [
      {
        "value": "140+",
        "label": "EnergyPlus simulations"
      },
      {
        "value": "40–45%",
        "label": "Reported overall demand reduction (CV)"
      },
      {
        "value": "±1.5 °C",
        "label": "Reported maximum validation deviation"
      },
      {
        "value": "1st",
        "label": "FYP exhibition position"
      }
    ],
    "steps": [
      {
        "title": "1. Understand the energy need",
        "text": "The starting village included eight homes, a school, a health centre, a mosque and shops. Baseline appliance electricity use was 52.2 kWh/day. Four climates were studied: Jacobabad, Skardu, Abbottabad and Haripur.",
        "media": []
      },
      {
        "title": "2. Test the building before buying solar panels",
        "text": "EnergyPlus was used to compare seven materials at five thicknesses (20–100 mm) across four climates. Insulation slows heat transfer through walls and roofs, reducing the need for heating or cooling. PU foam performed best thermally; Styrofoam offered the preferred local cost–performance balance.",
        "media": [
          {
            "type": "image",
            "file": "pk-envelope-baseline.png",
            "caption": "Conventional envelope — brick and concrete (research presentation, slide 5)"
          },
          {
            "type": "image",
            "file": "pk-envelope-optimized.png",
            "caption": "Insulated envelope concept (research presentation, slide 5)"
          },
          {
            "type": "image",
            "file": "pk-materials.png",
            "caption": "Comparison of maximum and minimum indoor temperature across seven materials and five thicknesses (research summary, p. 2)"
          }
        ]
      },
      {
        "title": "3. Compare indoor temperature before and after",
        "text": "In hot-arid Jacobabad, simulated peak indoor temperature fell from about 39.0 °C to 26.8 °C in the 80 mm Styrofoam case. The 12.2 °C improvement refers to this particular model, not a measured whole-village result.",
        "media": [
          {
            "type": "image",
            "file": "pk-baseline.png",
            "caption": "Before: indoor and outdoor temperatures for conventional brick construction (summary, p. 1)"
          },
          {
            "type": "image",
            "file": "pk-optimized.png",
            "caption": "After: temperature trends with the selected insulation (summary, p. 2)"
          }
        ]
      },
      {
        "title": "4. Check the model using a real test cell",
        "text": "A small physical model with six temperature sensors was monitored at 30-minute intervals for approximately six days. The research summary reports a maximum simulation–measurement deviation within ±1.5 °C during the monitored comparison.",
        "media": [
          {
            "type": "image",
            "file": "pk-test-cell.jpg",
            "caption": "Actual experimental photographs: construction, insulation and completed test cell (summary, p. 2)"
          },
          {
            "type": "image",
            "file": "pk-sensors.png",
            "caption": "Temperature monitoring trends (research presentation, slide 7)"
          },
          {
            "type": "image",
            "file": "pk-validation.png",
            "caption": "Measured versus simulated indoor and outdoor temperature (summary, p. 3)"
          }
        ]
      },
      {
        "title": "5. Size the solar and battery system",
        "text": "The revised electricity demand was used in HOMER Pro to evaluate solar generation, battery storage and lifecycle cost. The study reported a modelled 100% renewable fraction for the PV-battery configuration in all four climates; this is a simulation outcome, not an installed village.",
        "media": []
      }
    ],
    "table": {
      "title": "Climate-specific modelled outcomes",
      "headers": [
        "Climate",
        "Demand reduction",
        "PV capacity reduction",
        "Battery reduction",
        "Net present cost reduction"
      ],
      "rows": [
        [
          "Haripur",
          "57.41%",
          "72.08%",
          "41.67%",
          "53.41%"
        ],
        [
          "Skardu",
          "44.08%",
          "57.79%",
          "16.67%",
          "63.26%"
        ],
        [
          "Abbottabad",
          "15.50%",
          "2.79%",
          "20.00%",
          "3.53%"
        ],
        [
          "Jacobabad",
          "73.00%",
          "87.18%",
          "50.00%",
          "72.06%"
        ]
      ]
    },
    "docs": [
      {
        "file": "pakistan-research-summary.pdf",
        "label": "Research outcome summary · 3 pages"
      },
      {
        "file": "pakistan-research-presentation.pdf",
        "label": "Research presentation · 9 slides"
      }
    ],
    "media": [],
    "note": "Sources: supplied research outcome summary (pp. 1–3), research presentation and CV. Overall demand reduction (40–45% in the CV) is reported separately from the climate-specific results; no new aggregate was calculated. The test-cell validation is local to the monitored conditions."
  },
  {
    "title": "Standalone off-grid net-zero energy village — Australia",
    "cat": [
      "energy"
    ],
    "label": "Research in progress · Net-Zero Energy",
    "thumb": "au-aerial-concept.jpg",
    "desc": "A conceptual remote Australian settlement designed to investigate whether better-insulated buildings can reduce electricity demand and the cost of an independent solar-and-battery supply.",
    "approach": "Define a common village layout and building inventory, compare hot-arid and hot-humid climates in EnergyPlus, then transfer hourly load profiles to HOMER Pro for off-grid system sizing.",
    "deliverables": "Conceptual masterplan, building envelope specifications, preliminary material inputs, and a two-stage simulation methodology. Energy and cost results are not yet reported.",
    "metrics": [
      {
        "value": "17",
        "label": "Dwellings in adopted Rev05 model"
      },
      {
        "value": "5.26 ha",
        "label": "Nominal gross site area"
      },
      {
        "value": "2",
        "label": "Australian climate cases"
      },
      {
        "value": "7",
        "label": "Candidate insulation families"
      }
    ],
    "steps": [
      {
        "title": "1. Visualize the remote village",
        "text": "The representative settlement includes homes, a school, a clinic, a community centre, a general store with cold storage, a playground, roads, water infrastructure and a reserved area for solar panels and batteries. These are conceptual illustrations, not photos of a built project.",
        "media": [
          {
            "type": "image",
            "file": "au-aerial-concept.jpg",
            "caption": "Illustrative aerial concept — not a real or constructed village"
          },
          {
            "type": "image",
            "file": "au-top-view.jpg",
            "caption": "Illustrative top view; not a surveyed or scaled engineering plan"
          }
        ]
      },
      {
        "title": "2. Establish the adopted masterplan",
        "text": "Rev05 adopts 17 single-storey, three-bedroom dwellings and four community buildings. The site is 820 × 690 ft (565,800 ft²). The PV reserve and water zone are provisional; final simulation geometry and utilities must be checked.",
        "media": [
          {
            "type": "image",
            "file": "au-adopted-plan.jpg",
            "caption": "Adopted 17-dwelling conceptual masterplan, Rev05 p. 2"
          },
          {
            "type": "image",
            "file": "au-concept-plan.jpg",
            "caption": "Earlier dimensioned concept illustration; footer references a previous 20-home design assumption"
          },
          {
            "type": "image",
            "file": "au-early-20-home-plan.jpg",
            "caption": "Earlier alternative 20-dwelling layout — superseded by Rev05; retained for design history"
          }
        ]
      },
      {
        "title": "3. Compare building envelopes",
        "text": "The current reference uses insulated mineral-wool wall and roof assemblies from the Australian technical study cited in Rev05. Seven candidate families will be screened: glass wool, polyester fibre, rock wool, EPS, XPS, PIR and phenolic foam. Insulation replaces the conventional batt; other building inputs remain matched within each climate.",
        "media": [
          {
            "type": "image",
            "file": "au-envelope-rev05.png",
            "caption": "Current conventional and proposed envelope sections, Rev05 p. 3"
          },
          {
            "type": "image",
            "file": "au-envelope-early.jpg",
            "caption": "Earlier schematic showing variable insulation; uninsulated reference is illustrative and not the adopted Rev05 benchmark"
          }
        ]
      },
      {
        "title": "4. Plan the energy simulations",
        "text": "Compare Central Australia (hot-arid) with the Top End (hot-humid). The EnergyPlus study will estimate hourly building electricity use, cooling needs, coincident peak demand and comfort. Water pumping and street lighting will be included in the village electricity profile.",
        "media": []
      },
      {
        "title": "5. Plan the off-grid supply assessment",
        "text": "HOMER Pro will use four chronological demand profiles (reference and selected envelope for each climate) to optimize PV, battery and inverter capacity over 25 years. The planned reliability constraint is annual unmet electricity demand no greater than 0.1%. These are study targets, not achieved results.",
        "media": []
      }
    ],
    "docs": [
      {
        "file": "australia-research-methodology-rev05.pdf",
        "label": "Current research methodology · Rev05 · 7 pages"
      },
      {
        "file": "australia-research-methodology-rev04.pdf",
        "label": "Previous methodology · Rev04 · 6 pages (superseded)"
      }
    ],
    "media": [],
    "note": "Current design basis: Rev05, pp. 1–6. The village is hypothetical, not an as-built community or an approval-ready site plan. The methodology does not contain completed simulation results or establish NCC compliance. Earlier 20-home and uninsulated-envelope graphics are included solely as design history."
  }
];