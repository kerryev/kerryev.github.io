/* =========================================================================
   SITE CONTENT — edit this file to update the website.
   You never need to touch the .html or other .js files for normal updates.

   QUICK GUIDE
   -----------
   • Add a project        -> copy the template object inside PROJECT_TEMPLATE
                              into the `projects` array below, fill it in.
   • Change skills/about   -> edit the `about` and `skills` objects.
   • Swap your photo       -> put the image in assets/ and update
                              about.photo below.
   • New tag, no styling?  -> it still works — unknown tags get an
                              automatic color from FALLBACK_TAG_COLORS.
                              To pick the color yourself, add it to
                              TAG_COLORS instead.
   ========================================================================= */

const SITE = {

  meta: {
    name: "Evan Kerr",
    role: "MechE Student",
    wip: "",
    lastUpdated: "November 2026",
    resumePdf: "pdf/EK_Resume.pdf?v=2026-09-23",
    linkedin: "https://linkedin.com/in/evankerr10",
    email: "evankerr10@gmail.com",
  },

  about: {
    photo: "images/Home Page/evimage.jpg",          // replace this file with your own photo
    photoCaption: "Berchtesgaden, Germany",
    note: "This summer, I travelled to 9 countries on a backpack!",

    bullets: [
      { icon: "", html: '<span class="inline-label">Final-Year</span> Mechanical Engineering Student @ McMaster University' },
      { icon: "",   html: '<span class="inline-label">GPA: 10.7/12.0 (3.8/4.0)</span>, Dean\'s Honours List (x4), Student Senate Scholar (Top 1% Average)' },
      { icon: "", html: '<span class="inline-label">20 Months of Co-op</span> in Equipment Design Engineering &amp; Project Management' },
      { icon: "",   html: '<span class="inline-label">MSME Year Rep</span> (McMaster Society of Mechanical Engineers)' },
      { icon: "",   html: '<span class="inline-label">Teaching Assistant</span> – ENG1P13 (CAD, Materials Selection)' },
    ],

    funFacts: [
      { icon: "", html: "Lifting &amp; Running (New runner training for my first 10K!)" },
      { icon: "", html: "Travelling (See photo!)" },
      { icon: "", html: "Trying new food spots &amp; local cafes :)" },
    ],
  },

  skills: [
    {
      title: "Design & Analysis",
      lines: [
        { label: "CAD", value: "Autodesk Inventor, Siemens Solid Edge, SolidWorks, AutoCAD, GD&amp;T", sub: { label: "PLM", value: "Siemens Teamcenter" } },
        { label: "FEA", value: "ANSYS Mechanical (Static Structural, SS Thermal), NX Nastran" },
      ],
    },
    {
      title: "Manufacturing",
      lines: [
        { label: "Machining", value: "Lathe, Drill Press, Milling" },
        { label: "",          value: "3D-Printing, Laser Cutting" },
      ],
    },
    {
      title: "Additional Tools",
      lines: [
        { label: "Software",      value: "Python, MATLAB, C++, Arduino, Simulink" },
        { label: "Data Analysis", value: "Excel (MS Office), PowerBI" },
      ],
    },
  ],

  /* -----------------------------------------------------------------
     PROJECTS
     Fields:
       id       short unique slug, no spaces
       icon     one emoji shown if you don't supply an image
       title    card title (keep prefixes like "(WIP)" if relevant)
       image    OPTIONAL path to a real render/photo. Leave "" to use
                the auto-generated blueprint placeholder.
       tags     array of strings — used for the colored pills + filters
       summary  one-line description shown on hover/in table view
       details  longer paragraph(s) shown when the card is opened
       link     OPTIONAL url to a repo, report, or write-up
     ----------------------------------------------------------------- */
  projects: [
    {
      id: "pneumatic-end-effector",
      icon: "",
      title: "Conforming Pneumatic End Effector",
      image: "images/Conforming Pneumatic End Effector/portfolio1.png",
      tags: ["Design, Build & Test", "Analysis (FEA/CFD)", "Automotive"],
      summary: "DFMA-driven pneumatic gripper design for an automotive assembly line.",
      details: "Designed an adaptive pneumatic end effector in collaboration with Honda of Canada Manufacturing (HCM) to alleviate shortcomings in the plant's existing lift assist systems. I was primarily involved with the mechanical design/analysis and manufacturing of the mechanical gripper assembly. The development of the mechanical gripper is displayed here.",
      link: "",
      format: "format1",
      format1: {
        calculationsLink: "pdf/calcs.pdf?v=2026-09-23",
        engineeringDrawingsLink: "pdf/drawings.pdf",
        collaboration: {
          logo: "images/Conforming Pneumatic End Effector/finalscaled1.png",
          logoAlt: "Honda logo",
          partner: "Honda of Canada Manufacturing (HCM)",
        },
        primaryTheme: {
          title: "Project Overview",
          intro: "Designed an adaptive pneumatic end effector in collaboration with Honda of Canada Manufacturing (HCM) to alleviate shortcomings in the plant's existing lift assist systems. I was primarily involved with the mechanical design/analysis and manufacturing of the mechanical gripper assembly.",
        },
        sections: [
          {
            type: "sectionTitle",
            title: "Problem Definition & Concept Generation"
          },
          {
            type: "textPhotoCarousel",
            title: "Defining the Client Issues",
            text: "The team visited Honda of Canada Manufacturing (HCM) in Alliston, Ontario to identify shortcomings in the plant's existing lift assist systems.",
            bullets: [
              '<span class="inline-label">The Primary Issue: Single-Part Design</span> - Most lift assists on the line could only handle only one automotive component, driving up cost, setup time, and inflexibility.',
              '<span class="inline-label">Automotive Component Selection (PCA)</span> -  The team performed a principal component analysis (PCA) of the automotive components to identify the most common geometries and sizes, which informed the design of the adaptive gripper (see second photo).',
            ],
            photos: [
              {
                src: "images/Conforming Pneumatic End Effector/honda.jpg",
                alt: "On-site visit to Honda facility"
              },
              {
                src: "images/Conforming Pneumatic End Effector/parts.png",
                alt: "Principle component analysis of automotive components"
              }
            ],
          },
          {
            type: "textPhotoCarousel",
            title: "Concept Generation",
            text: "Following the site visit, my team and I centred on developing an adaptive end effector capable of handling varied part geometries.",
            bullets: [
              '<span class="inline-label">Design Concepts Considered (see photos)</span> - Fractal vises, jamming grippers, and conforming grid pins.',
              '<span class="inline-label">Concept Selected: Conforming Grid Pins</span> - Conforming pins were chosen based on ease of manufacturability, low cost, and high handling adaptability.',
            ],
            photos: [
              {
                src: "images/Conforming Pneumatic End Effector/fractalvise.png",
                alt: "Early concept sketches and prototypes - view 1"
              },
              {
                src: "images/Conforming Pneumatic End Effector/jamminggripper.png",
                alt: "Early concept sketches and prototypes - view 2"
              },
              {
                src: "images/Conforming Pneumatic End Effector/pins.png",
                alt: "Early concept sketches and prototypes - view 3"
              }
            ],
          },
          {
            type: "textPhotoSplit",
            title: "Pin-Spring Mechanism Breakdown",
            narrowPhoto: true,
            text: "An array of pins are fitted with individual springs, which allow individual compression at local surfaces.",
            bullets: [
              '<span class="inline-label">Spring Selection </span> - Springs are designed to carry required clamping force to maintain secure contact of specified lifting.',
              '<span class="inline-label">Washer to Bumper Force Transfer</span> - Washers are used to transfer the load directly from the bumper to the spring to absorb forces to specification.',
              '<span class="inline-label">Press-Fit Bearings for Pin Movement</span> - Bearings with translation fit will be directly press-fit into a mounting plate for clean pin movement.',
            ],
            photo: {
              src: "images/Conforming Pneumatic End Effector/pinasm1.png",
              alt: "Pin-spring assembly schematic showing compression springs, washer, and threaded bumper"
            }
          },
          {
            type: "sectionTitle",
            title: "Design Iterations & Scaled Development"
          },
          {
            type: "designIteration",
            title: "V0: Initial Design",
            description: "The preliminary assembly used 2 pneumatic cylinders with clamping plates carrying the pin-spring gripping concept.",
            bullets: [
              '<span class="inline-label">Guided Cylinder Selection</span> - Selected a guided cylinder to handle high bending strength and load transfer.',
              '<span class="inline-label">5×5 Pin Grid</span> - Pin sizing & spacing designed to fit the specified automotive components.',
              '<span class="inline-label">Design Limitations</span> - High stroke lengths introduces significantly higher bending stresses and long-term internal damage, even in guided cylinders. Loading introduces plate torque not meeting cylinder specifications.',
            ],
            photo: {
              src: "images/Conforming Pneumatic End Effector/v0.png",
              alt: "V0 initial design prototype"
            },
            photoWidth: "small"
          },
          {
            type: "designIteration",
            title: "V1: Refined Design",
            description: "The refined design centred the cylinder's line of action on the clamp to eliminate plate torque.",
            bullets: [
              '<span class="inline-label">Torque Eliminated</span> - Re-centred loading (both cylinders actuate on the same line of action), which removed plate torque at rated load conditions.',
              '<span class="inline-label">Reduced Cylinder Stroke Length</span> - Cylinder stroke sizing was cut to meet side-loading specifications.',
              '<span class="inline-label">Trade-Off</span> - The updated cylinder stroke length narrowed the range of gripping-opening sizes the assist can carry.',
            ],
            photo: {
              src: "images/Conforming Pneumatic End Effector/v1.png",
              alt: "V1 refined design prototype"
            },
            photoWidth: "small"
          },
          {
            type: "textPhotoSplit",
            title: "Scaled Down Design (Prototype)",
            text: "A scaled prototype was designed at 50% of required lifting capacity in order to meet cost constraints of the project while displaying critical design features of the lift assist assembly.",
            showCalculationsLink: true,
            showEngineeringDrawingsLink: true,
            photo: {
              src: "images/Conforming Pneumatic End Effector/portfolio1.png",
              alt: "Scaled down prototype"
            }
          },
          {
            type: "sectionTitle",
            title: "Manufacturing, Testing & Operating Specifications"
          },
          {
            type: "threeColumn",
            title: "Manufacturing & Testing",
            photoHeight: "large",
            skills: ["Drill Press", "Milling", "Band Saw", "Press-Fitting", "Welding (Aluminum)", "Shop Technician Coordination"],
            columns: [
              {
                heading: "Manufacturing",
                description: "Machining aluminum plates used to support bushings carrying the pin-spring mechanism.",
                photo: {
                  src: "images/Conforming Pneumatic End Effector/manufacturing.jpg",
                  alt: "Pneumatic mount with distribution block"
                }
              },
              {
                heading: "Full Assembly",
                description: "Completing the full mechanical gripper assembly with our specified pneumatic cylinder.",
                photo: {
                  src: "images/Conforming Pneumatic End Effector/assembly.jpg",
                  alt: "Complete gripper assembly"
                }
              }
            ]
          },
          {
            type: "sectionTitle",
            title: "Final Design & Operating Verification"
          },
          {
            type: "twoColumnWithSlideshow",
            title: "Operating Pressure & Final Assembly",
            leftColumnTitle: "Operating Air Pressure",
            leftColumnText: "Required air supply pressure vs. object mass, for rated gripping strength — full-scale specs, then the half-scale model.",
            showCalculationsLink: false,
            rightColumnTitle: "Final Gripping Mechanism Design",
            rightColumnText: "The final gripper assembly from the lift assist is shown below. Pneumatic components & fittings are not shown for clarity.",
            leftPhotos: [
              {
                src: "images/Conforming Pneumatic End Effector/fullscalespec.png",
                alt: "Full-scale cylinder operating pressure specification chart"
              },
              {
                src: "images/Conforming Pneumatic End Effector/scaleddownspec.png",
                alt: "Half-scale model operating pressure specification chart"
              }
            ],
            rightPhotos: [
              {
                src: "images/Conforming Pneumatic End Effector/finalscaled2.png",
                alt: "Completed pneumatic end effector, front view"
              },
              {
                src: "images/Conforming Pneumatic End Effector/finalscaled1.png",
                alt: "Completed pneumatic end effector, side view"
              }
            ]
          }
        ]
      }
    },
    {
      id: "wind-tunnel-turbulence",
      icon: "",
      title: "Wind Tunnel Turbulence Intensity Characterization",
      image: "images/Conforming Pneumatic End Effector/portfolio2.png",
      tags: ["Research", "DOE", "Sensing & Data Analysis", "Aerodynamics"],
      details: "Conducted a designed experiment (DOE) to characterize turbulence intensity across a wind tunnel test section using an Arduino-based data acquisition setup. Completed data analysis using filtration techniques in MATLAB.",
      link: "",
      format: "format1",
      format1: {
        heroImage: "images/Conforming Pneumatic End Effector/portfolio2.png",
        githubLink: "https://github.com/kerryev/Wind-Tunnel-TI",
        reportLink: "pdf/ti.pdf",
        primaryTheme: {
          title: "Project Overview",
          intro: "Conducted a designed experiment (DOE) to characterize turbulence intensity across a wind tunnel test section to confirm wind tunnel flow quality. Completed data analysis using filtration techniques in MATLAB.",
        },
        sections: [
          {
            type: "sectionTitle",
            title: "Apparatus & Turbulence Intensity"
          },
          {
            type: "textPhotoSplit",
            title: "Test Apparatus",
            narrowText: true,
            text: "An open blower-style wind tunnel from the MECA lab (McMaster Experimental and Computational Aero. Lab) was used to conduct the experiment.",
            extraBlocks: [
              {
                title: "What is Turbulence Intensity?",
                text: "Turbulence intensity (TI) is the metric used to characterize the strength of velocity fluctuations in fluid flow.",
                bullets: [
                  '<span class="inline-label">What it means</span>: Lower TI indicates better flow uniformity, critical for repetitive testing.',
                  '<span class="inline-label">Typical Range</span>: 0-5%.',

                ],
              },
            ],
            photo: {
              src: "images/Wind Turbulence Intensity Characterization/wind tunnel.png",
              alt: "Wind tunnel turbulence sensing apparatus"
            }
          },
          {
            type: "sectionTitle",
            title: "Data Acquisition & Sensor Selection"
          },
          {
            type: "threeColumn",
            slightlyWideFirst: true,   // left column a bit wider (3:2)
            columns: [
              {
                heading: "DAQ Flowchart",
                bigHeading: true,
                diagram: {
                  src: "images/Wind Turbulence Intensity Characterization/daq-flowchart.svg",
                  alt: "DAQ flowchart: pressure taps to differential sensor, Teensy 4.1 DAQ, .txt log, MATLAB, display"
                },
                diagramBullets: [
                  '<span class="inline-label">Sensing</span> - Dynamic (inflow) and static (atmospheric) pressure are fed to a differential pressure sensor.',
                  '<span class="inline-label">Acquisition</span> - A Teensy 4.1 reads the analog signal, applies the sensor transfer function, and logs readings to a .txt file.',
                  '<span class="inline-label">Processing</span> - MATLAB imports the data over USB, applies a low-pass filter (LPF), and converts pressure to velocity.',
                ]
              },
              {
                // right side: two stacked cards
                cards: [
                  {
                    heading: "Sensor Selection",
                    bigHeading: true,
                    bubbleHeading: true,
                    description: 'Selected the <a href="pdf/spec.pdf" target="_blank" rel="noopener">1INCH-Dx-4V-MINI</a>, a miniature amplified low-pressure differential sensor.',
                    bullets: [
                      '<span class="inline-label">Operating Pressure</span>: ±1 inH<sub>2</sub>O (±250 Pa)',
                      '<span class="inline-label">Nominal Span</span>: 4 V',
                      '<span class="inline-label">Linearity & Hysteresis Error</span>: δU<sub>lin,hyst</sub> = ±1.24 Pa',
                    ],
                  },
                  {
                    heading: "Performance Check",
                    bigHeading: true,
                    bubbleHeading: true,
                    description: "Are the lowest pressure readings buried in sensor noise?",
                    bullets: [
                      '<span class="inline-label">Lowest Test Speed</span>: 5.5 m/s ≈ 18.53 Pa dynamic pressure',
                      '<span class="inline-label">Sensor Error</span>: δU<sub>lin,hyst</sub> = ±1.24 Pa',
                    ],
                    result: "18.53 Pa ≫ 1.24 Pa (~15× the error band), so even the lowest-speed readings sit well above sensor error.",
                  }
                ]
              }
            ]
          },
          {
            type: "sectionTitle",
            title: "Test Overview"
          },
          {
            type: "threeColumn",
            columns: [
              {
                heading: "Shakedown Tests",
                description: "Completed shakedown tests to determine associate measurement error & uncertainty and confirm nominal wind tunnel flow conditions."
              },
              {
                heading: "Test 1 - TI vs. Fan Speed",
                description: "Collecting velocity measurements at three separate fan speeds to characterize TI changes by flow velocity."
              },
              {
                heading: "Test 2 - TI vs. Spatial Location",
                description: "Collecting velocity profile measurements across the vertical axis of the test section to map local turbulence intensity variations."
              }
            ]
          },
          {
            type: "sectionTitle",
            title: "Frequency Analysis & Error Profiling"
          },
          {
            type: "textPhotoCarousel",
            title: "FFT Analysis for Sample Rate and Filtration Selection",
            text: "Fast-Fourier Transforms (FFTs) were generated to identify artificial frequencies that are not reflective of true fluid nature. The first photo depicts the un-filtered FFT spectrum, while the second photo shows an added low-pass filter at 150Hz from a baseline measurement.",
            bullets: [
              '<span class="inline-label">Selected Sample Rate</span> - 1kHz, Provides adequate sampling for frequencies of interest (primarily < 100 Hz) given the Nyquist criterion (f < 500Hz).',
              '<span class="inline-label">Spike Frequency</span> - 377 Hz, Attributed to the natural frequency of the pitot tube.',
              '<span class="inline-label">Cutoff Frequency</span> - 150 Hz, Used a low-pass filter (Butterworth) to filter out the pitot tube natural frequency and high frequency sensor noise.',
            ],
            photos: [
              {
                src: "images/Wind Turbulence Intensity Characterization/fft1.png",
                alt: "FFT spectrum placeholder — replace with the real FFT plot in images/"
              },
              {
                src: "images/Wind Turbulence Intensity Characterization/fft2.png",
                alt: "Wavelet transform placeholder — replace with the real wavelet plot in images/"
              }
            ],
          },
          {
            type: "threeColumn",
            title: "Error Profile",
            columns: [
              {
                number: "1",
                heading: "Precision",
                description: "Bounds the spread of repeated readings about the mean at a given confidence level.",
                formula: "U<sub>precision</sub> = ±z<sub>α/2</sub>σ<sub>x</sub>"
              },
              {
                number: "2",
                heading: "Drift",
                description: "Captures bias introduced by the sensor reading shifting between the start and end of a test.",
                formula: "δU<sub>drift,bias</sub> ≈ ±|x̄<sub>final</sub> − x̄<sub>initial</sub>|"
              },
              {
                number: "3",
                heading: "Sensitivity",
                description: "Accounts for combined linearity and hysteresis error as a percentage of full-scale sensor output.",
                formula: "δU<sub>lin,hyst</sub> = ±(0.25/100)FS<sub>sensor</sub>"
              }
            ]
          },
          {
            type: "sectionTitle",
            title: "Test Results"
          },
          {
            type: "threeColumn",
            splitCards: true,
            columns: [
              {
                heading: "Test 1 Results",
                description: "As shown below, the TI is much larger at lower fan speeds, but maintains acceptable ranges. The turbulence intensity jump at 20Hz was concluded to be attributed to sensor noises & sensitivity errors becoming more dominant in the resulting sensor signal. ",
                photo: {
                  src: "images/Wind Turbulence Intensity Characterization/tifreq.png",
                  alt: "Test 1 velocity fluctuation results"
                }
              },
              {
                heading: "Test 2 Results",
                description: "As shown below, the TI shows a noticeable increase at the edges of the test section, primarily due to lower velocities at the centre of flow. This was concluded to be attributed to limited flow profile settlement from the fan. Regardless, the TI maintains an acceptable range.",
                photo: {
                  src: "images/Wind Turbulence Intensity Characterization/tipos.png",
                  alt: "Test 2 DOE results"
                }
              }
            ]
          },
          {
            type: "link",
            text: "To see in-depth results of shakedown tests, FFT/wavelets, error calculations, and TI calculations, click the link to the report."
          }
        ]
      }
    },
    {
      id: "industrial-wrench-profile",
      icon: "",
      title: "Industrial Wrench Profile Optimization",
      image: "images/Industrial Wrench Profile Optimization/portfolio3.png",
      tags: ["Analysis (FEA/CFD)"],
      summary: "Topology-informed profile optimization of an industrial wrench under load.",
      detail: "",
      link: "",
      format: "format1",
      format1: {
        heroImage: "images/Industrial Wrench Profile Optimization/closeup.png",
        reportLink: "pdf/feaproj.pdf",
        primaryTheme: {
          title: "Project Overview",
          intro: "This project involved the optimization of a standard wrench profile subject to specified torque under known geometric constraints and allowable stress and deflection limits. A total of five design optimizations were completed in ANSYS.",
        },
        sections: [
          {
            type: "sectionTitle",
            title: "Problem Definition"
          },
          {
            type: "textPhotoSplit",
            title: "Problem Definition",
            narrowText: true,
            text: "The rough outline of the wrench is shown to the right, where dashed lines show geometry that can be modified such that experienced stresses and deflection do not exceed allowable limits.",
            photo: {
              src: "images/Industrial Wrench Profile Optimization/initialdiagram.png",
              alt: "Loading and boundary condition diagram placeholder — replace with images/wrench-diagram.png"
            }
          },
          {
            type: "threeColumn",
            columns: [
              {
                heading: "Design Constraints",
                bullets: [
                  '<span class="inline-label">Material Properties</span>: Yield Stress = 163MPa, Poisson\'s Ratio = 0.3, Young\'s Modulus = 210GPa',
                  '<span class="inline-label">Deflection Limit</span>: < 0.5mm',
                  '<span class="inline-label">Geometric Constraints</span>: L = 92mm, d = 8.5mm',
                ]
              },
              {
                heading: "Assumptions",
                bullets: [
                  '<span class="inline-label"></span> Vertical loading applied at the handle to represent the applied hand force.',
                  '<span class="inline-label"></span> Fixed boundary condition applied at the jaw contact surfaces (bolt/nut interface).',
                ]
              }
            ]
          },
          {
            type: "sectionTitle",
            title: "Initial Case"
          },
          {
            type: "resultsSplit",
            photos: [
              {
                src: "images/Industrial Wrench Profile Optimization/startstress.png",
                alt: "Initial model deflection result placeholder — replace with images/wrench-initial-defl.png"
              },
              {
                src: "images/Industrial Wrench Profile Optimization/startdefl.png",
                alt: "Initial model stress result placeholder — replace with images/wrench-initial-stress.png"
              }
            ],
            table: {
              headers: ["Volume (mm³)", "Number of Elements", "Number of Nodes", "Max Stress (MPa)", "Max Deflection (mm)"],
              values: ["2651.3", "4967", "15962", "296.91", "0.7565"],
              highlightCols: [3, 4],
              highlightType: "bad"
            },
            bulletsTitle: "Observations & Changes",
            bullets: [
              '<span class="inline-label">Observations</span>: Yields at the cutouts due to high stress concentration, the inner jaw from worst-case rigidity due to fixed boundary conditions, and at the ends of the arm due to bending.',
              '<span class="inline-label">Changes</span>: Add additional material around the cutout location and the arm to reduce local stress and improve bending strength, and a smoother transition to the jaw section to smoothen stress gradients.',
            ]
          },
          {
            type: "sectionTitle",
            title: "Final Iteration"
          },
          {
            type: "resultsSplit",
            photos: [
              {
                src: "images/Industrial Wrench Profile Optimization/finalstress.png",
                alt: "Final model deflection result placeholder — replace with images/wrench-final-defl.png"
              },
              {
                src: "images/Industrial Wrench Profile Optimization/finaldefl.png",
                alt: "Final model stress result placeholder — replace with images/wrench-final-stress.png"
              }
            ],
            table: {
              headers: ["Volume (mm³)", "Number of Elements", "Number of Nodes", "Max Stress (MPa)", "Max Deflection (mm)"],
              values: ["4306.3", "7939", "24755", "160.93", "0.1983"],
              highlightCols: [3, 4]
            },
            bulletsTitle: "Observations",
            bullets: [
              '<span class="inline-label">Simulation Result</span>: The final iteration contained strengthening in all the proposed areas, meeting both stress and deflection limitations, but resulting in a near 2x volume increase. Majority of strengthening was due to stresses at the inner jaw.',
              '<span class="inline-label">Checks</span>: To ensure stresses at the inner jaw were correct, radii were applied to the inner jaw edges to remove singularities, and a mesh sensitivity was completed to confirm convergence.',
            ]
          },
          {
            type: "threeColumn",
            photoHeight: "large",
            columns: [
              {
                heading: "Sensitivity Analysis",
                bubbleHeading: true,
                textFirst: true,
                photos: [
                  {
                    src: "images/Industrial Wrench Profile Optimization/sensanal.png",
                    alt: "Sensitivity analysis result placeholder — replace with images/wrench-sens-analysis.png",
                    contain: true
                  },
                  {
                    src: "images/Industrial Wrench Profile Optimization/closeup.png",
                    alt: "Second sensitivity analysis result placeholder — replace with images/wrench-sens-analysis-2.png",
                    contain: true
                  }
                ],
                description: "A mesh sensitivity analysis was completed to confirm convergence of correct stress results at designed areas, specifically at the inner jaw of the wrench. This was an expected area of failure due to high rigidity at the region from fixed boundary conditions."
              }
            ]
          },
          {
            type: "link",
            text: "To see the full FEA methodology, mesh convergence, and calculations, click the link to the report."
          }
        ]
      }
    },
    /*
    {
      id: "spoiler-downforce",
      icon: "",
      title: "Spoiler Downforce Optimization",
      image: "images/portfolio5.png",
      tags: ["Analysis (FEA/CFD)"],
      summary: "Starting July 2026",
      details: "Parametric CAD model of a rear spoiler, iterated against CFD-predicted downforce and drag coefficients across angle-of-attack sweeps. FEA used to confirm the optimized profile meets stiffness requirements under aerodynamic loading.",
      link: "",
    },
    */
  
    {
      id: "cubesat-tracking-estimation",
      icon: "",
      title: "Structural-Attitude Coupling in Flexible CubeSAT Control",
      image: "images/Structural-Attitude Coupling in Flexible CubeSAT Control/Screenshot 2026-10-25 164404.png",
      tags: ["In Progress", "Research", "Sensing & Data Analysis"],
      summary: "Starting September 2026",
      details: "This project involves both the research and experimentation of flexible satellite control systems. My research focuses on the characterization of modal behavior and dynamic response parameters due to the addition of solar panels to a pre-existing CubeSAT design.",
      link: "",
      format: "format1",
      format1: {
        collaboration: {
          logo: "images/Structural-Attitude Coupling in Flexible CubeSAT Control/Screenshot 2026-10-25 164404.png",
          logoAlt: "CubeSat on attitude control test platform",
          partner: "Intelligent and Cognitive Engineering Lab (ICE), McMaster University",
        },
        primaryTheme: {
          title: "Project Overview",
          bullets: [
            "This project involves both the research and experimentation of flexible satellite control systems.",
            "My research focuses on the characterization of modal behavior and dynamic response parameters due to the addition of solar panels to a pre-existing CubeSAT design.",
            "The goal of the project is to determine critical geometric parameters where rigid-body assumptions in active controls can no longer prevent unwanted oscillations due to coupled elastic vibration from the solar panels.",
          ],
        },
        sections: [
          /* ---- TIMELINE — one column per phase (add/remove up to 3) ---- */
          {
            type: "sectionTitle",
            title: "Research Project Completion Timeline",
            noNumber: true   // overview, not one of the numbered phases
          },
          {
            type: "threeColumn",
            popup: true,   // click a phase to open its details in a pop-up
            columns: [
              {
                number: "Stage 1",
                heading: "Literature Survey",
                description: "Sept/Oct 2026",
                bullets: [
                  'Reviewed the design of the test apparatus (NACS - Nanosatellite Attitude Control System)',
                  'Researched effects of flexible solar panels on rigid-body control systems',
                ],
                docLink: { href: "pdf/survey_final.pdf", text: "View Literature Survey (PDF)" },
              },
              {
                number: "Stage 2",
                heading: "Mounting Design",
                description: "Oct/Nov 2026",
                bullets: [
                  'Designing an adaptive mount for varying panel sizes, based on industry flexible appendage mounting practices',
                  'Outlining test procedures and shakedowns',
                  'Identifying system data needed to characterize dynamic response',
                ]
              },
              {
                number: "Stage 3",
                current: true,   // highlights this phase as the one in progress
                heading: "Testing & Analysis",
                description: "Nov/Dec 2026",
                bullets: [
                  'Running tests and analysing response data',
                  'Determining critical geometric parameters',
                  'Proposing adaptive control methods to improve performance in future iterations',
                ]
              }
            ]
          },

          /* ---- 1. LIT SURVEY RESULTS: SYSTEM ID & CONTROL ARCHITECTURE ---- */
          {
            type: "sectionTitle",
            title: "Offline Parameter Identification Modeling Workflow & Closed-Loop Design Integration - Results of Literature Survey",
            number: "1."   // matches timeline Stage 1
          },
          {
            type: "threeColumn",
            flat: true,   // no inner card boxes
            // overview text, shown in a drop-down at the top of this section
            introDropdown: "Section Overview",
            introLink: { href: "pdf/survey_final.pdf", text: "View Literature Survey (PDF)" },   // box above the overview
            introSide: true,   // PDF link + overview in a column to the right of the flowchart
            intro: "This section outlines both offline and closed-loop methods for flexible satellite control as outlined in my literature survey (linked above). Offline, open-loop tests are used to determine dynamic parameters corresponding to both the rigid components of the design (the base of the CubeSAT), and flexible components (solar panels). Researched closed-loop control methods include the SMC (Sliding Mode Controller), RBFNN (Radial Basis Function Neural Network) to model non-linear system dynamics and disturbance torques. These methods communicate with the reaction wheel to adjust the satellite attitude setpoint and prevent oscillation.",
            columns: [
              {
                // full width so the chart is large enough to read
                heading: "Identification & Control Flowchart",
                bigHeading: true,
                diagram: {
                  src: "images/Structural-Attitude Coupling in Flexible CubeSAT Control/control-flowchart.svg",
                  alt: "Flowchart: open-loop test data identified offline with RLS and OKID/ERA into a rigid-flexible state-space model, used to design the closed-loop SMC/RBFNN attitude controller"
                },
              }
            ]
          },

          /* ---- MOUNTING DESIGN CONCEPTS ---- */
          {
            type: "sectionTitle",
            title: "Mounting Design Concepts",
            number: "2.1"   // under timeline Stage 2
          },
          {
            type: "threeColumn",
            gridColumns: "1fr 1.6fr",   // narrow left stack, larger sketch on the right
            stretchLastCard: true,   // requirements card fills down to the sketch's bottom
            columns: [
              {
                // left side: main idea sketch above the requirements
                cards: [
                  {
                    photoCard: {
                      src: "images/Structural-Attitude Coupling in Flexible CubeSAT Control/conceptsketch2.png",
                      alt: "Main idea sketch: panel mounts must adjust to plate width and thickness"
                    }
                  },
                  {
                    heading: "Design Requirements",
                    bigHeading: true,
                    bubbleHeading: true,
                    bullets: [
                      '<span class="inline-label">Fixed at the end only</span> - The panel is held only at its end so its flexibility can be assessed.',
                      '<span class="inline-label">Adjustable</span> - Mounts must adapt to different panel widths and thicknesses.',
                      '<span class="inline-label">Easily replaceable</span> - Panels are swapped often across many tests with varied plate dimensions and thicknesses.',
                      '<span class="inline-label">3D printable</span>',
                    ]
                  }
                ]
              },
              {
                // right side: shown at full column width
                photoCard: {
                  src: "images/Structural-Attitude Coupling in Flexible CubeSAT Control/conceptsketch1.png",
                  alt: "Design concepts: idea 1 horizontal slot with C-clamp, idea 2 vertical slot (selected)"
                }
              }
            ]
          },

          /* ---- FINAL MOUNTING DESIGN ---- */
          {
            type: "sectionTitle",
            title: "Final Mounting Design",
            number: "2.2"
          },
          {
            type: "threeColumn",
            columns: [
              {
                // left side: slideshow of the two renders
                slideshow: [
                  {
                    src: "images/Structural-Attitude Coupling in Flexible CubeSAT Control/finaldesign1.png",
                    alt: "Final mount render with truss supports and fastened panel"
                  },
                  {
                    src: "images/Structural-Attitude Coupling in Flexible CubeSAT Control/finaldesign2.png",
                    alt: "Section view of the bolted panel stack through the vertical slot"
                  }
                ]
              },
              {
                // right side: justification, updates, and drawing link
                cards: [
                  {
                    heading: "Why This Concept?",
                    bigHeading: true,
                    bubbleHeading: true,
                    bullets: [
                      '<span class="inline-label">Simple & cost efficient</span> - All materials are available in-house.',
                      '<span class="inline-label">Fits the mounting area</span> - A horizontal slot was difficult to implement in the thin mounting area, so the vertical slot works much better.',
                    ],
                  },
                  {
                    heading: "Additional Design Updates",
                    bigHeading: true,
                    bubbleHeading: true,
                    bullets: [
                      '<span class="inline-label">Truss design</span> - Lowers print time and mass while maintaining strength.',
                      '<span class="inline-label">Flange</span> - Stabilizes the panel while it is being fastened in.',
                      '<span class="inline-label">Wider slot</span> - Accounts for the high tolerances of laser-cut acrylic.',
                    ],
                  },
                  {
                    link: { href: "", text: "View Engineering Drawing" }   // TODO: add drawing PDF path
                  }
                ]
              }
            ]
          },
        ]
      }
    },
    /*
    {
      id: "other-fea-cfd-studies",
      icon: "",
      title: "Other FEA/CFD Studies",
      image: "",
      tags: ["Analysis (FEA/CFD)"],
      summary: "A running collection of smaller FEA/CFD studies and coursework.",
      details: "Smaller, self-contained studies that don't warrant their own card yet — add new sub-projects here as they're finished, or split one out into its own card later.",
      link: "",
    },
    */

    /* PROJECT_TEMPLATE — copy below this line to add a new project
    {
      id: "your-project-slug",
      icon: "",
      title: "Project Title",
      image: "",
      tags: ["Tag1", "Tag2"],
      summary: "One sentence summary.",
      details: "Longer description of what you did, why, and the outcome.",
      link: "",
    },
    */
  ],
}

