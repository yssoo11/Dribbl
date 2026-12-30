// Dribbl news snapshot. Real events, checked against Wikipedia's 2026-27 NBA and NCAA season pages on Dec 19, 2026.
// The real app would replace this file with a live feed.
const NEWS_DATE="Dec 19, 2026";
const NEWS=[
{d:"Dec 14",lg:"College",tag:"Rankings",h:"Illinois takes over No. 1",b:"Illinois (10–1) is the new No. 1 in the AP poll, with unbeaten Texas (11–0) at No. 2. Houston had held the top spot for three weeks.",tm:["illinois","texas","houston"],ids:["mirkovic"],c:["#e84a27","#13294b"]},
{d:"Dec 7",lg:"College",tag:"Record",h:"Josh Hubbard becomes Mississippi State's all-time leading scorer",b:"Hubbard scored 23 in an 89–57 win over Alabama A&M to pass everyone in school history. He hit 2,000 career points back on Nov. 9.",tm:["mississippistate"],ids:["hubbard"],c:["#660000","#2a0000"]},
{d:"Dec 4",lg:"College",tag:"Return",h:"David Mirković is back for Illinois",b:"The Montenegrin forward made his season debut against UConn after foot surgery and an emergency appendectomy.",tm:["illinois","uconn"],ids:["mirkovic"],c:["#e84a27","#13294b"]},
{d:"Dec 3",lg:"NBA",tag:"Coaching",h:"Kings fire Doug Christie",b:"Sacramento let go of head coach Doug Christie. Associate head coach Mike Woodson takes over for now.",tm:["kings"],ids:[],c:["#5a2d81","#1f0f30"]},
{d:"Dec 1",lg:"College",tag:"Top 10",h:"No. 5 Texas beats No. 7 Louisville 77–64",b:"Texas won on the road at the KFC Yum! Center in the ACC–SEC Challenge and stayed unbeaten.",tm:["texas","louisville"],ids:[],c:["#bf5700","#4a2100"]},
{d:"Nov 28",lg:"NBA",tag:"Coaching",h:"Wizards fire Brian Keefe",b:"Washington moved on from Keefe. Assistant Adam Caporn is the interim head coach.",tm:["wizards"],ids:[],c:["#002b5c","#e31837"]},
{d:"Nov 24",lg:"College",tag:"Milestone",h:"Keyshawn Hall passes 2,000 career points",b:"Hall got there in a St. John's win over Oregon. He's on his fifth school after UNLV, George Mason, UCF and Auburn.",tm:["stjohns","oregon"],ids:["hall"],c:["#ba0c2f","#5a0617"]},
{d:"Nov 18",lg:"College",tag:"Upset",h:"No. 8 Houston knocks off No. 1 Florida 86–76",b:"Houston beat the preseason No. 1 Gators at the Players Era Festival in Las Vegas, then climbed to No. 1 itself.",tm:["houston","florida"],ids:["haugh"],c:["#c8102e","#0021a5"]},
{d:"Nov 17",lg:"College",tag:"Top 10",h:"No. 10 Illinois routs No. 5 Duke 99–78 at Cameron",b:"Illinois went into Cameron Indoor Stadium and won by 21.",tm:["illinois","duke"],ids:["mirkovic"],c:["#e84a27","#003087"]},
{d:"Nov 10",lg:"College",tag:"Top 10",h:"Michigan State beats No. 2 Duke 79–73",b:"Jeremy Fears Jr. and the Spartans won the Champions Classic in Chicago.",tm:["michiganstate","duke"],ids:["fears"],c:["#18453b","#0b221d"]},
{d:"Nov 4",lg:"NBA",tag:"Milestone",h:"LeBron James is the first to 16,000 field goals",b:"In his 24th season, LeBron became the first player in NBA history to make 16,000 regular-season field goals.",tm:[],ids:["lebron"],c:["#552583","#fdb927"]},
{d:"Oct 21",lg:"College",tag:"Preseason",h:"AP names its preseason All-Americans",b:"Jeremy Fears Jr. (Michigan State), Thomas Haugh (Florida), Tyler Tanner (Vanderbilt), David Mirković (Illinois) and Motiejus Krivas (Arizona).",tm:["michiganstate","florida","vanderbilt","illinois","arizona"],ids:["fears","haugh","tanner","mirkovic","krivas"],c:["#18453b","#0021a5"]},
{d:"Sep 2",lg:"NBA",tag:"League",h:"NBA punishes the Clippers over salary cap scandal",b:"The Clippers lost five first-round picks and were fined $30 million. Owner Steve Ballmer was suspended for a year, and Kawhi Leonard had to pay $700,000.",tm:["clippers"],ids:["kawhi"],c:["#c8102e","#1d428a"]},
{d:"Aug 12",lg:"NBA",tag:"Retirement",h:"Russell Westbrook retires after 18 seasons",b:"The 2017 MVP and triple-double machine called it a career.",tm:[],ids:["westbrook"],c:["#007ac1","#ef3b24"]}
];
// Real recent results between ranked teams (and a few notable ones).
const GAMES=[
{d:"Dec 7",lg:"NCAA",w:["MSST",89,"#660000","mississippistate"],l:["AAMU",57,"#660000",""]},
{d:"Dec 1",lg:"NCAA",w:["TEX",77,"#bf5700","texas"],l:["LOU",64,"#ad0000","louisville"]},
{d:"Nov 18",lg:"NCAA",w:["HOU",86,"#c8102e","houston"],l:["FLA",76,"#0021a5","florida"]},
{d:"Nov 17",lg:"NCAA",w:["ILL",99,"#e84a27","illinois"],l:["DUKE",78,"#003087","duke"]},
{d:"Nov 14",lg:"NCAA",w:["CIN",95,"#e00122","cincinnati"],l:["DAY",72,"#ce1141","dayton"]},
{d:"Nov 10",lg:"NCAA",w:["MSU",79,"#18453b","michiganstate"],l:["DUKE",73,"#003087","duke"]},
{d:"Nov 2",lg:"NCAA",w:["UCONN",86,"#000e2f","uconn"],l:["GWU",46,"#bf2c37",""]}
];
