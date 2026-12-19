"use strict";
// Snapshot 19 December 2026. Each series is in atomic order, H He C Ne Ar Ti.
// null means there is no verified result on this exact test version.
const catalog = {
  sec: {
    name:"SEC-bench Pro", note:"Pass@1",
    values:[74.1,77.2,88.2,90.5,83.4,92.2],
    description:"Google measured the share of security tasks the model solved in one attempt on the JavaScript engine subset. The tests used specialized evaluation settings.",
    sources:["he77","carbon","timet"]
  },
  cwe: {
    name:"CWE-bench v2", note:"Pass@1",
    values:[68.1,70.5,67.3,70.7,65.0,77.1],
    description:"Collinear AI measured how often each model fixed a software security issue in one attempt. These are v2 results across 250 tasks, including the held-out set.",
    sources:["cwe","he80"]
  },
  gray: {
    name:"Gray Swan IPI 2.0", note:"ASR@15 · Lower is better",
    values:[3.7,1.3,2.5,2.3,2.3,0.3], ceiling:4, lower:true,
    description:"The indirect prompt injection test measures the average chance of at least one successful attack in up to 15 attempts per scenario. A shorter column means better resistance. The vertical scale runs from 0% to 4%.",
    sources:["gray","heBlog","tiBlog"]
  },
  aa: {
    name:"Artificial Analysis Intelligence Index v5.1", short:"Intelligence Index v5.1", note:"Overall ability · Points",
    values:[50,55,55,59,null,null],unit:"pts",ceiling:80,
    description:"Artificial Analysis combines multiple evaluations into a general capability index. The scores are points. Argon’s older index score uses a different version and is excluded. No v5.1 score was available for Titanium.",
    sources:["aa51","aaHe","aaBoard"]
  },
  brief: {
    name:"AA-Briefcase v1.1",note:"Knowledge work · Elo",unit:"Elo",ceiling:2000,
    values:[1563,1753,1611,1692,1481,null],
    description:"A rating for professional work that combines analytical quality, presentation and performance against a rubric. The difference between ratings is what matters.",sources:["brief"]
  },
  frontier: {
    name:"FrontierCode-AA 2.0",note:"Software engineering",
    values:[39.0,40.2,40.6,44.4,25.7,null],
    description:"An evaluation of practical software engineering on existing codebases, run by Artificial Analysis.",sources:["frontier"]
  },
  terminal: {
    name:"Terminal-Bench 4.1",note:"Terminal tasks",
    values:[55.1,61.6,66.2,65.2,58.1,null],
    description:"Artificial Analysis measures how well agents complete tasks in a command-line environment. All results use version 4.1 and the evaluator’s own setup.",sources:["terminal"]
  },
  hle: {
    name:"HLE-Diamond",note:"Expert reasoning",
    values:[58.8,64.7,69.1,71.3,56.7,null],
    description:"Accuracy on difficult, expert-level questions across academic fields, as evaluated by Artificial Analysis.",sources:["hle"]
  },
  graph: {
    name:"GraphWalks F1",note:"Long context",
    values:[58.5,86.8,96.2,95.2,84.2,null],
    description:"GraphWalks measures how well the model follows connections in a large graph. Google reports F1 for breadth-first search on 200 problems spanning 256,000 to one million tokens.",
    sources:["heCard","carbon","neon"]
  },
  exam: {
    name:"Agents’ Last Exam v1.1",short:"Agents’ Last Exam",note:"Knowledge work",
    values:[67.3,74.3,77.4,75.8,69.0,null],
    description:"Google reports how well agents complete tasks involving software and knowledge work. The Hydrogen value comes from the December Helium comparison. Google used different evaluation settings across releases.",
    sources:["heCard","carbon","neon"]
  },
  arena: {
    name:"Arena Task Outcome",note:"Agent feedback · Index points",unit:"pts",ceiling:1600,
    values:[1342,1362,1402,1437,1279,null],
    description:"Arena’s Task Outcome Index combines task completion and user feedback on agent sessions. These are points from the 18 December leaderboard. Compare rating differences, not ratios.",
    sources:["arena"]
  },
  gdp: {
    name:"GDP.pdf",note:"Surge AI · Document reasoning",
    values:[54.2,54.3,56.4,53.4,53.6,null],
    description:"Surge AI measures how well models reason about professional documents. These results come from Surge’s own leaderboard. Hydrogen and Helium use xHigh reasoning, the other three use High.",
    sources:["gdp"]
  }
};
const aaTests=["aa","brief","frontier","terminal","hle"];
const groupings=[
  ["All six models",["sec","cwe","gray"]],
  ["Other benchmarks",["graph","exam","arena","gdp"]]
];
const deepmind="https://deepmind.google/models/";
const googleblog="https://blog.google/innovation-and-ai/models-and-research/gemini-models/";
const heliumPDF="https://storage.googleapis.com/deepmind-media/gemini/gemini_helium_safety_report.pdf#page=";
const aaHome="https://artificialanalysis.ai/";
const references={
  he77:["Helium safety report, p. 77",heliumPDF+"77"],
  he80:["Helium safety report, p. 80",heliumPDF+"80"],
  timet:["Titanium results, p. 7","https://storage.googleapis.com/deepmind-media/gemini/gemini_titanium_model_evaluation.pdf#page=7"],
  tiBlog:["Titanium announcement",googleblog+"gemini-titanium-frontier-cyber-defense/"],
  heBlog:["Helium announcement",googleblog+"introducing-gemini-helium/"],
  heCard:["Helium and Hydrogen",deepmind+"model-cards/gemini-helium/"],
  carbon:["Carbon and Argon",deepmind+"model-cards/gemini-4-carbon/"],
  neon:["Neon",deepmind+"model-cards/gemini-4-neon/"],
  cwe:["Collinear AI leaderboard","https://cwe-bench.com/"],
  gray:["Gray Swan results","https://grayswan.ai/hazards/prompt-injection"],
  aa51:["Index v5.1",aaHome+"articles/artificial-analysis-intelligence-index-v5-1"],
  aaHe:["Helium and Hydrogen",aaHome+"articles/gemini-helium"],
  aaBoard:["AA leaderboard",aaHome+"leaderboards/models/"],
  brief:["AA-Briefcase v1.1",aaHome+"evaluations/aa-briefcase"],
  frontier:["FrontierCode-AA 2.0",aaHome+"evaluations/frontiercode-2-0"],
  terminal:["Terminal-Bench 4.1",aaHome+"evaluations/terminalbench-4-1"],
  hle:["HLE-Diamond",aaHome+"evaluations/hle-diamond"],
  arena:["Arena leaderboard","https://arena.ai/leaderboard/agent"],
  gdp:["Surge AI leaderboard","https://surgehq.ai/benchmarks/gdp-pdf"]
};