/* -----------------------------------------------------------------------
   TAG COLORS
   Pre-set colors for the tags already in use. Anything not listed here
   automatically gets a color from FALLBACK_TAG_COLORS (same color every
   time, picked deterministically from the tag name) so new tags never
   look broken.
   ----------------------------------------------------------------------- */
const TAG_COLORS = {
  "Design, Build & Test": { bg: "#522019", fg: "#d1d8df" },
  Automotive:   { bg: "#1e3a52", fg: "#d1d8df" },
  "Analysis (FEA/CFD)":    { bg: "#24443f", fg: "#d1d8df" },
  "Sensing & Data Analysis":   { bg: "#441c2f", fg: "#d1d8df" },
  DOE:       { bg: "#141f2b", fg: "#ffffff" },
  Aerodynamics: { bg: "#1b3a4b", fg: "#d1d8df" },
  "In Progress": { bg: "#3a3526", fg: "#e0d8c0" },
  Research:     { bg: "#2f2b3a", fg: "#d1d8df" },

};

const FALLBACK_TAG_COLORS = [
  { bg: "#1e3a52", fg: "#d1d8df" },
  { bg: "#2d3a47", fg: "#d1d8df" },
  { bg: "#3d4f5f", fg: "#d1d8df" },
];

function colorForTag(tag) {
  if (TAG_COLORS[tag]) return TAG_COLORS[tag];
  let hash = 0;
  for (let i = 0; i < tag.length; i++) hash = (hash * 31 + tag.charCodeAt(i)) >>> 0;
  return FALLBACK_TAG_COLORS[hash % FALLBACK_TAG_COLORS.length];
}
