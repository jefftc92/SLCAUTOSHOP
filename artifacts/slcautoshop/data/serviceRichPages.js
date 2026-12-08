'use strict';
// Rich, trust-first page content for selected pages, keyed by slug.
// Service+city pages render through views/service-geo.ejs. The South Salt Lake
// service pages that have an entry here render through views/service-detail.ejs.
// {{CITY}} is not used; copy is authored per page. Bullets may be a string or {title,text}.

const serviceRichPages = {
  'brake-service-near-taylorsville-ut': {
    reviewKeywords: ['brake', 'rotor', 'pad'],
    heroTagline: 'Honest Quotes, No Upsells',
    heroParagraphs: [
      `There is a tire chain or oil-change shop on every corner of 5400 South and Redwood Road. Taylorsville drivers still make the 10-minute drive east to Scott's Auto & Clutch Repair for one simple reason: we don't pressure you into parts you don't need once your wheels are off.`,
      `We inspect your brakes, measure your pads and rotors, show you what is actually worn, and give you a straight written price. Our rates are typically 20% to 40% less than dealers and chain shops. No gimmicky coupons. No front-counter salespeople working on commission. Just honest brake work backed by a 2-year parts and labor warranty.`
    ],
    heroBullets: [
      { title: 'Free Brake Inspection', text: 'before you spend a dime' },
      { title: 'Same-Day Service', text: 'on most brake jobs (1 to 2 hours for pads)' },
      { title: '35+ Years in Business', text: 'family-owned in South Salt Lake since 1990' }
    ],
    heroCtas: [
      { label: 'Call (801) 485-4089 for a Straight Answer', href: 'tel:+18014854089', primary: true },
      { label: 'Text Us About Your Brakes', href: 'sms:8014854089' }
    ],
    sections: [
      {
        heading: `Why Taylorsville Drivers Skip 5400 South and Drive 10 Minutes to Scott's`,
        paragraphs: [`A 10-minute drive east on 4700 South or 5400 South is worth it when it saves you $200 to $400 and keeps you from coming back in six months with shaking brakes.`],
        bullets: [
          { title: 'No Bait-and-Switch Quotes', text: 'National chains advertise cheap brake specials to get your car in the door, then pile on extra parts and services once your wheels are off. We inspect your brakes first, show you what is actually worn out, and only quote what your car needs.' },
          { title: 'Fixed Right the First Time', text: 'Chain shops often cut corners to keep their margins up, even when they install brand-new parts. Skipping small steps like cleaning and lubricating the moving hardware or checking your brake fluid leads to uneven wear and a shaking steering wheel on I-215 six months later. We take care of those details on every job and still get most brake repairs finished the same day.' },
          { title: 'You Talk to the People Fixing Your Car', text: `No sales pitches, no surprise shop fees, and no scare tactics. We have kept our doors open in South Salt Lake since 1990 by earning repeat customers and referrals, not by squeezing every dollar out of a one-time visit.` }
        ],
        afterParagraphs: [`<strong>Already got a high brake quote in Taylorsville?</strong> If another shop just told you that you need $1,000 or more in brake work, don't pay for it until you get a second opinion. Call (801) 485-4089 or text us what they quoted. We will inspect your brakes for free, tell you what actually needs to be fixed today versus what can wait, and give you a fair written quote.`]
      },
      {
        heading: 'What to Tell Us When You Call',
        intro: 'Specific details help us find the problem faster during your inspection:',
        bullets: [
          { title: 'When the noise happens', text: 'Does it squeal only on cold mornings backing out of the driveway, or every time you slow down on 5400 South?' },
          { title: 'What the pedal feels like', text: 'Pulsing or shaking at highway speeds on I-215 usually points to uneven rotors. A soft or sinking pedal points to air or moisture in the brake lines.' },
          { title: 'Whether the car pulls', text: 'Pulling left or right when you brake often means a sticking brake part, not just worn pads.' }
        ]
      },
      {
        heading: 'What Our Brake Inspection and Service Covers',
        intro: 'Every brake visit starts with a full inspection of all four wheels before we recommend any parts:',
        bullets: [
          { title: 'Brake Pad Measurement', text: 'Checking both inner and outer pads so we catch uneven wear early.' },
          { title: 'Rotor Inspection', text: 'Measuring thickness and checking for warping to see if your rotors can be resurfaced or need to be replaced.' },
          { title: 'Caliper and Hardware Service', text: 'Cleaning and lubricating the moving parts on every brake job so one pad does not drag and ruin your new brakes.' },
          { title: 'Brake Fluid and Lines', text: 'Checking fluid condition and inspecting hoses and lines for leaks.' },
          { title: 'Right Pads for Utah Driving', text: 'Matching ceramic, semi-metallic, or factory-style pads to how you actually drive, whether that is valley stop-and-go traffic, heavy SUVs and trucks, or canyon descents.' }
        ],
        link: { text: 'See Full Brake Service Details', href: '/services/brake-service-near-south-salt-lake-ut' }
      },
      {
        heading: '10 Minutes from Taylorsville. Back on the Road Today.',
        paragraphs: [
          'We are at 144 W Crystal Ave, South Salt Lake, UT 84115, just off I-15 and 3300 South, 5 miles from Taylorsville. Most customers drop off on their way to work or wait while we finish a standard pad replacement in 1 to 2 hours.',
          'Don\'t wait until a squeak turns into a rotor replacement. Catching worn pads early is the cheapest brake repair you will ever pay for.'
        ],
        ctas: [
          { label: 'Call (801) 485-4089', href: 'tel:+18014854089', primary: true },
          { label: 'Text Us Now', href: 'sms:8014854089' }
        ],
        hoursLine: 'Mon-Fri 9:00 AM to 5:30 PM | Sat by appointment | Free towing on repairs over $1,000'
      }
    ],
    faqAddition: {
      q: 'Is it worth driving from Taylorsville to South Salt Lake for brake repair?',
      a: `For most Taylorsville drivers, we are a 10-minute drive east on 4700 South or 5400 South. Customers make the short trip because we inspect and measure everything before quoting, don't push parts you don't need, and back every brake job with a 2-year parts and labor warranty. Most brake jobs are finished the same day.`
    }
  },

  'transmission-repair-near-taylorsville-ut': {
    reviewKeywords: ['transmission', 'trans ', 'driveline', 'shift'],
    heroParagraphs: [
      `When your transmission starts slipping, shifting hard, or hesitating, the first thought is always the same: "Am I about to get hit with a $5,000 bill?"`,
      `Taylorsville drivers skip the dealerships and transmission chains and make the 10-minute drive east to Scott's Auto & Clutch Repair because we don't jump straight to selling you a rebuild. Many transmission problems come down to old fluid, a bad sensor, or a single worn part that costs a fraction of a replacement. We test-drive your car, run a computer scan, check the fluid, and show you what is actually wrong before we quote a dollar.`
    ],
    heroBullets: [
      { title: 'Least Expensive Fix First', text: 'we check your fluid, sensors, and individual parts before ever recommending a rebuild' },
      { title: '20% to 40% Less Than Dealer Rates', text: 'with a written quote upfront' },
      { title: 'Free Towing from Taylorsville', text: 'on any repair over $1,000' },
      { title: '2-Year Parts and Labor Warranty', text: 'from a shop family-owned since 1990' }
    ],
    heroCtas: [
      { label: 'Call (801) 485-4089 for a Straight Answer', href: 'tel:+18014854089', primary: true },
      { label: 'Text Us About Your Transmission', href: 'sms:8014854089' }
    ],
    sections: [
      {
        heading: `Why Taylorsville Drivers Skip the Chains and Drive 10 Minutes to Scott's`,
        paragraphs: ['There are plenty of oil-change shops, tire chains, and national franchises along 5400 South and Redwood Road. For a transmission problem, going to the wrong shop can easily cost you thousands.'],
        bullets: [
          { title: `We Don't Push Rebuilds You Don't Need`, text: `Dealerships and big transmission chains often recommend a full replacement as their default answer. We diagnose the real cause first. If your car just needs fresh fluid or a single replacement part, we won't try to sell you a rebuild.` },
          { title: 'No Pushy Transmission Flushes', text: 'Oil-change shops love selling transmission flushes to every car that comes in. On a high-mileage or neglected transmission, forcing fluid through the system can stir up debris and make shifting worse. We check your fluid color, smell, and service history first, then recommend the safest option for your car.' },
          { title: 'Automatic, Manual, and 4WD Under One Roof', text: `Whether you drive an automatic commuter car, a stick shift, or a truck or SUV that won't engage four-wheel drive, we diagnose and repair it in-house. You talk directly to the people working on your vehicle, with no sales pitches and no surprise shop fees.` },
          { title: `Can't Drive It Across I-15? We Cover the Tow`, text: 'If your transmission is slipping badly or won\'t go into gear, driving it 5 miles from Taylorsville can turn a smaller repair into a full replacement. Call us first. If your repair totals over $1,000, we cover the tow truck to our shop.' }
        ],
        afterParagraphs: [`<strong>Just got told you need a $4,000+ transmission replacement?</strong> Don't pay for a rebuild until you get a second opinion. Call (801) 485-4089 or text us what the other shop found. We will run our own road test, scan, and fluid check, then give you an honest breakdown of your options and a fair written quote.`]
      },
      {
        heading: 'What to Tell Us When You Call',
        intro: 'A few quick details help us narrow down the problem before we even put your car on a lift:',
        bullets: [
          { title: 'When it acts up', text: 'Does it hesitate only when the car is cold in the morning, or after you have been driving on I-215 for 20 minutes?' },
          { title: 'What it feels like', text: 'Does the engine rev up without the car speeding up, does it jerk between gears, or does it shake around 30 to 50 mph?' },
          { title: 'Warning lights or leaks', text: 'Is your check engine light on, or have you noticed red or dark brown fluid under the car in your driveway?' }
        ]
      },
      {
        heading: 'What Our Transmission Inspection and Repair Covers',
        intro: 'Every transmission visit starts with a real diagnosis: a road test to feel the problem firsthand, a full computer scan, and a physical fluid check. From there, we handle everything from routine maintenance to major repairs:',
        bullets: [
          'Transmission Fluid & Filter Service',
          'Road Test & Computer Scan',
          'Shift Sensor & Solenoid Replacement',
          'Torque Converter & Valve Body Repair',
          'Full Transmission Rebuilds & Replacements',
          'Manual Transmission & Clutch Repair',
          '4WD / AWD Transfer Case Service & Repair',
          'Transmission Mount Replacement'
        ],
        link: { text: 'See Full Transmission Repair Details', href: '/services/transmission-repair-near-south-salt-lake-ut' }
      },
      {
        heading: '10 Minutes from Taylorsville. Straight Answers Before You Spend a Dime.',
        paragraphs: [
          'We are at 144 W Crystal Ave, South Salt Lake, UT 84115, 5 miles east of Taylorsville via 4700 South or 5400 South to I-15.',
          'Catching a shifting problem early is the best way to avoid a full rebuild. If your car feels off, give us a call before it leaves you stranded.'
        ],
        ctas: [
          { label: 'Call (801) 485-4089', href: 'tel:+18014854089', primary: true },
          { label: 'Text Us Now', href: 'sms:8014854089' }
        ],
        hoursLine: 'Mon-Fri 9:00 AM to 5:30 PM | Sat by appointment | Free towing on repairs over $1,000'
      }
    ],
    faqAddition: {
      q: 'Is it safe to drive from Taylorsville to South Salt Lake with a transmission problem?',
      a: 'If your transmission is just shifting slightly rough or shaking at highway speeds, a 10-minute drive east on 4700 South or 5400 South is usually fine. If it is slipping badly, revving without moving, or refusing to go into gear, stop driving it. Call (801) 485-4089 and we will help you arrange a tow. Any repair over $1,000 includes free towing to our shop.'
    }
  },

  'check-engine-light-engine-repair-near-taylorsville-ut': {
    reviewKeywords: ['check engine', 'engine light', 'engine', 'misfire', 'code', 'diagnos'],
    heroTagline: 'Real Answers, Not Guesswork',
    heroParagraphs: [
      `There are plenty of repair shops and national chains along 5400 South and Redwood Road. Taylorsville drivers still make the 10-minute drive east to Scott's Auto & Clutch Repair because we take the time to properly inspect your car before recommending parts.`,
      `Too many shops plug in a scanner, read the code, and start replacing the first part it mentions. When the light comes right back on a week later, you end up paying twice. We test the system, check how the engine is running in real time, and walk you through what we found before you spend a dime.`
    ],
    heroBullets: [
      { title: 'Thorough Diagnostics', text: 'we inspect the system instead of just swapping parts based on a code' },
      { title: '20% to 40% Less Than Dealer Rates', text: 'with a written quote upfront' },
      { title: 'Salt Lake County Emissions Ready', text: 'we fix the actual problem so your car passes' },
      { title: 'Free Towing from Taylorsville', text: 'on repairs over $1,000' },
      { title: '2-Year Parts and Labor Warranty', text: 'from a shop family-owned since 1990' }
    ],
    heroCtas: [
      { label: 'Call (801) 485-4089 for a Straight Answer', href: 'tel:+18014854089', primary: true },
      { label: 'Text Us About Your Check Engine Light', href: 'sms:8014854089' }
    ],
    sections: [
      {
        heading: `Why Taylorsville Drivers Skip the Local Chains and Drive 10 Minutes to Scott's`,
        paragraphs: ['When your check engine light is on, going to a shop that rushes the diagnosis is the fastest way to waste hundreds of dollars.'],
        bullets: [
          { title: 'We Look Past the Code', text: 'A check engine code only tells a mechanic which system noticed a problem, not which part failed. Some shops read the code and immediately quote the most obvious sensor. We test the system and inspect the parts first so we are recommending the right repair, not just the first thing on a code printout.' },
          { title: 'No Steep Fees Just to Get an Answer', text: 'Dealerships and chain shops often charge $150 or more just to plug in a scanner and hand you a high estimate. We scan your car, inspect the problem, and give you a straight written quote before you spend a dime, with rates typically 20% to 40% below dealer prices.' },
          { title: 'Pass Your Emissions Test the First Time', text: `Clearing a check engine light without fixing the problem will not get you through a Salt Lake County emissions test. The testing station can see the car's computer was just reset and will turn you away. We fix the actual problem so your car is ready to pass.` },
          { title: 'You Talk to the People Fixing Your Car', text: 'No sales pitches, no surprise shop fees, and no scare tactics. We have been family-owned in South Salt Lake since 1990, and we earn repeat customers by fixing cars right the first time.' }
        ],
        afterParagraphs: [`<strong>Another shop already "fixed" your check engine light, and it came right back on?</strong> Stop paying for repairs that don't solve the problem. Call (801) 485-4089 or text us what they replaced. We will run a proper inspection, find out why the light keeps returning, and give you a fair written quote to fix it for good.`]
      },
      {
        heading: 'What to Tell Us When You Call',
        intro: 'A few quick details help us narrow down the problem before we even open the hood:',
        bullets: [
          { title: 'Steady or flashing light', text: 'Let us know if the light is staying solid or flashing. If it is flashing, or if the car feels rough, pull over and call (801) 485-4089 before driving it further. Tell us what you are seeing and how the car is running so we can help you decide whether it is safe to drive over or if it should be towed. If it needs a tow and your repair totals over $1,000, we cover the tow to our shop.' },
          { title: 'How the car feels', text: 'Is it shaking at stop lights on 5400 South, losing power merging onto I-215, or burning through gas faster than normal?' },
          { title: 'Recent work or fuel stops', text: 'Did the light come on right after you filled up your gas tank, or shortly after another shop worked on your car?' }
        ]
      },
      {
        heading: 'What Our Check Engine and Engine Repair Service Covers',
        intro: 'Every visit starts with a full computer scan, a check of how the engine is running in real time, and a hands-on inspection of the parts involved. From there, we handle both minor sensor issues and major engine repairs:',
        bullets: [
          'Check Engine Light Scan & Full Diagnosis',
          'Oxygen (O2) Sensor Testing & Replacement',
          'Catalytic Converter Diagnosis & Replacement',
          'Engine Misfire Repair (Spark Plugs, Coils, Fuel Injectors)',
          'EVAP & Vacuum Leak Repair',
          'Intake Valve & Carbon Cleaning',
          'Engine Compression Testing',
          'Timing Belts, Timing Chains & Water Pumps',
          'Emissions Failure Diagnosis & Repair'
        ],
        link: { text: 'See Full Check Engine & Engine Repair Details', href: '/services/check-engine-light-engine-repair-near-south-salt-lake-ut' }
      },
      {
        heading: '10 Minutes from Taylorsville. Get a Straight Answer Today.',
        paragraphs: [
          'We are at 144 W Crystal Ave, South Salt Lake, UT 84115, 5 miles east of Taylorsville via 4700 South or 5400 South to I-15.',
          `Don't wait until a small issue turns into a major engine repair. Call us and let's find out what is actually going on.`
        ],
        ctas: [
          { label: 'Call (801) 485-4089', href: 'tel:+18014854089', primary: true },
          { label: 'Text Us Now', href: 'sms:8014854089' }
        ],
        hoursLine: 'Mon-Fri 9:00 AM to 5:30 PM | Sat by appointment | Free towing on repairs over $1,000'
      }
    ],
    faqAddition: {
      q: 'Why should I drive from Taylorsville to South Salt Lake for a check engine light?',
      a: `We are only 10 minutes east on 4700 South or 5400 South. Taylorsville drivers make the short trip because we inspect the car and explain what we found before quoting a dollar, our rates are 20% to 40% below dealer prices, and every repair is backed by a 2-year parts and labor warranty. If your car isn't safe to drive over, we also cover the tow on repairs over $1,000.`
    }
  },

  'clutch-repair-near-taylorsville-ut': {
    reviewKeywords: ['clutch', 'flywheel', 'gear', 'shift'],
    heroTagline: 'Dedicated Clutch Specialists Since 1990',
    heroParagraphs: [
      `Manual transmissions are getting rarer, and plenty of general repair chains along 5400 South and Redwood Road barely work on them anymore. Taylorsville drivers make the 10-minute drive east to Scott's Auto & Clutch Repair because clutches are literally in our name.`,
      `We have been diagnosing and repairing clutches in South Salt Lake since 1990. Not every slipping clutch or soft pedal means you need a full replacement. Sometimes the problem is a hydraulic leak, a worn cylinder, or a clutch that simply needs an adjustment. We inspect the whole clutch system first, explain what we found in plain English, and give you a written quote before any work begins.`
    ],
    heroBullets: [
      { title: 'Clutch Specialists Since 1990', text: 'over 35 years of hands-on manual transmission experience' },
      { title: '20% to 40% Less Than Dealer Rates', text: 'with a written quote upfront' },
      { title: 'Free Towing from Taylorsville', text: 'on repairs over $1,000' },
      { title: '2-Year Parts and Labor Warranty', text: 'on every clutch job' }
    ],
    heroCtas: [
      { label: 'Call (801) 485-4089 for a Straight Answer', href: 'tel:+18014854089', primary: true },
      { label: 'Text Us About Your Clutch', href: 'sms:8014854089' }
    ],
    sections: [
      {
        heading: `Why Taylorsville Drivers Skip General Shops and Drive 10 Minutes to Scott's`,
        paragraphs: ['Driving a stick shift in Taylorsville means constant stop-and-go at the lights on 5400 South, 4700 South, and Redwood Road, plus short merges onto I-215. When your clutch starts acting up, taking it to a shop that rarely works on manual transmissions is an expensive gamble.'],
        bullets: [
          { title: `Experience That General Chains Don't Have`, text: `Most chain shops and oil-change places focus on routine maintenance and rarely pull a manual transmission. We do clutch work every week on everyday commuter cars, 4WD trucks, and sports cars. When we pull the transmission, we also check the surrounding parts so you don't end up paying for the same labor twice six months later.` },
          { title: `We Don't Jump Straight to a Full Replacement`, text: `A soft pedal or trouble getting into gear does not always mean your clutch is worn out. We check the hydraulic system and pedal linkage first. If bleeding the fluid, making an adjustment, or replacing a cylinder solves the problem, we won't try to sell you a full clutch replacement.` },
          { title: 'Fair Pricing Without Dealership Markups', text: 'Dealerships charge top dollar for clutch labor. Our rates are typically 20% to 40% less than dealer prices, with no surprise shop fees and no commission-driven salespeople at the front counter.' },
          { title: 'Car Stuck in Taylorsville? We Can Cover the Tow', text: 'When a clutch gives out, you often cannot drive the car safely to the shop. Call us first. If your repair totals over $1,000, we cover the tow truck from Taylorsville to our shop in South Salt Lake.' }
        ],
        afterParagraphs: [`<strong>Got a high clutch quote from a dealership or another shop?</strong> Before you pay dealer prices, get a second opinion from a shop that specializes in clutches. Call (801) 485-4089 or text us what they quoted. We will inspect your clutch system, explain what your car actually needs, and give you a fair written estimate.`]
      },
      {
        heading: 'What to Tell Us When You Call',
        intro: 'A few quick details help us narrow down what is going on before we look at your car:',
        bullets: [
          { title: 'How the pedal feels', text: 'Does the clutch pedal feel unusually soft, sink to the floor, feel stiff, or catch much higher than it used to?' },
          { title: 'What happens when you shift', text: 'Is the engine revving without the car picking up speed, is it hard to push into gear, or do you hear grinding or squealing when you press the pedal?' },
          { title: 'Whether it is safe to drive', text: `If your car won't go into gear, smells like it is burning, or feels unpredictable in traffic, stop driving and call (801) 485-4089. Tell us what it is doing so we can help you decide whether it is safe to drive the 10 minutes over or if it should be towed.` }
        ]
      },
      {
        heading: 'What Our Clutch Inspection and Repair Covers',
        intro: 'Every visit starts with a thorough inspection of the clutch and hydraulic system before we recommend parts. From there, we handle everything from minor adjustments to complete replacements:',
        bullets: [
          'Complete Clutch Replacement',
          'Clutch Inspection & Road Testing',
          'Clutch Hydraulic Service (Master & Slave Cylinders)',
          'Clutch Fluid Flush & Bleeding',
          'Clutch Adjustment & Linkage Repair',
          'Flywheel Resurfacing & Replacement',
          'Throw-Out & Pilot Bearing Replacement',
          'Manual Transmission & Shifter Repair'
        ],
        link: { text: 'See Full Clutch Repair Details', href: '/services/clutch-repair-near-south-salt-lake-ut' }
      },
      {
        heading: '10 Minutes from Taylorsville. Road-Tested Before You Get the Keys Back.',
        paragraphs: [
          'We are at 144 W Crystal Ave, South Salt Lake, UT 84115, 5 miles east of Taylorsville via 4700 South or 5400 South to I-15. Every clutch job finishes with a real road test through all the gears so we know it drives right before you pick it up.',
          `Don't wait until your clutch leaves you stuck at a red light on Redwood Road. Call us and let's take a look.`
        ],
        ctas: [
          { label: 'Call (801) 485-4089', href: 'tel:+18014854089', primary: true },
          { label: 'Text Us Now', href: 'sms:8014854089' }
        ],
        hoursLine: 'Mon-Fri 9:00 AM to 5:30 PM | Sat by appointment | Free towing on repairs over $1,000'
      }
    ],
    faqOverride: [
      { q: 'Why should I drive from Taylorsville to South Salt Lake for clutch repair?', a: 'We are 5 miles east of Taylorsville via 4700 South or 5400 South, about a 10-minute drive. Taylorsville drivers make the short trip because clutch repair has been our specialty since 1990, our rates are typically 20% to 40% below dealer prices, and every job is backed by a 2-year parts and labor warranty.' },
      { q: `My clutch is slipping or won't go into gear. Can I drive it to your shop?`, a: 'Call (801) 485-4089 before driving it. Tell us what the car is doing so we can help you decide whether it is safe to make the short drive or if it should be towed. If your repair totals over $1,000, we cover the tow from Taylorsville to our shop.' },
      { q: 'Does a slipping clutch or soft pedal always mean I need a full clutch replacement?', a: 'Not always. A soft pedal or trouble shifting is often caused by air in the lines, low fluid, or a failing hydraulic cylinder rather than a worn-out clutch disc. We inspect the whole system first so you only pay for what your car actually needs.' },
      { q: 'My clutch shudders when I pull away from a stop. What does that mean?', a: 'Shudder when moving away from a stop can involve clutch friction surfaces, mounts, or other components. Note whether it happens when the vehicle is cold, warm, or carrying a load so we can check it under similar conditions.' }
    ]
  },

  'brake-service-near-riverton-ut': {
    reviewKeywords: ['brake', 'rotor', 'pad'],
    heroTagline: 'Honest Brake Work Worth the Drive North',
    heroParagraphs: [
      `Between the tire chains and oil-change shops along 12600 South and Redwood Road and the dealerships in Sandy and Draper, Riverton drivers have plenty of close options for brake work. People still make the 16-minute drive north on I-15 to Scott's Auto & Clutch Repair in South Salt Lake because we don't pressure you into parts you don't need once your wheels are off.`,
      `Whether you already commute north toward Salt Lake for work or just want a fair price on a family SUV or truck, we inspect your brakes first, show you what is actually worn, and give you a straight written quote before any work starts. Our rates are typically 20% to 40% less than dealerships and chain shops, and every brake job is backed by a 2-year parts and labor warranty.`
    ],
    heroBullets: [
      { title: 'Free Brake Inspection', text: 'before you spend a dime' },
      { title: 'Same-Day Service', text: 'on most brake jobs (1 to 2 hours for standard pad replacements)' },
      { title: 'Free Towing from Riverton', text: 'on repairs over $1,000' },
      { title: '35+ Years in Business', text: 'family-owned in South Salt Lake since 1990' }
    ],
    heroCtas: [
      { label: 'Call (801) 485-4089 for a Straight Answer', href: 'tel:+18014854089', primary: true },
      { label: 'Text Us About Your Brakes', href: 'sms:8014854089' }
    ],
    sections: [
      {
        heading: `Why Riverton Drivers Skip South Valley Chains and Head Up I-15 to Scott's`,
        paragraphs: ['A 12-mile drive up I-15 takes about 16 minutes in normal traffic. For Riverton drivers, that short trip often saves $200 to $400 and avoids the frustration of coming back months later with noisy or shaking brakes.'],
        bullets: [
          { title: 'No Bait-and-Switch Quotes', text: 'National chains advertise cheap brake specials to get your car in the door, then pile on extra parts and services once your wheels are off. We inspect your brake system first, show you what is actually worn out, and only quote what your vehicle needs.' },
          { title: 'No Cut Corners', text: 'Chain shops often skip the small prep work to save time and money, even when they install brand-new parts. When those details get skipped, new brakes wear out early, start squeaking again, or shake when you slow down. We take care of the whole job properly and still finish most brake repairs the same day.' },
          { title: 'Right Parts for Heavy Commutes and Family Vehicles', text: 'Riverton traffic means constant stops on 12600 South and Redwood Road, plus high-speed braking on Bangerter Highway and I-15. Heavy SUVs, minivans, and trucks wear through cheap brake pads fast. We match the right brake parts to how you actually drive instead of using the cheapest option on the shelf.' },
          { title: 'You Talk to the People Fixing Your Car', text: 'No front-counter salespeople working on commission, no sales pitches, and no surprise shop fees. We have stayed in business in South Salt Lake since 1990 by earning repeat customers and word-of-mouth referrals.' }
        ],
        afterParagraphs: [`<strong>Just got a $1,000+ brake quote in Riverton, Draper, or Sandy?</strong> Don't pay for it until you get a second opinion. Call (801) 485-4089 or text us what the other shop quoted. We will inspect your brakes for free, tell you what actually needs to be replaced today versus what can wait, and give you a fair written estimate.`]
      },
      {
        heading: 'What to Tell Us When You Call',
        intro: 'Before you hop on I-15 from Riverton, give us a call with a few quick details:',
        bullets: [
          { title: 'Whether it feels safe to drive', text: 'If your brakes are grinding, pulling to one side, feeling soft, or making you nervous in traffic, do not force a 12-mile freeway drive. Call (801) 485-4089 first and tell us what you are feeling so we can help you decide whether it is safe to drive over or if it should be towed. If it needs a tow and your repair totals over $1,000, we cover the tow to our shop.' },
          { title: 'When the noise or shaking happens', text: 'Does it squeal only when backing out of the driveway in the morning, or does your steering wheel shake when slowing down on I-15 or Bangerter Highway?' },
          { title: 'How the pedal feels', text: 'Let us know if you have to push the pedal farther down than usual, if it feels spongy, or if the car takes longer to stop.' }
        ]
      },
      {
        heading: 'What Our Brake Inspection and Service Covers',
        intro: 'Every visit starts with a thorough brake inspection before we recommend any parts:',
        bullets: [
          { title: 'Brake Pad Measurement', text: 'Checking both inner and outer pads to catch uneven wear early.' },
          { title: 'Rotor Inspection', text: 'Measuring thickness and checking for warping to see whether your rotors can be resurfaced or need replacement.' },
          { title: 'Caliper and Hardware Service', text: 'Cleaning and lubricating the moving parts on every job so one pad does not drag and ruin your new brakes.' },
          { title: 'Brake Fluid and Line Inspection', text: 'Checking fluid condition and looking over hoses and lines for leaks.' },
          { title: 'Right Parts for Your Vehicle', text: 'Matching ceramic, semi-metallic, or factory-style pads to your car, truck, or SUV and your daily driving.' }
        ],
        link: { text: 'See Full Brake Service Details', href: '/services/brake-service-near-south-salt-lake-ut' }
      },
      {
        heading: 'Straight Shot Up I-15 from Riverton. Back on the Road Today.',
        paragraphs: [
          'We are at 144 W Crystal Ave, South Salt Lake, UT 84115, 12 miles north of Riverton. Take 12600 South or Bangerter Highway to I-15 North, exit at 3300 South, and you are right at our shop. Many Riverton customers drop off on their morning commute or wait while we finish a standard pad replacement in 1 to 2 hours.',
          'Catching worn brakes early is the cheapest way to handle them. Call us before a small squeak turns into a much bigger repair.'
        ],
        ctas: [
          { label: 'Call (801) 485-4089', href: 'tel:+18014854089', primary: true },
          { label: 'Text Us Now', href: 'sms:8014854089' }
        ],
        hoursLine: 'Mon-Fri 9:00 AM to 5:30 PM | Sat by appointment | Free towing on repairs over $1,000'
      }
    ],
    faqAddition: {
      q: 'Is it worth driving 16 minutes from Riverton to South Salt Lake for brake repair?',
      a: `For most Riverton drivers, it is an easy trip straight up I-15 to the 3300 South exit, especially if you already commute north for work. Customers make the short drive because we inspect your brakes for free before quoting, don't push parts you don't need, charge 20% to 40% less than dealerships, and back every repair with a 2-year parts and labor warranty. If your car isn't safe to drive over, we also cover the tow on repairs over $1,000.`
    }
  },

  'catalytic-converter-service-near-south-salt-lake-ut': {
    reviewKeywords: ['catalytic', 'converter', 'emissions', 'exhaust'],
    heroTagline: 'Diagnosis First, Converter Last',
    heroParagraphs: [
      `When a catalytic code pops up, or the emissions test fails, the quote you hear first is almost always a new converter. That is one of the most expensive parts under the car, and a lot of the time it is not the part that failed.`,
      `South Salt Lake drivers bring that quote to Scott's Auto & Clutch Repair because we don't start with a converter. A P0420 or P0430, a rotten-egg smell, or a failed test can be an oxygen sensor, an exhaust leak, a gasket, or an engine problem that would ruin a new converter. We inspect the car, show you what is actually wrong, and write the quote before any work starts. Rates are typically 20% to 40% less than dealers. Every repair carries a 2-year parts and labor warranty from a shop family-owned since 1990.`
    ],
    heroBullets: [
      { title: 'Least Expensive Fix First', text: 'we check the O2 sensors, gaskets, and exhaust leaks before anyone talks about a new converter' },
      { title: '20% to 40% Less Than Dealer Rates', text: 'with a written quote upfront' },
      { title: '2-Year Parts and Labor Warranty', text: 'family-owned in South Salt Lake since 1990' },
      { title: 'Free Towing', text: 'on any repair over $1,000' }
    ],
    heroCtas: [
      { label: 'Call (801) 485-4089 for a Straight Answer', href: 'tel:+18014854089', primary: true },
      { label: 'Text Us About Your Converter', href: 'sms:8014854089' }
    ],
    sections: [
      {
        heading: 'Why a Catalytic Code Is Not an Automatic Converter Job',
        paragraphs: [`Muffler shops along State Street and 3300 South, and the dealers off I-15, often treat a catalytic code as a converter sale. Replacing the converter when a pipe, a gasket, a hanger, or an O2 sensor is the real problem does not fix the car. The new converter can fail the same way.`],
        bullets: [
          { title: `We Don't Sell a Converter for a Sensor or a Leak`, text: `A check engine light with a catalytic code names a system, not a part. We check the oxygen sensors, look for leaks and bad gaskets, and see whether the engine is running in a way that would cook a new converter. If a sensor, a pipe, or a gasket is the problem, that is the quote.` },
          { title: 'No Whole Exhaust for One Bad Piece', text: 'Some shops attach a full system to the converter quote because that is what they stock. We weld in-house. If the pipe around the failure is still solid, we repair that section. If the converter itself is bad, we replace the converter.' },
          { title: 'The Cause Gets Fixed Before a New Converter Goes On', text: 'A misfire or a rich-running engine will ruin the next converter the same way it ruined this one. We find that cause first so you are not paying for the same part twice.' },
          { title: 'You Talk to the People Doing the Work', text: 'No commission at the front counter and no surprise shop fees. We have been family-owned at 144 W Crystal Ave since 1990.' }
        ],
        afterParagraphs: [`<strong>Already holding a big converter quote?</strong> Don't pay for a replacement until you get a second opinion. Call (801) 485-4089 or text us the code and what the other shop found. We will inspect the car, tell you whether it is the converter or something smaller, and give you a written quote before any work starts.`]
      },
      {
        heading: 'What to Tell Us When You Call',
        intro: 'A few details on the phone save a lot of guessing once the car is here:',
        bullets: [
          { title: 'The code or the test result', text: 'Did the emissions test fail, or is the check engine light on with a P0420 or P0430?' },
          { title: 'What you smell or hear', text: 'Rotten-egg smell, a new rattle under the car, or exhaust noise that showed up overnight.' },
          { title: 'What the other shop quoted', text: 'Converter only, converter plus sensors, or a whole exhaust system.' }
        ]
      },
      {
        heading: 'What Our Catalytic Converter Inspection and Service Covers',
        intro: 'Every visit starts with an inspection before any price is quoted. We do not perform the official emissions test. We repair the fault the inspection finds, including pipes, gaskets, and hangers when those are the actual problem. The work includes:',
        bullets: [
          'Catalytic Converter Replacement',
          'O2 Sensor Replacement',
          'Anti-Theft Shield Installation',
          'Emissions Repair',
          'Exhaust Welding'
        ],
        link: { text: 'See Exhaust Repair Details', href: '/services/exhaust-repair-near-south-salt-lake-ut' }
      },
      {
        heading: 'Just off I-15 and 3300 South. A Straight Answer Before You Buy a Converter.',
        paragraphs: [
          'We are at 144 W Crystal Ave, South Salt Lake, UT 84115, between I-15 and State Street, a few minutes from the 3300 South exit. I-80 joins I-15 just north of here. Use Get Directions for the turns from wherever you are starting.',
          'If the light is on or you just failed emissions, call before you pay for a converter somewhere else. If the converter was cut off and the car is not safe to drive, call first. Repairs over $1,000 include the tow to our shop.'
        ],
        ctas: [
          { label: 'Call (801) 485-4089', href: 'tel:+18014854089', primary: true },
          { label: 'Text Us Now', href: 'sms:8014854089' }
        ],
        hoursLine: 'Mon-Fri 9:00 AM to 5:30 PM | Sat by appointment | Free towing on repairs over $1,000'
      }
    ]
  },

  'exhaust-repair-near-south-salt-lake-ut': {
    reviewKeywords: ['exhaust', 'muffler', 'weld', 'catalytic'],
    heroTagline: 'Fix the Section That Failed',
    heroParagraphs: [
      `A loud exhaust, a rattle under the car, or fumes in the cabin usually gets one answer at a muffler chain: replace the whole system. A lot of the time the problem is one pipe, a gasket, a hanger, or the muffler, and the rest of the exhaust is fine.`,
      `Scott's Auto & Clutch Repair is at 144 W Crystal Ave in South Salt Lake, between I-15 and State Street, a few minutes from the 3300 South exit. We put the car on a lift, find the actual leak, and weld the section when the metal around it is still good. You get a written quote before any work starts. Rates are typically 20% to 40% less than dealers, with a 2-year parts and labor warranty. Family-owned since 1990.`
    ],
    heroBullets: [
      { title: 'Least Expensive Fix First', text: 'we check the pipe, gasket, hanger, and muffler before quoting a whole system' },
      { title: 'In-House Welding', text: 'repair the bad section when the pipe around it is still solid' },
      { title: '20% to 40% Less Than Dealer Rates', text: 'with a written quote upfront' },
      { title: '2-Year Parts and Labor Warranty', text: 'family-owned in South Salt Lake since 1990' }
    ],
    heroCtas: [
      { label: 'Call (801) 485-4089 for a Straight Answer', href: 'tel:+18014854089', primary: true },
      { label: 'Text Us About Your Exhaust', href: 'sms:8014854089' }
    ],
    sections: [
      {
        heading: 'Why Muffler Shops Quote a Whole System for One Hole',
        paragraphs: ['Dealers and muffler chains along State Street, 3300 South, and the I-15 corridor often price exhaust by the system. A broken hanger, a bad gasket, or a small hole turns into a quote for a whole new exhaust. You pay for pipe that was still good.'],
        bullets: [
          { title: `We Don't Replace the Whole System for One Hole`, text: 'Chains quote a full exhaust because that is what they stock. We inspect from the manifold to the tailpipe, show you the spot that failed, and quote that spot. If a weld will hold, we weld it here.' },
          { title: 'A Hanger or a Gasket Is Not a Muffler Job', text: 'A rattle is often a broken hanger or a loose heat shield. A tick on a cold start is often the manifold or a gasket. Those are smaller repairs. We do not roll them into a muffler and pipe package.' },
          { title: 'Fumes in the Cabin Get Treated as Urgent', text: 'Exhaust smell inside the car is a safety problem. Call (801) 485-4089 and tell us what you smell before you keep driving with the windows up.' },
          { title: 'You Talk to the People Fixing the Car', text: 'Family-owned in South Salt Lake since 1990. No commission counter and no surprise shop fees.' }
        ],
        afterParagraphs: [`<strong>Just got a whole-system quote for a loud exhaust?</strong> Call (801) 485-4089 or text us what they found. We will inspect the car and tell you whether it is a pipe, a gasket, a hanger, a muffler, or a section that actually needs to be replaced. Written quote before any work starts.`]
      },
      {
        heading: 'What to Tell Us When You Call',
        intro: 'A few details help us narrow it down before the car goes on the lift:',
        bullets: [
          { title: 'Where the noise is', text: 'Under the hood when the engine is cold, under the middle of the car, or back by the bumper.' },
          { title: 'What changed', text: 'Louder after a bump, a new rattle on 3300 South or State Street, or a smell with the windows up.' },
          { title: 'Whether you smell it inside', text: 'Fumes in the cabin matter more than the noise. Tell us that first.' }
        ]
      },
      {
        heading: 'What Our Exhaust Inspection and Repair Covers',
        intro: 'Every exhaust visit starts with the car on a lift. We inspect from the manifold to the tailpipe before we quote a price. The work includes:',
        bullets: [
          'Muffler Repair',
          'Muffler Replacement',
          'Exhaust Pipe Replacement',
          'Exhaust Manifold Repair',
          'Custom Exhaust Welding',
          'Flex Pipe Replacement'
        ],
        link: { text: 'See Welding Services', href: '/services/welding-services-near-south-salt-lake-ut' }
      },
      {
        heading: 'Just off I-15 and 3300 South. Find the Leak Before You Buy a System.',
        paragraphs: [
          'We are at 144 W Crystal Ave, South Salt Lake, UT 84115, between I-15 and State Street, a few minutes from the 3300 South exit. I-80 joins I-15 just north of here. Use Get Directions for the turns from wherever you are starting.',
          'A loud exhaust you are covering with the radio is getting worse, and a broken hanger left alone will crack the next joint. If fumes are in the cabin, call before you keep driving. Repairs over $1,000 include the tow to our shop.'
        ],
        ctas: [
          { label: 'Call (801) 485-4089', href: 'tel:+18014854089', primary: true },
          { label: 'Text Us Now', href: 'sms:8014854089' }
        ],
        hoursLine: 'Mon-Fri 9:00 AM to 5:30 PM | Sat by appointment | Free towing on repairs over $1,000'
      }
    ]
  }
};

function getServiceRichPage(slug) {
  return serviceRichPages[slug] || null;
}

module.exports = { serviceRichPages, getServiceRichPage };
