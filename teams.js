// Teams for "favorite teams". m = strings that link a player (p.t or p.c) to the team.
const TEAMS=[
["hawks","Atlanta Hawks","ATL","#e03a3e",["Hawks"]],["celtics","Boston Celtics","BOS","#007a33",["Celtics"]],["nets","Brooklyn Nets","BKN","#111111",["Nets"]],
["hornets","Charlotte Hornets","CHA","#1d1160",["Hornets"]],["bulls","Chicago Bulls","CHI","#ce1141",["Bulls"]],["cavaliers","Cleveland Cavaliers","CLE","#860038",["Cavaliers"]],
["mavericks","Dallas Mavericks","DAL","#00538c",["Mavericks"]],["nuggets","Denver Nuggets","DEN","#0e2240",["Nuggets"]],["pistons","Detroit Pistons","DET","#c8102e",["Pistons"]],
["warriors","Golden State Warriors","GSW","#1d428a",["Warriors"]],["rockets","Houston Rockets","HOU","#ce1141",["Rockets"]],["pacers","Indiana Pacers","IND","#002d62",["Pacers"]],
["clippers","LA Clippers","LAC","#c8102e",["Clippers"]],["lakers","Los Angeles Lakers","LAL","#552583",["Lakers"]],["grizzlies","Memphis Grizzlies","MEM","#5d76a9",["Grizzlies"]],
["heat","Miami Heat","MIA","#98002e",["Heat"]],["bucks","Milwaukee Bucks","MIL","#00471b",["Bucks"]],["timberwolves","Minnesota Timberwolves","MIN","#0c2340",["Timberwolves"]],
["pelicans","New Orleans Pelicans","NOP","#0c2340",["Pelicans"]],["knicks","New York Knicks","NYK","#f58426",["Knicks"]],["thunder","Oklahoma City Thunder","OKC","#007ac1",["Thunder","SuperSonics/Thunder"]],
["magic","Orlando Magic","ORL","#0077c0",["Magic"]],["sixers","Philadelphia 76ers","PHI","#006bb6",["76ers"]],["suns","Phoenix Suns","PHX","#e56020",["Suns"]],
["blazers","Portland Trail Blazers","POR","#e03a3e",["Trail Blazers"]],["kings","Sacramento Kings","SAC","#5a2d81",["Kings","Royals"]],["spurs","San Antonio Spurs","SAS","#7a7f84",["Spurs"]],
["raptors","Toronto Raptors","TOR","#ce1141",["Raptors"]],["jazz","Utah Jazz","UTA","#002b5c",["Jazz"]],["wizards","Washington Wizards","WAS","#002b5c",["Wizards","Bullets/Wizards"]]
].map(([id,n,ab,c,m])=>({id,n,ab,c,m,lg:"NBA"})).concat([
["alabama","Alabama","BAMA","#9e1b32"],["arizona","Arizona","ARIZ","#cc0033"],["arkansas","Arkansas","ARK","#9d2235"],["auburn","Auburn","AUB","#0c2340"],
["baylor","Baylor","BAY","#154734"],["byu","BYU","BYU","#002e5d"],["cincinnati","Cincinnati","CIN","#e00122"],["creighton","Creighton","CREI","#005ca9"],
["dayton","Dayton","DAY","#ce1141"],["duke","Duke","DUKE","#003087"],["florida","Florida","FLA","#0021a5"],["georgetown","Georgetown","GTWN","#041e42"],
["gonzaga","Gonzaga","GONZ","#041e42"],["houston","Houston","HOU","#c8102e"],["illinois","Illinois","ILL","#e84a27"],["indiana","Indiana","IU","#990000"],
["indianastate","Indiana State","INST","#00669a"],["iowa","Iowa","IOWA","#000000"],["iowastate","Iowa State","ISU","#c8102e"],["kansas","Kansas","KU","#0051ba"],
["kentucky","Kentucky","UK","#0033a0"],["louisville","Louisville","LOU","#ad0000"],["lsu","LSU","LSU","#461d7c"],["marquette","Marquette","MARQ","#003366"],
["maryland","Maryland","MD","#e03a3e"],["miami","Miami (FL)","MIA","#f47321"],["michigan","Michigan","MICH","#00274c"],["michiganstate","Michigan State","MSU","#18453b"],
["mississippistate","Mississippi State","MSST","#660000"],["northcarolina","North Carolina","UNC","#7bafd4"],["notredame","Notre Dame","ND","#0c2340"],["ohiostate","Ohio State","OSU","#bb0000"],
["oregon","Oregon","ORE","#154733"],["purdue","Purdue","PUR","#b1946c"],["saintlouis","Saint Louis","SLU","#003da5"],["stjohns","St. John's","SJU","#ba0c2f"],
["syracuse","Syracuse","SYR","#f76900"],["tcu","TCU","TCU","#4d1979"],["tennessee","Tennessee","TENN","#ff8200"],["texas","Texas","TEX","#bf5700"],
["texastech","Texas Tech","TTU","#cc0000"],["uconn","UConn","UCONN","#000e2f"],["ucla","UCLA","UCLA","#2d68c4"],["unlv","UNLV","UNLV","#cf0a2c"],
["usc","USC","USC","#990000"],["vanderbilt","Vanderbilt","VAN","#866d4b"],["villanova","Villanova","NOVA","#00205b"],["virginia","Virginia","UVA","#232d4b"],
["wakeforest","Wake Forest","WAKE","#9e7e38"],["wisconsin","Wisconsin","WIS","#c5050c"]
].map(([id,n,ab,c])=>({id,n,ab,c,m:[n],lg:"College"})));
