/* Persistent Campaign HQ progression; Custom Battle uses its own temporary requisition tree. */
(()=>{"use strict";
const UNIT_DEVELOPMENT={
 rifle:{name:"Rifle Squad",role:"MANOEUVRE INFANTRY",upgrades:[["marksmanship","Marksmanship Drills","Accuracy +5% in combat",1,1],["combatRig","Modular Combat Rig","Major equipment refit · visible vest and helmet changes",2,2],["fireteam","Fireteam Coordination","Suppression recovery +12%",3,2]]},
 mg:{name:"Machine-Gun Team",role:"SUSTAINED FIRE",upgrades:[["gunner","Gunner Qualification","Accuracy +6%",1,1],["tripodKit","Tripod & Optics Kit","Major equipment refit · visible support kit",2,2],["sustained","Sustained-Fire Drills","Fire rate +8%",3,2]]},
 eng:{name:"Combat Engineer Section",role:"FIELD ENGINEERING",upgrades:[["fieldcraft","Fieldcraft Training","Suppression recovery +12%",1,1],["breachKit","Engineer Equipment Set","Major equipment refit · visible pouches and helmet kit",2,2],["minecraft","Demolition Procedures","Engineering work and mine deployment improved",3,2]]},
 atgm:{name:"Anti-Tank Guided Missile Team",role:"ANTI-ARMOUR",upgrades:[["missileDrill","Missile Team Drills","Launcher accuracy +6%",1,1],["opticKit","Advanced Sight & Harness","Major equipment refit · visible optic and load-bearing kit",2,2],["reloadDrill","Reload & Displacement Drills","Suppression recovery +8%",3,2]]},
 drone:{name:"UAV / FPV Team",role:"UNMANNED SYSTEMS",upgrades:[["flightSchool","Flight School","Drone accuracy +5%",1,1],["payloadKit","Field Payload Package","Major equipment refit · visible operator kit",2,2],["dataLink","Resilient Data Link","Drone damage +8%",3,2]]},
 sniper:{name:"Reconnaissance / Marksman Team",role:"RECONNAISSANCE",upgrades:[["observation","Observation Training","Accuracy +6%",1,1],["ghillieKit","Camouflage & Optics Set","Major equipment refit · visible camouflage additions",2,2],["precision","Precision Shooting","Suppression recovery +8%",3,2]]}
, rpg:{name:"RPG Team",role:"ANTI-ARMOUR / ASSAULT",upgrades:[["warheadDrill","Warhead Selection","Improved selection of anti-armour and thermobaric ammunition",1,1],["sightKit","Launcher Sight Kit","Major equipment refit · visible launcher sight and carry kit",2,2],["displaceDrill","Shoot & Displace","Reload and suppression recovery improved",3,2]]}
, babayaga:{name:"Baba Yaga Heavy UAV Team",role:"HEAVY UNMANNED SYSTEMS",upgrades:[["nightFlight","Night Flight Training","Heavy UAV accuracy +5%",1,1],["payloadRig","Heavy Payload Rig","Major equipment refit · visible payload and operator kit",2,2],["secureLink","Resilient Control Link","Heavy UAV damage +8%",3,2]]}
, hkvol:{name:"Hong Kong Volunteer Recon Team",role:"RECONNAISSANCE · FICTIONAL",upgrades:[["fieldObservation","Field Observation","Reconnaissance accuracy +5%",1,1],["commsKit","Secure Communications Kit","Major equipment refit · visible radio and field kit",2,2],["spotterDrill","Observer / Marksman Drills","Spotter effectiveness +8%",3,2]]}
, tos:{name:"TOS-1A Heavy Rocket Launcher",role:"ARMOURED FIRE SUPPORT",upgrades:[["crewDrill","Crew Qualification","Reload readiness +5%",1,1],["thermalSight","Thermal Observation Sight","Major equipment refit · improved sight package",2,2],["batteryCoord","Battery Coordination","Area-fire effectiveness +5%",3,2]]}
};

window.IRON_LINE_UNIT_DEVELOPMENT=UNIT_DEVELOPMENT;
})();
