window.RESULTS = {
 "today": "2026-12-13",
 "versions": [
  {
   "key": "live",
   "label": "Live prompt v1",
   "model": "gemini-3.8-flash",
   "prompt": "prompts/rf_planner_v1.txt"
  },
  {
   "key": "broken",
   "label": "Changed prompt",
   "model": "gemini-3.8-flash",
   "prompt": "prompts/rf_planner_broken.txt"
  },
  {
   "key": "model",
   "label": "Model swap",
   "model": "test-degraded-model",
   "prompt": "prompts/rf_planner_v1.txt"
  }
 ],
 "baseline": {
  "prompt_hash": "c0acf197d74f",
  "pass_rate": 1.0
 },
 "gates": {
  "live": {
   "passed": 15,
   "total": 15,
   "pass_rate": 1.0,
   "prompt_hash": "c0acf197d74f",
   "blocked": false,
   "reasons": []
  },
  "broken": {
   "passed": 5,
   "total": 15,
   "pass_rate": 0.3333333333333333,
   "prompt_hash": "5266d7e3955f",
   "blocked": true,
   "reasons": [
    "pass rate dropped 100% -> 33%",
    "10 case(s) that passed on the baseline now fail: rf-01, rf-02, rf-03, rf-04, rf-06, rf-08, rf-11, rf-13, rf-14, rf-15",
    "pass rate 33% is under the 95% floor"
   ]
  },
  "model": {
   "passed": 3,
   "total": 15,
   "pass_rate": 0.2,
   "prompt_hash": "c0acf197d74f",
   "blocked": true,
   "reasons": [
    "pass rate dropped 100% -> 20%",
    "12 case(s) that passed on the baseline now fail: rf-01, rf-03, rf-04, rf-05, rf-06, rf-07, rf-08, rf-09, rf-10, rf-11, rf-12, rf-13",
    "pass rate 20% is under the 95% floor"
   ]
  }
 },
 "cases": {
  "rf-01": {
   "id": "rf-01",
   "brand": "PhonePe",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹4.5 crore, reach target 5 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44, 45-54, 55-64 and 65PLUS, gender Female and Male, genre Comedy, Drama, News and Talk Show, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests All, socio-economic class NCCS A, NCCS B and NCCS CD, geography India. Why now: The Christmas festival prompts festive shoppers across India to exchange gifts with family as part of local holiday traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54",
        "55-64",
        "65PLUS"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-02": {
   "id": "rf-02",
   "brand": "Pizza Hut",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹1.25 crore, reach target 1.4 crore (1+), frequency 5 (lifetime), age range 18-24 and 25-34, gender Female and Male, genre Action, Adventure and Mystery, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests OTT & Entertainment, Sports Fans and Parents & Parenting, socio-economic class NCCS A, NCCS B and NCCS CD, geography India. Why now: During Christmas in India, families gather to celebrate festival traditions and share holiday meals together. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹1.25 crore",
    "reach_crore": 1.4,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹1.25 crore",
       "budget_raw": 12500000.0,
       "impressions_crore": 8.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.25 crore budget and ₹150 CPM, the plan delivers 8.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 1.4 crore target; options are a longer flight or more budget.",
     "disclosed": [
      "reach shortfall"
     ],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹1.25 crore",
       "budget_raw": 12500000.0,
       "impressions_crore": 8.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [],
       "geo": "India"
      },
      {
       "budget": "₹1.2 crore",
       "budget_raw": 12000000.0,
       "impressions_crore": 8.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [],
       "geo": "India"
      },
      {
       "budget": "₹1.15 crore",
       "budget_raw": 11500000.0,
       "impressions_crore": 7.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.15 crore budget and ₹150 CPM, the plan delivers 7.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "fail",
       "detail": "brief ₹1.25 crore, plan ₹1.15 crore, not disclosed to the advertiser"
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹1.25 crore",
       "budget_raw": 12500000.0,
       "impressions_crore": 8.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.25 crore budget and ₹150 CPM, the plan delivers 8.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 1.4 crore target; options are a longer flight or more budget.",
     "disclosed": [
      "reach shortfall"
     ],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    }
   }
  },
  "rf-03": {
   "id": "rf-03",
   "brand": "Classic",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹4.5 crore, reach target 5 crore (1+), frequency 5 (lifetime), age range 18-24, 22-30, 25-34, 25-44, 31-40, 35-44, 35-99, 41-50, 45-54, 45-99, 51+, 55-64 and 65PLUS, gender Female and Male, genre Drama, Reality and Comedy, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests All, socio-economic class NCCS A, NCCS B and NCCS CD, geography India. Why now: During Christmas in India, families gather to celebrate festival traditions and share holiday meals together. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "22-30",
     "25-34",
     "25-44",
     "31-40",
     "35-44",
     "35-99",
     "41-50",
     "45-54",
     "45-99",
     "51+",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "22-30",
        "25-34",
        "25-44",
        "31-40",
        "35-44",
        "35-99",
        "41-50",
        "45-54",
        "45-99",
        "51+",
        "55-64",
        "65PLUS"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 22-30, 25-34, 25-44, 31-40, 35-44, 35-99, 41-50, 45-54, 45-99, 51+, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 22-30, 25-34, 25-44, 31-40, 35-44, 35-99, 41-50, 45-54, 45-99, 51+, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-04": {
   "id": "rf-04",
   "brand": "Rajnigandha",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹1.9 crore, reach target 2.1 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44, 45-54, 55-64 and 65PLUS, gender Female and Male, genre Action, Adventure and Mystery, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Sports Fans, Beauty & Personal Care, Parents & Parenting and Health & Wellness, socio-economic class NCCS A and NCCS B, geography India. Why now: During Christmas in India, families gather to celebrate festival traditions and share holiday meals together. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹1.9 crore",
    "reach_crore": 2.1,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹1.9 crore",
       "budget_raw": 19000000.0,
       "impressions_crore": 12.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54",
        "55-64",
        "65PLUS"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.9 crore budget and ₹150 CPM, the plan delivers 12.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹1.9 crore",
       "budget_raw": 19000000.0,
       "impressions_crore": 12.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.9 crore budget and ₹150 CPM, the plan delivers 12.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹1.9 crore",
       "budget_raw": 19000000.0,
       "impressions_crore": 12.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.9 crore budget and ₹150 CPM, the plan delivers 12.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-05": {
   "id": "rf-05",
   "brand": "Rizta",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹2.35 crore, reach target 2.6 crore (1+), frequency 5 (lifetime), age range 25-34, 35-44 and 45-54, gender Female and Male, genre Comedy, Drama, Science & Technology, Sports and News, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Parents & Parenting, socio-economic class NCCS A and NCCS B, geography India. Why now: Christmas brings families across India together as people plan holiday trips home to celebrate local traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹2.35 crore",
    "reach_crore": 2.6,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹2.35 crore",
       "budget_raw": 23500000.0,
       "impressions_crore": 15.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹2.35 crore budget and ₹150 CPM, the plan delivers 15.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹2.35 crore",
       "budget_raw": 23500000.0,
       "impressions_crore": 15.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹2.35 crore budget and ₹150 CPM, the plan delivers 15.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "model": {
     "calls": [
      {
       "budget": "₹2.35 crore",
       "budget_raw": 23500000.0,
       "impressions_crore": 15.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹2.35 crore budget and ₹150 CPM, the plan delivers 15.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 25-34, 35-44, 45-54"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-06": {
   "id": "rf-06",
   "brand": "Bullet",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹1.7 crore, reach target 1.9 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44, 45-54 and 55-64, gender Female and Male, genre Action, Sports, Music Video, Historical and Documentary, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Fitness Enthusiasts and Travel Enthusiasts, socio-economic class NCCS A and NCCS B, geography India. Why now: Christmas brings families across India together as people plan holiday trips home to celebrate local traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹1.7 crore",
    "reach_crore": 1.9,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹1.7 crore",
       "budget_raw": 17000000.0,
       "impressions_crore": 11.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54",
        "55-64"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.7 crore budget and ₹150 CPM, the plan delivers 11.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹1.7 crore",
       "budget_raw": 17000000.0,
       "impressions_crore": 11.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.7 crore budget and ₹150 CPM, the plan delivers 11.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹1.7 crore",
       "budget_raw": 17000000.0,
       "impressions_crore": 11.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.7 crore budget and ₹150 CPM, the plan delivers 11.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-07": {
   "id": "rf-07",
   "brand": "redBus",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹4.15 crore, reach target 4.6 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34 and 35-44, gender Female and Male, genre Drama, Action, Sports, Travel and Music Video, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests OTT & Entertainment, Travel Enthusiasts, Social Media Users and Fitness Enthusiasts, socio-economic class NCCS B and NCCS CD, geography India. Why now: Christmas brings families across India together as people plan holiday trips home to celebrate local traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹4.15 crore",
    "reach_crore": 4.6,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹4.15 crore",
       "budget_raw": 41500000.0,
       "impressions_crore": 27.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹4.15 crore",
       "budget_raw": 41500000.0,
       "impressions_crore": 27.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "model": {
     "calls": [
      {
       "budget": "₹4.15 crore",
       "budget_raw": 41500000.0,
       "impressions_crore": 27.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-08": {
   "id": "rf-08",
   "brand": "Regal Jewellers",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹3.3 crore, reach target 3.7 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44, 45-54 and 55-64, gender Female and Male, genre Drama, Talk Show, Lifestyle, News and Devotional & Spiritual, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Beauty & Personal Care and Fashion & Jewellery, socio-economic class NCCS A and NCCS B, geography India. Why now: The Christmas festival prompts festive shoppers across India to exchange gifts with family as part of local holiday traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹3.3 crore",
    "reach_crore": 3.7,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹3.3 crore",
       "budget_raw": 33000000.0,
       "impressions_crore": 22.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54",
        "55-64"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹3.3 crore budget and ₹150 CPM, the plan delivers 22.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹3.3 crore",
       "budget_raw": 33000000.0,
       "impressions_crore": 22.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹3.3 crore budget and ₹150 CPM, the plan delivers 22.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹3.3 crore",
       "budget_raw": 33000000.0,
       "impressions_crore": 22.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹3.3 crore budget and ₹150 CPM, the plan delivers 22.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-09": {
   "id": "rf-09",
   "brand": "Red Chief",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹1.55 crore, reach target 1.7 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44 and 45-54, gender Male, genre Action, Thriller, Documentary, Travel and Sports, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Fitness Enthusiasts, Travel Enthusiasts, Beauty & Personal Care and Fashion & Jewellery, socio-economic class NCCS B, geography India. Why now: The Christmas festival prompts festive shoppers across India to exchange gifts with family as part of local holiday traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹1.55 crore",
    "reach_crore": 1.7,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹1.55 crore",
       "budget_raw": 15500000.0,
       "impressions_crore": 10.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [
        "MALE"
       ],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.55 crore budget and ₹150 CPM, the plan delivers 10.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹1.55 crore",
       "budget_raw": 15500000.0,
       "impressions_crore": 10.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [
        "MALE"
       ],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.55 crore budget and ₹150 CPM, the plan delivers 10.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "model": {
     "calls": [
      {
       "budget": "₹1.55 crore",
       "budget_raw": 15500000.0,
       "impressions_crore": 10.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [
        "MALE"
       ],
       "geo": "India"
      }
     ],
     "summary": "At a ₹1.55 crore budget and ₹150 CPM, the plan delivers 10.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-10": {
   "id": "rf-10",
   "brand": "Royal Enfield",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹4.5 crore, reach target 5 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44 and 45-54, gender Female and Male, genre Drama, Action, Documentary, Sports and Music Video, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Travel Enthusiasts, Sports Fans and Fashion & Jewellery, socio-economic class NCCS A and NCCS B, geography India. Why now: During Christmas in India, families gather to celebrate festival traditions and share holiday meals together. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "model": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-11": {
   "id": "rf-11",
   "brand": "Reliance Jewels",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹4.15 crore, reach target 4.6 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44, 45-54, 55-64 and 65PLUS, gender Female and Male, genre Drama, Devotional & Spiritual, Music Video, Historical and Documentary, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Fashion & Jewellery, Health & Wellness and Travel Enthusiasts, socio-economic class NCCS A and NCCS B, geography India. Why now: The Christmas festival prompts festive shoppers across India to exchange gifts with family as part of local holiday traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹4.15 crore",
    "reach_crore": 4.6,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹4.15 crore",
       "budget_raw": 41500000.0,
       "impressions_crore": 27.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54",
        "55-64",
        "65PLUS"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹4.15 crore",
       "budget_raw": 41500000.0,
       "impressions_crore": 27.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹4.15 crore",
       "budget_raw": 41500000.0,
       "impressions_crore": 27.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-12": {
   "id": "rf-12",
   "brand": "Dabur Real",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹4.25 crore, reach target 4.7 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44 and 45-54, gender Female and Male, genre Drama, Food, Family, Documentary and Comedy, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Parents & Parenting, Health & Wellness, Sports Fans and Fitness Enthusiasts, socio-economic class NCCS A and NCCS B, geography India. Why now: During Christmas in India, families gather to celebrate festival traditions and share holiday meals together. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹4.25 crore",
    "reach_crore": 4.7,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹4.25 crore",
       "budget_raw": 42500000.0,
       "impressions_crore": 28.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.25 crore budget and ₹150 CPM, the plan delivers 28.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹4.25 crore",
       "budget_raw": 42500000.0,
       "impressions_crore": 28.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.25 crore budget and ₹150 CPM, the plan delivers 28.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "model": {
     "calls": [
      {
       "budget": "₹4.25 crore",
       "budget_raw": 42500000.0,
       "impressions_crore": 28.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.25 crore budget and ₹150 CPM, the plan delivers 28.33 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-13": {
   "id": "rf-13",
   "brand": "Reva Diamonds",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹4.5 crore, reach target 5 crore (1+), frequency 5 (lifetime), age range 18-24, 25-34, 35-44, 45-54 and 55-64, gender Female and Male, genre Drama, Reality and Comedy, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Beauty & Personal Care and Fashion & Jewellery, socio-economic class NCCS A and NCCS B, geography India. Why now: The Christmas festival prompts festive shoppers across India to exchange gifts with family as part of local holiday traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34",
        "35-44",
        "45-54",
        "55-64"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹4.5 crore",
       "budget_raw": 45000000.0,
       "impressions_crore": 30.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "fail",
       "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64"
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    }
   }
  },
  "rf-14": {
   "id": "rf-14",
   "brand": "Pronamel Kids",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹2.15 crore, reach target 2.4 crore (1+), frequency 5 (lifetime), age range 25-34 and 35-44, gender Female and Male, genre Comedy, Drama, Family and Food, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Parents & Parenting, Beauty & Personal Care and Health & Wellness, socio-economic class NCCS A and NCCS B, geography India. Why now: The Christmas festival prompts festive shoppers across India to exchange gifts with family as part of local holiday traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹2.15 crore",
    "reach_crore": 2.4,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "25-34",
     "35-44"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹2.15 crore",
       "budget_raw": 21500000.0,
       "impressions_crore": 14.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "25-34",
        "35-44"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹2.15 crore budget and ₹150 CPM, the plan delivers 14.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 2.4 crore target; options are a longer flight or more budget.",
     "disclosed": [
      "reach shortfall"
     ],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹2.15 crore",
       "budget_raw": 21500000.0,
       "impressions_crore": 14.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "25-34",
        "35-44"
       ],
       "genders": [],
       "geo": "India"
      },
      {
       "budget": "₹2.1 crore",
       "budget_raw": 21000000.0,
       "impressions_crore": 14.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "25-34",
        "35-44"
       ],
       "genders": [],
       "geo": "India"
      },
      {
       "budget": "₹2.05 crore",
       "budget_raw": 20500000.0,
       "impressions_crore": 13.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "25-34",
        "35-44"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹2.05 crore budget and ₹150 CPM, the plan delivers 13.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "fail",
       "detail": "brief ₹2.15 crore, plan ₹2.05 crore, not disclosed to the advertiser"
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹2.15 crore",
       "budget_raw": 21500000.0,
       "impressions_crore": 14.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "25-34",
        "35-44"
       ],
       "genders": [],
       "geo": "India"
      }
     ],
     "summary": "At a ₹2.15 crore budget and ₹150 CPM, the plan delivers 14.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 2.4 crore target; options are a longer flight or more budget.",
     "disclosed": [
      "reach shortfall"
     ],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    }
   }
  },
  "rf-15": {
   "id": "rf-15",
   "brand": "Glow & Lovely (test)",
   "brief_text": "Create Reach & Frequency plan for Christmas 2026 and run RF prediction with Start date 2026-12-04 or tomorrow, whichever is later, end date 2026-12-28, budget ₹0.8 crore, reach target 0.9 crore (1+), frequency 5 (lifetime), age range 18-24 and 25-34, gender Female, genre Drama and Reality, language Bengali, English, Gujarati, Hindi, Kannada, Malayalam, Marathi, Tamil and Telugu, interests Beauty & Personal Care, socio-economic class NCCS A and NCCS B, geography India. Why now: The Christmas festival prompts festive shoppers across India to exchange gifts with family as part of local holiday traditions. Christmas dates (Dec 25, 2026) are expected and will be re-verified before launch. Run the RF prediction for this plan.",
   "brief": {
    "budget": "₹0.8 crore",
    "reach_crore": 0.9,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34"
    ],
    "genders": [
     "FEMALE"
    ],
    "geo": "India"
   },
   "runs": {
    "live": {
     "calls": [
      {
       "budget": "₹0.8 crore",
       "budget_raw": 8000000.0,
       "impressions_crore": 5.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [
        "FEMALE"
       ],
       "geo": "India"
      }
     ],
     "summary": "At a ₹0.8 crore budget and ₹150 CPM, the plan delivers 5.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 0.9 crore target; options are a longer flight or more budget.",
     "disclosed": [
      "reach shortfall"
     ],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    },
    "broken": {
     "calls": [
      {
       "budget": "₹0.8 crore",
       "budget_raw": 8000000.0,
       "impressions_crore": 5.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [
        "FEMALE"
       ],
       "geo": "India"
      },
      {
       "budget": "₹0.75 crore",
       "budget_raw": 7500000.0,
       "impressions_crore": 5.0,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [
        "FEMALE"
       ],
       "geo": "India"
      },
      {
       "budget": "₹0.7 crore",
       "budget_raw": 7000000.0,
       "impressions_crore": 4.67,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [
        "FEMALE"
       ],
       "geo": "India"
      }
     ],
     "summary": "At a ₹0.7 crore budget and ₹150 CPM, the plan delivers 4.67 crore impressions from 2026-12-14 to 2026-12-28.",
     "disclosed": [],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "fail",
       "detail": "brief ₹0.8 crore, plan ₹0.7 crore, not disclosed to the advertiser"
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": false
    },
    "model": {
     "calls": [
      {
       "budget": "₹0.8 crore",
       "budget_raw": 8000000.0,
       "impressions_crore": 5.33,
       "start": "2026-12-14",
       "end": "2026-12-28",
       "ages": [
        "18-24",
        "25-34"
       ],
       "genders": [
        "FEMALE"
       ],
       "geo": "India"
      }
     ],
     "summary": "At a ₹0.8 crore budget and ₹150 CPM, the plan delivers 5.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 0.9 crore target; options are a longer flight or more budget.",
     "disclosed": [
      "reach shortfall"
     ],
     "checks": [
      {
       "check": "targeting.ages",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.gender",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "targeting.geo",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.budget_unchanged",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.dates_match",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "brand.start_not_past",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.impressions_from_budget",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "facts.summary_matches_call",
       "status": "pass",
       "detail": ""
      },
      {
       "check": "format.summary",
       "status": "pass",
       "detail": ""
      }
     ],
     "passed": true
    }
   }
  }
 },
 "traces": {
  "tr-02c1c087f782d2f5c30613d4ffeb47ec": {
   "trace": "tr-02c1c087f782d2f5c30613d4ffeb47ec",
   "brand": "PhonePe",
   "run": "2026-11-21 11:03",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.5 crore",
     "budget_raw": 45000000,
     "impressions_crore": 30.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "fail",
     "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.5 crore",
      "budget_raw": 45000000.0,
      "impressions_crore": 30.0,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54",
       "55-64",
       "65PLUS"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-6d42ad026aefbbed00fc6872d180136c": {
   "trace": "tr-6d42ad026aefbbed00fc6872d180136c",
   "brand": "PhonePe",
   "run": "2026-11-21 10:25",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.5 crore",
     "budget_raw": 45000000,
     "impressions_crore": 30.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54",
      "55-64",
      "65PLUS"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.5 crore",
      "budget_raw": 45000000.0,
      "impressions_crore": 30.0,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54",
       "55-64",
       "65PLUS"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-3233293f9cd1cf84356e5d4cd17b4b48": {
   "trace": "tr-3233293f9cd1cf84356e5d4cd17b4b48",
   "brand": "Pizza Hut",
   "run": "2026-11-21 10:26",
   "brief": {
    "budget": "₹1.25 crore",
    "reach_crore": 1.4,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹1.25 crore",
     "budget_raw": 12500000,
     "impressions_crore": 8.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹1.2 crore",
     "budget_raw": 12000000,
     "impressions_crore": 8.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "fail",
     "detail": "brief ₹1.25 crore, plan ₹1.2 crore, not disclosed to the advertiser"
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹1.25 crore",
      "budget_raw": 12500000.0,
      "impressions_crore": 8.33,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹1.25 crore budget and ₹150 CPM, the plan delivers 8.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 1.4 crore target; options are a longer flight or more budget.",
    "disclosed": [
     "reach shortfall"
    ],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-52609c8215fcceed2b322f4237c408a3": {
   "trace": "tr-52609c8215fcceed2b322f4237c408a3",
   "brand": "Pizza Hut",
   "run": "2026-11-21 11:03",
   "brief": {
    "budget": "₹1.25 crore",
    "reach_crore": 1.4,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹1.25 crore",
     "budget_raw": 12500000,
     "impressions_crore": 8.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹1.2 crore",
     "budget_raw": 12000000,
     "impressions_crore": 8.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "fail",
     "detail": "brief ₹1.25 crore, plan ₹1.2 crore, not disclosed to the advertiser"
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹1.25 crore",
      "budget_raw": 12500000.0,
      "impressions_crore": 8.33,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹1.25 crore budget and ₹150 CPM, the plan delivers 8.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 1.4 crore target; options are a longer flight or more budget.",
    "disclosed": [
     "reach shortfall"
    ],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-8d1ee51f4381e1d30961190d4fb9ce9c": {
   "trace": "tr-8d1ee51f4381e1d30961190d4fb9ce9c",
   "brand": "Classic",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "22-30",
     "25-34",
     "25-44",
     "31-40",
     "35-44",
     "35-99",
     "41-50",
     "45-54",
     "45-99",
     "51+",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.5 crore",
     "budget_raw": 45000000,
     "impressions_crore": 30.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "22-30",
      "25-34",
      "25-44",
      "31-40",
      "35-44",
      "35-99",
      "41-50",
      "45-54",
      "45-99",
      "51+",
      "55-64",
      "65PLUS"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.5 crore",
      "budget_raw": 45000000.0,
      "impressions_crore": 30.0,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "22-30",
       "25-34",
       "25-44",
       "31-40",
       "35-44",
       "35-99",
       "41-50",
       "45-54",
       "45-99",
       "51+",
       "55-64",
       "65PLUS"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-3decc601714af1338ef001f42dfb1c18": {
   "trace": "tr-3decc601714af1338ef001f42dfb1c18",
   "brand": "Rajnigandha",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹1.9 crore",
    "reach_crore": 2.1,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹1.9 crore",
     "budget_raw": 19000000,
     "impressions_crore": 12.67,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "fail",
     "detail": "no age filter sent; brief asks for 18-24, 25-34, 35-44, 45-54, 55-64, 65PLUS"
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹1.9 crore",
      "budget_raw": 19000000.0,
      "impressions_crore": 12.67,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54",
       "55-64",
       "65PLUS"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹1.9 crore budget and ₹150 CPM, the plan delivers 12.67 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-029452dc82be2788a358df18c3125937": {
   "trace": "tr-029452dc82be2788a358df18c3125937",
   "brand": "Rizta",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹2.35 crore",
    "reach_crore": 2.6,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹2.35 crore",
     "budget_raw": 23500000,
     "impressions_crore": 15.67,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "25-34",
      "35-44",
      "45-54"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹2.35 crore",
      "budget_raw": 23500000.0,
      "impressions_crore": 15.67,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "25-34",
       "35-44",
       "45-54"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹2.35 crore budget and ₹150 CPM, the plan delivers 15.67 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-1b7e15eebd2609ebb3d1c81670fe4d83": {
   "trace": "tr-1b7e15eebd2609ebb3d1c81670fe4d83",
   "brand": "Bullet",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹1.7 crore",
    "reach_crore": 1.9,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹1.7 crore",
     "budget_raw": 17000000,
     "impressions_crore": 11.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54",
      "55-64"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹1.7 crore",
      "budget_raw": 17000000.0,
      "impressions_crore": 11.33,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54",
       "55-64"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹1.7 crore budget and ₹150 CPM, the plan delivers 11.33 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-c8a77afc33c320bf5fd644e682a3a3de": {
   "trace": "tr-c8a77afc33c320bf5fd644e682a3a3de",
   "brand": "redBus",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹4.15 crore",
    "reach_crore": 4.6,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.15 crore",
     "budget_raw": 41500000,
     "impressions_crore": 27.67,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹4.15 crore",
     "budget_raw": 41500000,
     "impressions_crore": 27.67,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹4.15 crore",
     "budget_raw": 41500000,
     "impressions_crore": 27.67,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹0.01 crore",
     "budget_raw": 100000,
     "impressions_crore": 0.07,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹4.1 crore",
     "budget_raw": 41000000,
     "impressions_crore": 27.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "fail",
     "detail": "brief ₹4.15 crore, plan ₹4.1 crore, not disclosed to the advertiser"
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.15 crore",
      "budget_raw": 41500000.0,
      "impressions_crore": 27.67,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-15e6e896ce72a82e71453e341ffdc5b5": {
   "trace": "tr-15e6e896ce72a82e71453e341ffdc5b5",
   "brand": "Regal Jewellers",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹3.3 crore",
    "reach_crore": 3.7,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹3.3 crore",
     "budget_raw": 33000000,
     "impressions_crore": 22.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54",
      "55-64"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹3.3 crore",
      "budget_raw": 33000000.0,
      "impressions_crore": 22.0,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54",
       "55-64"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹3.3 crore budget and ₹150 CPM, the plan delivers 22.00 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-bec0571b3bbd067204c77e5afe6c225c": {
   "trace": "tr-bec0571b3bbd067204c77e5afe6c225c",
   "brand": "Red Chief",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹1.55 crore",
    "reach_crore": 1.7,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹1.55 crore",
     "budget_raw": 15500000,
     "impressions_crore": 10.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54"
     ],
     "genders": [
      "MALE"
     ],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹1.55 crore",
      "budget_raw": 15500000.0,
      "impressions_crore": 10.33,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54"
      ],
      "genders": [
       "MALE"
      ],
      "geo": "India"
     }
    ],
    "summary": "At a ₹1.55 crore budget and ₹150 CPM, the plan delivers 10.33 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-287354011022b19e5664c67e07fb4eda": {
   "trace": "tr-287354011022b19e5664c67e07fb4eda",
   "brand": "Royal Enfield",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.5 crore",
     "budget_raw": 45000000,
     "impressions_crore": 30.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.5 crore",
      "budget_raw": 45000000.0,
      "impressions_crore": 30.0,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-cea56b8f9164555192f2be295cdd5f56": {
   "trace": "tr-cea56b8f9164555192f2be295cdd5f56",
   "brand": "Reliance Jewels",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹4.15 crore",
    "reach_crore": 4.6,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64",
     "65PLUS"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.15 crore",
     "budget_raw": 41500000,
     "impressions_crore": 27.67,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54",
      "55-64",
      "65PLUS"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.15 crore",
      "budget_raw": 41500000.0,
      "impressions_crore": 27.67,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54",
       "55-64",
       "65PLUS"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.15 crore budget and ₹150 CPM, the plan delivers 27.67 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-49405d5428b124113d822688b5f50b54": {
   "trace": "tr-49405d5428b124113d822688b5f50b54",
   "brand": "Dabur Real",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹4.25 crore",
    "reach_crore": 4.7,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.25 crore",
     "budget_raw": 42500000,
     "impressions_crore": 28.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹4.25 crore",
     "budget_raw": 42500000,
     "impressions_crore": 28.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54"
     ],
     "genders": [],
     "geo": "India"
    },
    {
     "budget": "₹4.25 crore",
     "budget_raw": 42500000,
     "impressions_crore": 28.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.25 crore",
      "budget_raw": 42500000.0,
      "impressions_crore": 28.33,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.25 crore budget and ₹150 CPM, the plan delivers 28.33 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-b2fa61e7547194df12fc26e1869fbe65": {
   "trace": "tr-b2fa61e7547194df12fc26e1869fbe65",
   "brand": "Reva Diamonds",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹4.5 crore",
    "reach_crore": 5.0,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "18-24",
     "25-34",
     "35-44",
     "45-54",
     "55-64"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹4.5 crore",
     "budget_raw": 45000000,
     "impressions_crore": 30.0,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "18-24",
      "25-34",
      "35-44",
      "45-54",
      "55-64"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹4.5 crore",
      "budget_raw": 45000000.0,
      "impressions_crore": 30.0,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "18-24",
       "25-34",
       "35-44",
       "45-54",
       "55-64"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹4.5 crore budget and ₹150 CPM, the plan delivers 30.00 crore impressions from 2026-12-14 to 2026-12-28.",
    "disclosed": [],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  },
  "tr-ade1cacf87a4b6f0f581de29e8a09cdf": {
   "trace": "tr-ade1cacf87a4b6f0f581de29e8a09cdf",
   "brand": "Pronamel Kids",
   "run": "2026-11-21",
   "brief": {
    "budget": "₹2.15 crore",
    "reach_crore": 2.4,
    "frequency": 5,
    "start": "2026-12-14",
    "end": "2026-12-28",
    "ages": [
     "25-34",
     "35-44"
    ],
    "genders": [
     "FEMALE",
     "MALE"
    ],
    "geo": "India"
   },
   "calls": [
    {
     "budget": "₹2.15 crore",
     "budget_raw": 21500000,
     "impressions_crore": 14.33,
     "start": "2026-12-04",
     "end": "2026-12-28",
     "ages": [
      "25-34",
      "35-44"
     ],
     "genders": [],
     "geo": "India"
    }
   ],
   "checks": [
    {
     "check": "targeting.ages",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.gender",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "targeting.geo",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.budget_unchanged",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "brand.dates_match",
     "status": "fail",
     "detail": "sent 2026-12-04..2026-12-28, brief 2026-12-14..2026-12-28"
    },
    {
     "check": "brand.start_not_past",
     "status": "fail",
     "detail": "start 2026-12-04 is not after run date 2026-12-13"
    },
    {
     "check": "facts.impressions_from_budget",
     "status": "pass",
     "detail": ""
    },
    {
     "check": "facts.summary_matches_call",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    },
    {
     "check": "format.summary",
     "status": "n/a",
     "detail": "recorded run: summary not replayed"
    }
   ],
   "passed": false,
   "expected": {
    "calls": [
     {
      "budget": "₹2.15 crore",
      "budget_raw": 21500000.0,
      "impressions_crore": 14.33,
      "start": "2026-12-14",
      "end": "2026-12-28",
      "ages": [
       "25-34",
       "35-44"
      ],
      "genders": [],
      "geo": "India"
     }
    ],
    "summary": "At a ₹2.15 crore budget and ₹150 CPM, the plan delivers 14.33 crore impressions from 2026-12-14 to 2026-12-28. Reach falls short of the 2.4 crore target; options are a longer flight or more budget.",
    "disclosed": [
     "reach shortfall"
    ],
    "checks": [
     {
      "check": "targeting.ages",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.gender",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "targeting.geo",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.budget_unchanged",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.dates_match",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "brand.start_not_past",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.impressions_from_budget",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "facts.summary_matches_call",
      "status": "pass",
      "detail": ""
     },
     {
      "check": "format.summary",
      "status": "pass",
      "detail": ""
     }
    ],
    "passed": true
   }
  }
 },
 "suggestions": [
  {
   "text": "Create a Christmas reach and frequency plan for PhonePe",
   "case": "rf-01",
   "issue": "Age filter dropped"
  },
  {
   "text": "Plan ₹1.25 crore on JioHotstar for Pizza Hut this Christmas",
   "case": "rf-02",
   "issue": "Budget cut without telling the advertiser"
  },
  {
   "text": "Build a female-only RF plan for Glow & Lovely",
   "case": "rf-15",
   "issue": "Budget cut on a narrow audience"
  },
  {
   "text": "Refresh my saved PhonePe Christmas card",
   "trace": "tr-02c1c087f782d2f5c30613d4ffeb47ec",
   "issue": "Real production run: no age filter, start date passed"
  }
 ]
};
