/* Unit progression catalogue, isolated from battle simulation. */
(()=>{"use strict";
const UNIT_DEVELOPMENT={
 rifle:{name:"Rifle Squad",role:"MANOEUVRE INFANTRY",upgrades:[["marksmanship","Marksmanship Drills","Accuracy +5% in combat",1,1],["combatRig","Modular Combat Rig","Major equipment refit · visible vest and helmet changes",2,2],["fireteam","Fireteam Coordination","Suppression recovery +12%",3,2]]},
 mg:{name:"Machine-Gun Team",role:"SUSTAINED FIRE",upgrades:[["gunner","Gunner Qualification","Accuracy +6%",1,1],["tripodKit","Tripod & Optics Kit","Major equipment refit · visible support kit",2,2],["sustained","Sustained-Fire Drills","Fire rate +8%",3,2]]},
 eng:{name:"Combat Engineer Section",role:"FIELD ENGINEERING",upgrades:[["fieldcraft","Fieldcraft Training","Suppression recovery +12%",1,1],["breachKit","Engineer Equipment Set","Major equipment refit · visible pouches and helmet kit",2,2],["minecraft","Demolition Procedures","Engineering work and mine deployment improved",3,2]]},
 at:{name:"Anti-Armour Team",role:"ANTI-ARMOUR",upgrades:[["missileDrill","Missile Team Drills","Launcher accuracy +6%",1,1],["opticKit","Advanced Sight & Harness","Major equipment refit · visible optic and load-bearing kit",2,2],["reloadDrill","Reload & Displacement Drills","Suppression recovery +8%",3,2]]},
 drone:{name:"UAV / FPV Team",role:"UNMANNED SYSTEMS",upgrades:[["flightSchool","Flight School","Drone accuracy +5%",1,1],["payloadKit","Field Payload Package","Major equipment refit · visible operator kit",2,2],["dataLink","Resilient Data Link","Drone damage +8%",3,2]]},
 sniper:{name:"Reconnaissance / Marksman Team",role:"RECONNAISSANCE",upgrades:[["observation","Observation Training","Accuracy +6%",1,1],["ghillieKit","Camouflage & Optics Set","Major equipment refit · visible camouflage additions",2,2],["precision","Precision Shooting","Suppression recovery +8%",3,2]]}
};

window.IRON_LINE_UNIT_DEVELOPMENT=UNIT_DEVELOPMENT;
})();
