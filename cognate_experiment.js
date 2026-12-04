/*************************** 
 * Cognate_Experiment *
 ***************************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.5.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'cognate_experiment';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color('white'),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
flowScheduler.add(consentRoutineBegin());
flowScheduler.add(consentRoutineEachFrame());
flowScheduler.add(consentRoutineEnd());
flowScheduler.add(demographicsRoutineBegin());
flowScheduler.add(demographicsRoutineEachFrame());
flowScheduler.add(demographicsRoutineEnd());
const audio_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(audio_loopLoopBegin(audio_loopLoopScheduler));
flowScheduler.add(audio_loopLoopScheduler);
flowScheduler.add(audio_loopLoopEnd);


flowScheduler.add(instructionsRoutineBegin());
flowScheduler.add(instructionsRoutineEachFrame());
flowScheduler.add(instructionsRoutineEnd());
const practice_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(practice_loopLoopBegin(practice_loopLoopScheduler));
flowScheduler.add(practice_loopLoopScheduler);
flowScheduler.add(practice_loopLoopEnd);


flowScheduler.add(practice_endRoutineBegin());
flowScheduler.add(practice_endRoutineEachFrame());
flowScheduler.add(practice_endRoutineEnd());
const main_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(main_loopLoopBegin(main_loopLoopScheduler));
flowScheduler.add(main_loopLoopScheduler);
flowScheduler.add(main_loopLoopEnd);


flowScheduler.add(main_endRoutineBegin());
flowScheduler.add(main_endRoutineEachFrame());
flowScheduler.add(main_endRoutineEnd());
flowScheduler.add(lex_instrRoutineBegin());
flowScheduler.add(lex_instrRoutineEachFrame());
flowScheduler.add(lex_instrRoutineEnd());
const lex_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(lex_loopLoopBegin(lex_loopLoopScheduler));
flowScheduler.add(lex_loopLoopScheduler);
flowScheduler.add(lex_loopLoopEnd);


flowScheduler.add(tr_instrRoutineBegin());
flowScheduler.add(tr_instrRoutineEachFrame());
flowScheduler.add(tr_instrRoutineEnd());
const tr_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(tr_loopLoopBegin(tr_loopLoopScheduler));
flowScheduler.add(tr_loopLoopScheduler);
flowScheduler.add(tr_loopLoopEnd);


flowScheduler.add(leapqRoutineBegin());
flowScheduler.add(leapqRoutineEachFrame());
flowScheduler.add(leapqRoutineEnd());
flowScheduler.add(debriefRoutineBegin());
flowScheduler.add(debriefRoutineEachFrame());
flowScheduler.add(debriefRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'practice.csv', 'path': 'practice.csv'},
    {'name': 'audio/prac_cheese.wav', 'path': 'audio/prac_cheese.wav'},
    {'name': 'images/knife.png', 'path': 'images/knife.png'},
    {'name': 'images/kite.png', 'path': 'images/kite.png'},
    {'name': 'images/drum.png', 'path': 'images/drum.png'},
    {'name': 'images/wallet.png', 'path': 'images/wallet.png'},
    {'name': 'audio/prac_door.wav', 'path': 'audio/prac_door.wav'},
    {'name': 'images/key.png', 'path': 'images/key.png'},
    {'name': 'images/tiger.png', 'path': 'images/tiger.png'},
    {'name': 'images/lemon.png', 'path': 'images/lemon.png'},
    {'name': 'images/rainbow.png', 'path': 'images/rainbow.png'},
    {'name': 'audio/prac_letter.wav', 'path': 'audio/prac_letter.wav'},
    {'name': 'images/pen.png', 'path': 'images/pen.png'},
    {'name': 'images/giraffe.png', 'path': 'images/giraffe.png'},
    {'name': 'images/pumpkin.png', 'path': 'images/pumpkin.png'},
    {'name': 'images/mushroom.png', 'path': 'images/mushroom.png'},
    {'name': 'audio/prac_paper.wav', 'path': 'audio/prac_paper.wav'},
    {'name': 'images/scissors.png', 'path': 'images/scissors.png'},
    {'name': 'images/snake.png', 'path': 'images/snake.png'},
    {'name': 'images/zebra.png', 'path': 'images/zebra.png'},
    {'name': 'images/trumpet.png', 'path': 'images/trumpet.png'},
    {'name': 'main.csv', 'path': 'main.csv'},
    {'name': 'audio/tc_taxi.wav', 'path': 'audio/tc_taxi.wav'},
    {'name': 'images/driver.png', 'path': 'images/driver.png'},
    {'name': 'images/sewing_machine.png', 'path': 'images/sewing_machine.png'},
    {'name': 'images/cement_mixer.png', 'path': 'images/cement_mixer.png'},
    {'name': 'images/puzzle.png', 'path': 'images/puzzle.png'},
    {'name': 'audio/tc_train.wav', 'path': 'audio/tc_train.wav'},
    {'name': 'images/train_station.png', 'path': 'images/train_station.png'},
    {'name': 'images/necklace.png', 'path': 'images/necklace.png'},
    {'name': 'images/squirrel.png', 'path': 'images/squirrel.png'},
    {'name': 'images/tea.png', 'path': 'images/tea.png'},
    {'name': 'audio/tc_hotel.wav', 'path': 'audio/tc_hotel.wav'},
    {'name': 'images/reception.png', 'path': 'images/reception.png'},
    {'name': 'images/oyster.png', 'path': 'images/oyster.png'},
    {'name': 'images/shark.png', 'path': 'images/shark.png'},
    {'name': 'images/kindergarten.png', 'path': 'images/kindergarten.png'},
    {'name': 'audio/tc_uniform.wav', 'path': 'audio/tc_uniform.wav'},
    {'name': 'images/washing_machine.png', 'path': 'images/washing_machine.png'},
    {'name': 'images/dartboard.png', 'path': 'images/dartboard.png'},
    {'name': 'images/ice_bag.png', 'path': 'images/ice_bag.png'},
    {'name': 'images/stapler.png', 'path': 'images/stapler.png'},
    {'name': 'audio/tc_coffee.wav', 'path': 'audio/tc_coffee.wav'},
    {'name': 'images/mug.png', 'path': 'images/mug.png'},
    {'name': 'images/lamp.png', 'path': 'images/lamp.png'},
    {'name': 'images/ladybug.png', 'path': 'images/ladybug.png'},
    {'name': 'images/bicycle.png', 'path': 'images/bicycle.png'},
    {'name': 'audio/tc_tomato.wav', 'path': 'audio/tc_tomato.wav'},
    {'name': 'images/pizza.png', 'path': 'images/pizza.png'},
    {'name': 'images/cactus.png', 'path': 'images/cactus.png'},
    {'name': 'images/croissant.png', 'path': 'images/croissant.png'},
    {'name': 'images/sunglasses.png', 'path': 'images/sunglasses.png'},
    {'name': 'audio/tc_potato.wav', 'path': 'audio/tc_potato.wav'},
    {'name': 'images/electric_fryer.png', 'path': 'images/electric_fryer.png'},
    {'name': 'images/binoculars.png', 'path': 'images/binoculars.png'},
    {'name': 'images/turtle.png', 'path': 'images/turtle.png'},
    {'name': 'images/sunflower.png', 'path': 'images/sunflower.png'},
    {'name': 'audio/tc_police.wav', 'path': 'audio/tc_police.wav'},
    {'name': 'images/siren.png', 'path': 'images/siren.png'},
    {'name': 'images/butterfly.png', 'path': 'images/butterfly.png'},
    {'name': 'images/vacuum_cleaner.png', 'path': 'images/vacuum_cleaner.png'},
    {'name': 'images/camera.png', 'path': 'images/camera.png'},
    {'name': 'audio/tc_professor.wav', 'path': 'audio/tc_professor.wav'},
    {'name': 'images/blackboard.png', 'path': 'images/blackboard.png'},
    {'name': 'images/umbrella.png', 'path': 'images/umbrella.png'},
    {'name': 'images/oven.png', 'path': 'images/oven.png'},
    {'name': 'images/alarm_clock.png', 'path': 'images/alarm_clock.png'},
    {'name': 'audio/tc_pilot.wav', 'path': 'audio/tc_pilot.wav'},
    {'name': 'images/jet_plane.png', 'path': 'images/jet_plane.png'},
    {'name': 'images/unicorn.png', 'path': 'images/unicorn.png'},
    {'name': 'images/post_office.png', 'path': 'images/post_office.png'},
    {'name': 'images/kiosk.png', 'path': 'images/kiosk.png'},
    {'name': 'audio/tc_doctor.wav', 'path': 'audio/tc_doctor.wav'},
    {'name': 'images/stethoscope.png', 'path': 'images/stethoscope.png'},
    {'name': 'images/magnet.png', 'path': 'images/magnet.png'},
    {'name': 'images/abacus.png', 'path': 'images/abacus.png'},
    {'name': 'images/hairdryer.png', 'path': 'images/hairdryer.png'},
    {'name': 'audio/tc_corridor.wav', 'path': 'audio/tc_corridor.wav'},
    {'name': 'images/door.png', 'path': 'images/door.png'},
    {'name': 'images/kangaroo.png', 'path': 'images/kangaroo.png'},
    {'name': 'images/airport.png', 'path': 'images/airport.png'},
    {'name': 'images/toaster.png', 'path': 'images/toaster.png'},
    {'name': 'audio/tc_captain.wav', 'path': 'audio/tc_captain.wav'},
    {'name': 'images/ship.png', 'path': 'images/ship.png'},
    {'name': 'images/house.png', 'path': 'images/house.png'},
    {'name': 'images/motorcycle.png', 'path': 'images/motorcycle.png'},
    {'name': 'images/horse.png', 'path': 'images/horse.png'},
    {'name': 'audio/tc_ambulance.wav', 'path': 'audio/tc_ambulance.wav'},
    {'name': 'images/hospital.png', 'path': 'images/hospital.png'},
    {'name': 'images/crab.png', 'path': 'images/crab.png'},
    {'name': 'images/plum.png', 'path': 'images/plum.png'},
    {'name': 'images/rose.png', 'path': 'images/rose.png'},
    {'name': 'audio/tc_football.wav', 'path': 'audio/tc_football.wav'},
    {'name': 'images/goal.png', 'path': 'images/goal.png'},
    {'name': 'images/mailbox.png', 'path': 'images/mailbox.png'},
    {'name': 'images/teapot.png', 'path': 'images/teapot.png'},
    {'name': 'images/hedgehog.png', 'path': 'images/hedgehog.png'},
    {'name': 'audio/tc_shampoo.wav', 'path': 'audio/tc_shampoo.wav'},
    {'name': 'images/hair.png', 'path': 'images/hair.png'},
    {'name': 'images/kettle.png', 'path': 'images/kettle.png'},
    {'name': 'images/deer.png', 'path': 'images/deer.png'},
    {'name': 'images/saddle.png', 'path': 'images/saddle.png'},
    {'name': 'audio/tc_panda.wav', 'path': 'audio/tc_panda.wav'},
    {'name': 'images/bamboo.png', 'path': 'images/bamboo.png'},
    {'name': 'images/harmonica.png', 'path': 'images/harmonica.png'},
    {'name': 'images/yo_yo.png', 'path': 'images/yo_yo.png'},
    {'name': 'images/screwdriver.png', 'path': 'images/screwdriver.png'},
    {'name': 'audio/tc_ketchup.wav', 'path': 'audio/tc_ketchup.wav'},
    {'name': 'images/hot_dog.png', 'path': 'images/hot_dog.png'},
    {'name': 'images/lightning.png', 'path': 'images/lightning.png'},
    {'name': 'images/spider.png', 'path': 'images/spider.png'},
    {'name': 'images/wheelbarrow.png', 'path': 'images/wheelbarrow.png'},
    {'name': 'audio/tc_basketball.wav', 'path': 'audio/tc_basketball.wav'},
    {'name': 'images/hoop.png', 'path': 'images/hoop.png'},
    {'name': 'images/rooster.png', 'path': 'images/rooster.png'},
    {'name': 'images/parachute.png', 'path': 'images/parachute.png'},
    {'name': 'images/daisy.png', 'path': 'images/daisy.png'},
    {'name': 'audio/nc_bottle.wav', 'path': 'audio/nc_bottle.wav'},
    {'name': 'images/refrigerator.png', 'path': 'images/refrigerator.png'},
    {'name': 'images/helicopter.png', 'path': 'images/helicopter.png'},
    {'name': 'images/globe.png', 'path': 'images/globe.png'},
    {'name': 'images/socks.png', 'path': 'images/socks.png'},
    {'name': 'audio/nc_apple.wav', 'path': 'audio/nc_apple.wav'},
    {'name': 'images/tree.png', 'path': 'images/tree.png'},
    {'name': 'images/lollipop.png', 'path': 'images/lollipop.png'},
    {'name': 'images/raincoat.png', 'path': 'images/raincoat.png'},
    {'name': 'images/igloo.png', 'path': 'images/igloo.png'},
    {'name': 'audio/nc_farmer.wav', 'path': 'audio/nc_farmer.wav'},
    {'name': 'images/cow.png', 'path': 'images/cow.png'},
    {'name': 'images/frisbee.png', 'path': 'images/frisbee.png'},
    {'name': 'images/sneakers.png', 'path': 'images/sneakers.png'},
    {'name': 'images/trap.png', 'path': 'images/trap.png'},
    {'name': 'audio/nc_ladder.wav', 'path': 'audio/nc_ladder.wav'},
    {'name': 'images/light_bulb.png', 'path': 'images/light_bulb.png'},
    {'name': 'images/cello.png', 'path': 'images/cello.png'},
    {'name': 'images/camel.png', 'path': 'images/camel.png'},
    {'name': 'images/volcano.png', 'path': 'images/volcano.png'},
    {'name': 'audio/nc_gloves.wav', 'path': 'audio/nc_gloves.wav'},
    {'name': 'images/snowball.png', 'path': 'images/snowball.png'},
    {'name': 'images/tent.png', 'path': 'images/tent.png'},
    {'name': 'images/flashlight.png', 'path': 'images/flashlight.png'},
    {'name': 'images/cat.png', 'path': 'images/cat.png'},
    {'name': 'audio/nc_soup.wav', 'path': 'audio/nc_soup.wav'},
    {'name': 'images/bowl.png', 'path': 'images/bowl.png'},
    {'name': 'images/pyramid.png', 'path': 'images/pyramid.png'},
    {'name': 'images/helmet.png', 'path': 'images/helmet.png'},
    {'name': 'images/microphone.png', 'path': 'images/microphone.png'},
    {'name': 'audio/nc_rabbit.wav', 'path': 'audio/nc_rabbit.wav'},
    {'name': 'images/carrot.png', 'path': 'images/carrot.png'},
    {'name': 'images/balloon.png', 'path': 'images/balloon.png'},
    {'name': 'images/blender.png', 'path': 'images/blender.png'},
    {'name': 'images/crayons.png', 'path': 'images/crayons.png'},
    {'name': 'audio/nc_flower.wav', 'path': 'audio/nc_flower.wav'},
    {'name': 'images/vase.png', 'path': 'images/vase.png'},
    {'name': 'images/ukulele.png', 'path': 'images/ukulele.png'},
    {'name': 'images/mouse.png', 'path': 'images/mouse.png'},
    {'name': 'images/sofa.png', 'path': 'images/sofa.png'},
    {'name': 'audio/nc_milk.wav', 'path': 'audio/nc_milk.wav'},
    {'name': 'images/cookies.png', 'path': 'images/cookies.png'},
    {'name': 'images/ruler.png', 'path': 'images/ruler.png'},
    {'name': 'images/usb_flash_drive.png', 'path': 'images/usb_flash_drive.png'},
    {'name': 'images/swimsuit.png', 'path': 'images/swimsuit.png'},
    {'name': 'audio/nc_book.wav', 'path': 'audio/nc_book.wav'},
    {'name': 'images/shelf.png', 'path': 'images/shelf.png'},
    {'name': 'images/jellyfish.png', 'path': 'images/jellyfish.png'},
    {'name': 'images/comb.png', 'path': 'images/comb.png'},
    {'name': 'images/soap.png', 'path': 'images/soap.png'},
    {'name': 'audio/nc_nurse.wav', 'path': 'audio/nc_nurse.wav'},
    {'name': 'images/syringe.png', 'path': 'images/syringe.png'},
    {'name': 'images/walrus.png', 'path': 'images/walrus.png'},
    {'name': 'images/banjo.png', 'path': 'images/banjo.png'},
    {'name': 'images/cabbage.png', 'path': 'images/cabbage.png'},
    {'name': 'audio/nc_plane.wav', 'path': 'audio/nc_plane.wav'},
    {'name': 'images/wings.png', 'path': 'images/wings.png'},
    {'name': 'images/cucumber.png', 'path': 'images/cucumber.png'},
    {'name': 'images/mask.png', 'path': 'images/mask.png'},
    {'name': 'images/raccoon.png', 'path': 'images/raccoon.png'},
    {'name': 'audio/nc_garden.wav', 'path': 'audio/nc_garden.wav'},
    {'name': 'images/rake.png', 'path': 'images/rake.png'},
    {'name': 'images/llama.png', 'path': 'images/llama.png'},
    {'name': 'images/whistle.png', 'path': 'images/whistle.png'},
    {'name': 'images/rhino.png', 'path': 'images/rhino.png'},
    {'name': 'audio/nc_egg.wav', 'path': 'audio/nc_egg.wav'},
    {'name': 'images/pan.png', 'path': 'images/pan.png'},
    {'name': 'images/ant.png', 'path': 'images/ant.png'},
    {'name': 'images/flute.png', 'path': 'images/flute.png'},
    {'name': 'images/skunk.png', 'path': 'images/skunk.png'},
    {'name': 'audio/nc_bird.wav', 'path': 'audio/nc_bird.wav'},
    {'name': 'images/nest.png', 'path': 'images/nest.png'},
    {'name': 'images/covered_wagon.png', 'path': 'images/covered_wagon.png'},
    {'name': 'images/radish.png', 'path': 'images/radish.png'},
    {'name': 'images/muffin.png', 'path': 'images/muffin.png'},
    {'name': 'audio/nc_forest.wav', 'path': 'audio/nc_forest.wav'},
    {'name': 'images/wolf.png', 'path': 'images/wolf.png'},
    {'name': 'images/sled.png', 'path': 'images/sled.png'},
    {'name': 'images/jar.png', 'path': 'images/jar.png'},
    {'name': 'images/surfboard.png', 'path': 'images/surfboard.png'},
    {'name': 'audio/nc_cave.wav', 'path': 'audio/nc_cave.wav'},
    {'name': 'images/bat.png', 'path': 'images/bat.png'},
    {'name': 'images/tricycle.png', 'path': 'images/tricycle.png'},
    {'name': 'images/doghouse.png', 'path': 'images/doghouse.png'},
    {'name': 'images/paperclip.png', 'path': 'images/paperclip.png'},
    {'name': 'audio/nc_mirror.wav', 'path': 'audio/nc_mirror.wav'},
    {'name': 'images/lipstick.png', 'path': 'images/lipstick.png'},
    {'name': 'images/whale.png', 'path': 'images/whale.png'},
    {'name': 'images/gorilla.png', 'path': 'images/gorilla.png'},
    {'name': 'images/stillson_wrench.png', 'path': 'images/stillson_wrench.png'},
    {'name': 'audio/nc_towel.wav', 'path': 'audio/nc_towel.wav'},
    {'name': 'images/shower.png', 'path': 'images/shower.png'},
    {'name': 'images/gong.png', 'path': 'images/gong.png'},
    {'name': 'images/dominos.png', 'path': 'images/dominos.png'},
    {'name': 'images/marbles.png', 'path': 'images/marbles.png'},
    {'name': 'audio/fc_pasta.wav', 'path': 'audio/fc_pasta.wav'},
    {'name': 'images/sauce.png', 'path': 'images/sauce.png'},
    {'name': 'images/candles.png', 'path': 'images/candles.png'},
    {'name': 'images/teddy_bear.png', 'path': 'images/teddy_bear.png'},
    {'name': 'images/skateboard.png', 'path': 'images/skateboard.png'},
    {'name': 'audio/fc_fabric.wav', 'path': 'audio/fc_fabric.wav'},
    {'name': 'images/cotton.png', 'path': 'images/cotton.png'},
    {'name': 'images/brick.png', 'path': 'images/brick.png'},
    {'name': 'images/corn.png', 'path': 'images/corn.png'},
    {'name': 'images/pineapple.png', 'path': 'images/pineapple.png'},
    {'name': 'audio/fc_closet.wav', 'path': 'audio/fc_closet.wav'},
    {'name': 'images/cleaning_cloth.png', 'path': 'images/cleaning_cloth.png'},
    {'name': 'images/toilet_brush.png', 'path': 'images/toilet_brush.png'},
    {'name': 'images/door_handle.png', 'path': 'images/door_handle.png'},
    {'name': 'images/shoe.png', 'path': 'images/shoe.png'},
    {'name': 'audio/fc_axe.wav', 'path': 'audio/fc_axe.wav'},
    {'name': 'images/logs.png', 'path': 'images/logs.png'},
    {'name': 'images/wheel.png', 'path': 'images/wheel.png'},
    {'name': 'images/beach.png', 'path': 'images/beach.png'},
    {'name': 'images/microwave.png', 'path': 'images/microwave.png'},
    {'name': 'audio/fc_box.wav', 'path': 'audio/fc_box.wav'},
    {'name': 'images/tape.png', 'path': 'images/tape.png'},
    {'name': 'images/gloves.png', 'path': 'images/gloves.png'},
    {'name': 'images/hourglass.png', 'path': 'images/hourglass.png'},
    {'name': 'images/parrot.png', 'path': 'images/parrot.png'},
    {'name': 'audio/fc_dish.wav', 'path': 'audio/fc_dish.wav'},
    {'name': 'images/sponge.png', 'path': 'images/sponge.png'},
    {'name': 'images/toothbrush.png', 'path': 'images/toothbrush.png'},
    {'name': 'images/eraser.png', 'path': 'images/eraser.png'},
    {'name': 'images/paintbrush.png', 'path': 'images/paintbrush.png'},
    {'name': 'audio/fc_pill.wav', 'path': 'audio/fc_pill.wav'},
    {'name': 'images/mouth.png', 'path': 'images/mouth.png'},
    {'name': 'images/robot.png', 'path': 'images/robot.png'},
    {'name': 'images/flower.png', 'path': 'images/flower.png'},
    {'name': 'images/brush.png', 'path': 'images/brush.png'},
    {'name': 'audio/fc_fish.wav', 'path': 'audio/fc_fish.wav'},
    {'name': 'images/aquarium.png', 'path': 'images/aquarium.png'},
    {'name': 'images/socket.png', 'path': 'images/socket.png'},
    {'name': 'images/coffee_grinder.png', 'path': 'images/coffee_grinder.png'},
    {'name': 'images/iron.png', 'path': 'images/iron.png'},
    {'name': 'audio/fc_leaf.wav', 'path': 'audio/fc_leaf.wav'},
    {'name': 'images/pond.png', 'path': 'images/pond.png'},
    {'name': 'images/bathtub.png', 'path': 'images/bathtub.png'},
    {'name': 'images/pillow.png', 'path': 'images/pillow.png'},
    {'name': 'images/owl.png', 'path': 'images/owl.png'},
    {'name': 'audio/fc_bay.wav', 'path': 'audio/fc_bay.wav'},
    {'name': 'images/sailboat.png', 'path': 'images/sailboat.png'},
    {'name': 'images/child.png', 'path': 'images/child.png'},
    {'name': 'images/hammer.png', 'path': 'images/hammer.png'},
    {'name': 'images/compass.png', 'path': 'images/compass.png'},
    {'name': 'audio/fc_bell.wav', 'path': 'audio/fc_bell.wav'},
    {'name': 'images/ribbon.png', 'path': 'images/ribbon.png'},
    {'name': 'images/belt.png', 'path': 'images/belt.png'},
    {'name': 'images/book.png', 'path': 'images/book.png'},
    {'name': 'images/pencil_sharpener.png', 'path': 'images/pencil_sharpener.png'},
    {'name': 'audio/fc_band.wav', 'path': 'audio/fc_band.wav'},
    {'name': 'images/stage.png', 'path': 'images/stage.png'},
    {'name': 'images/package.png', 'path': 'images/package.png'},
    {'name': 'images/tractor.png', 'path': 'images/tractor.png'},
    {'name': 'images/snail.png', 'path': 'images/snail.png'},
    {'name': 'audio/fc_car.wav', 'path': 'audio/fc_car.wav'},
    {'name': 'images/accident.png', 'path': 'images/accident.png'},
    {'name': 'images/avalanche.png', 'path': 'images/avalanche.png'},
    {'name': 'images/cherry.png', 'path': 'images/cherry.png'},
    {'name': 'images/saxophone.png', 'path': 'images/saxophone.png'},
    {'name': 'audio/fc_dam.wav', 'path': 'audio/fc_dam.wav'},
    {'name': 'images/lake.png', 'path': 'images/lake.png'},
    {'name': 'images/chimney.png', 'path': 'images/chimney.png'},
    {'name': 'images/strawberry.png', 'path': 'images/strawberry.png'},
    {'name': 'images/hamburger.png', 'path': 'images/hamburger.png'},
    {'name': 'audio/fc_eye.wav', 'path': 'audio/fc_eye.wav'},
    {'name': 'images/magnifying_glass.png', 'path': 'images/magnifying_glass.png'},
    {'name': 'images/telescope.png', 'path': 'images/telescope.png'},
    {'name': 'images/pepper.png', 'path': 'images/pepper.png'},
    {'name': 'images/banana.png', 'path': 'images/banana.png'},
    {'name': 'audio/fc_kayak.wav', 'path': 'audio/fc_kayak.wav'},
    {'name': 'images/river.png', 'path': 'images/river.png'},
    {'name': 'images/ski_run.png', 'path': 'images/ski_run.png'},
    {'name': 'images/sandwich.png', 'path': 'images/sandwich.png'},
    {'name': 'images/bee.png', 'path': 'images/bee.png'},
    {'name': 'audio/fc_lamb.wav', 'path': 'audio/fc_lamb.wav'},
    {'name': 'images/sheep.png', 'path': 'images/sheep.png'},
    {'name': 'images/desk.png', 'path': 'images/desk.png'},
    {'name': 'images/calculator.png', 'path': 'images/calculator.png'},
    {'name': 'images/rocket.png', 'path': 'images/rocket.png'},
    {'name': 'audio/fc_harp.wav', 'path': 'audio/fc_harp.wav'},
    {'name': 'images/piano.png', 'path': 'images/piano.png'},
    {'name': 'images/tank.png', 'path': 'images/tank.png'},
    {'name': 'images/spinach.png', 'path': 'images/spinach.png'},
    {'name': 'images/smartwatch.png', 'path': 'images/smartwatch.png'},
    {'name': 'audio/fc_mama.wav', 'path': 'audio/fc_mama.wav'},
    {'name': 'images/father.png', 'path': 'images/father.png'},
    {'name': 'images/spoon.png', 'path': 'images/spoon.png'},
    {'name': 'images/pirate.png', 'path': 'images/pirate.png'},
    {'name': 'images/tulip.png', 'path': 'images/tulip.png'},
    {'name': 'lextale.csv', 'path': 'lextale.csv'},
    {'name': 'translation.csv', 'path': 'translation.csv'},
    {'name': 'audio/sound_check.wav', 'path': 'audio/sound_check.wav'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var welcome_title;
var consentClock;
var consent_text;
var demographicsClock;
var demo_keepalive;
var audio_checkClock;
var check_text;
var snd_check;
var instructionsClock;
var instr_text;
var trialClock;
var fixation;
var labels;
var n_items;
var idx;
var order;
var img_target;
var img_d1;
var img_d2;
var img_d3;
var snd;
var mouse;
var practice_endClock;
var end_prac_text;
var main_endClock;
var main_end_text;
var lex_instrClock;
var lex_instr_text;
var lex_trialClock;
var lex_word;
var btn_yes;
var btn_no;
var lex_word_corr;
var lex_nonword_corr;
var tr_instrClock;
var tr_instr_text;
var tr_trialClock;
var tr_word;
var tr_box;
var btn_next;
var btn_idk;
var leapqClock;
var leapq_keepalive;
var debriefClock;
var debrief_text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  welcome_title = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcome_title',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.035,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // ===== device_code: Begin Experiment (JS) =====
  // Telefon/tablet dik tutulursa ekranı kaplayan bir uyarı gösterir.
  window.isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  window.orientCheck = function () {
    var portrait = window.innerHeight > window.innerWidth;
    var el = document.getElementById('orient-overlay');
    if (window.isTouchDevice && portrait) {
      if (!el) {
        el = document.createElement('div');
        el.id = 'orient-overlay';
        el.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#ffffff;display:flex;'
          + 'flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;'
          + 'font-family:"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;color:#1f2328;';
        el.innerHTML = '<div style="font-size:64px;line-height:1;margin-bottom:16px">&#8635;</div>'
          + '<div style="font-size:22px;font-weight:600;margin-bottom:8px">Lütfen cihazınızı yatay konuma çeviriniz.</div>'
          + '<div style="font-size:16px;color:#57606a">Çalışma, cihaz yatay tutulduğunda devam edecektir.</div>';
        document.body.appendChild(el);
      }
      el.style.display = 'flex';
    } else if (el) {
      el.style.display = 'none';
    }
  };
  window.addEventListener('resize', window.orientCheck);
  window.addEventListener('orientationchange', window.orientCheck);
  window.orientCheck();
  
  // ===== Ses kilidini açma (tablet/telefon) =====
  // iPad/iPhone ve bazı Android tarayıcılar sesi ancak bir dokunuştan sonra açar.
  window.audioUnlock = function () {
    try {
      var H = window.Howler;
      if (H && H.ctx) {
        if (H.ctx.state !== 'running') { H.ctx.resume(); }
        var buf = H.ctx.createBuffer(1, 1, 22050);
        var src = H.ctx.createBufferSource();
        src.buffer = buf; src.connect(H.ctx.destination); src.start(0);
      }
    } catch (e) {}
  };
  ['touchend', 'click', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, window.audioUnlock, true);
  });
  
  // ===== Ekran tasarımı (HTML sayfaları) =====
  window.ui_done = false;
  window.ui_choice = null;
  window.uiShow = function (html, opts) {
    opts = opts || {};
    var buttons = opts.buttons || [{ label: 'Devam', value: 'continue', primary: true }];
    var delay = (opts.delay === undefined) ? 2 : opts.delay;
    window.ui_done = false;
    window.ui_choice = null;
    if (!document.getElementById('ui-style')) {
      var st = document.createElement('style');
      st.id = 'ui-style';
      st.textContent = ''
        + '#ui-overlay{position:fixed;inset:0;z-index:99998;overflow-y:auto;background:#f4f5f7;cursor:auto;display:flex;align-items:flex-start;justify-content:center;'
        + 'font-family:"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;color:#1f2328;-webkit-font-smoothing:antialiased}'
        + '#ui-overlay *{box-sizing:border-box}'
        + '#ui-card{background:#fff;border:1px solid #d8dee4;border-radius:12px;max-width:780px;width:100%;margin:6vh 16px;padding:clamp(20px,4vw,40px) clamp(18px,4vw,44px);'
        + 'font-size:clamp(15px,1.15vw + 8px,19px);line-height:1.6;text-align:left}'
        + '#ui-card h1{font-size:1.45em;line-height:1.3;margin:0 0 .7em;font-weight:700}'
        + '#ui-card p{margin:0 0 .85em}'
        + '#ui-card ul,#ui-card ol{margin:0 0 .85em;padding-left:1.3em}'
        + '#ui-card li{margin:0 0 .35em}'
        + '#ui-card .meta{color:#57606a;font-size:.92em;margin-top:-.3em}'
        + '#ui-card .box{background:#f6f8fa;border:1px solid #d8dee4;border-radius:8px;padding:.7em 1em;margin:0 0 .85em}'
        + '#ui-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:1.4em}'
        + '#ui-btns button{font:inherit;font-weight:600;font-size:1em;padding:.65em 2.2em;border-radius:8px;cursor:pointer;border:1px solid #d8dee4;background:#fff;color:#1f2328}'
        + '#ui-btns button.primary{background:#1a7f37;border-color:#1a7f37;color:#fff}'
        + '#ui-btns button:disabled{opacity:.45;cursor:default}'
        + '#ui-hint{text-align:center;color:#57606a;font-size:.85em;margin-top:.9em}';
      document.head.appendChild(st);
    }
    var old = document.getElementById('ui-overlay');
    if (old) { old.remove(); }
    var ov = document.createElement('div');
    ov.id = 'ui-overlay';
    var bhtml = '';
    buttons.forEach(function (b, i) {
      bhtml += '<button type="button" data-v="' + b.value + '"' + (b.primary ? ' class="primary"' : '') + (delay > 0 ? ' disabled' : '') + '>' + b.label + '</button>';
    });
    var hint = (opts.space === false || opts.autoEnd) ? '' : '<div id="ui-hint">Bilgisayarda BOŞLUK tuşunu da kullanabilirsiniz.</div>';
    ov.innerHTML = '<div id="ui-card">' + html + (opts.autoEnd ? '' : '<div id="ui-btns">' + bhtml + '</div>' + hint) + '</div>';
    document.body.appendChild(ov);
    var finish = function (v) { if (window.ui_done) { return; } window.ui_choice = v; window.ui_done = true; };
    ov.querySelectorAll('#ui-btns button').forEach(function (btn) {
      btn.addEventListener('click', function () { if (!btn.disabled) { finish(btn.getAttribute('data-v')); } });
    });
    var ready = (delay <= 0);
    if (!ready) {
      window.setTimeout(function () {
        ready = true;
        ov.querySelectorAll('#ui-btns button').forEach(function (btn) { btn.disabled = false; });
      }, delay * 1000);
    }
    window.ui_keyHandler = function (e) {
      if (opts.space === false || !ready) { return; }
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        var p = buttons.filter(function (b) { return b.primary; })[0] || buttons[0];
        finish(p.value);
      }
    };
    document.addEventListener('keydown', window.ui_keyHandler, true);
    if (opts.autoEnd) { window.setTimeout(function () { finish('auto'); }, opts.autoEnd * 1000); }
  };
  window.uiHide = function () {
    var ov = document.getElementById('ui-overlay');
    if (ov) { ov.remove(); }
    if (window.ui_keyHandler) { document.removeEventListener('keydown', window.ui_keyHandler, true); window.ui_keyHandler = null; }
  };
  
  // ===== Ekran metinleri (değiştirmek için yalnızca burayı düzenleyin) =====
  window.PAGES = {
  welcome: ["<h1>İkinci Dil Olarak İngilizcede Sözlü Cümle Anlama</h1>"
   + "<p class='meta'>Araştırmacı: <b>Mert ÇETİNOK</b>, Doktora Öğrencisi<br>Yıldız Teknik Üniversitesi, İngiliz Dili Eğitimi Anabilim Dalı</p>"
   + "<p>Bu çalışmaya gösterdiğiniz ilgi için teşekkür ederiz. Çalışma <b>yaklaşık 20-25 dakika</b> sürmektedir.</p>"
   + "<p>Lütfen çalışmayı <b>sessiz bir ortamda</b>, <b>kulaklık kullanarak</b> ve <b>tek oturumda</b> tamamlayınız.</p>"
   + "<p>Telefon ya da tablet kullanıyorsanız cihazınızı <b>yatay</b> tutunuz ve <b>sessiz modu kapatınız</b>.</p>",
   {buttons: [{label: 'Devam', value: 'continue', primary: true}], delay: 2}],
  consent: ["<h1>Bilgilendirilmiş Onam</h1>"
   + "<p>Bu çalışma, İngilizce cümlelerin dinlenerek nasıl anlaşıldığını incelemektedir. Çalışmada:</p>"
   + "<ul><li>kişisel bilgileriniz ve dil geçmişinizle ilgili kısa soruları yanıtlayacak,</li><li>İngilizce cümleler dinleyecek,</li><li>kısa bir kelime testi ve bir çeviri görevi yapacaksınız.</li></ul>"
   + "<p>Katılım <b>tamamen gönüllüdür</b>. İstediğiniz an, hiçbir gerekçe göstermeden tarayıcı penceresini kapatarak çalışmayı bırakabilirsiniz.</p>"
   + "<p><b>Adınız sorulmayacaktır.</b> Yanıtlarınız yalnızca bir katılımcı koduyla kaydedilecek ve yalnızca bilimsel amaçlarla kullanılacaktır.</p>"
   + "<p>Aşağıdaki düğmeye basarak bu araştırmaya gönüllü olarak katılmayı kabul ettiğimi beyan ederim. Katılmak istemiyorsanız bu pencereyi kapatabilirsiniz.</p>",
   {buttons: [{label: 'Kabul ediyorum', value: 'continue', primary: true}], delay: 3, space: false}],
  audio: ["<h1>Ses Kontrolü</h1>"
   + "<p>Lütfen şimdi <b>kulaklığınızı takınız</b>.</p>"
   + "<p>Birazdan İngilizce bir cümle duyacaksınız. Cihazınızın ses düzeyini <b>rahatça duyabileceğiniz</b> bir seviyeye getiriniz.</p>"
   + "<ul><li>Telefon ya da tablet kullanıyorsanız cihazınızın <b>sessiz modda olmadığından</b> ve ses düzeyinin açık olduğundan emin olunuz.</li><li>Cümleyi net duyamadıysanız <b>TEKRAR DİNLE</b> düğmesini seçiniz.</li><li>Ses net ve rahat olduğunda <b>DEVAM</b> düğmesini seçiniz.</li></ul>",
   {buttons: [{label: 'Tekrar dinle', value: 'again'}, {label: 'Devam', value: 'continue', primary: true}], delay: 3, space: false}],
  instructions: ["<h1>Bölüm 2: Cümle–Resim Eşleştirme Görevi</h1>"
   + "<p>Bu görevde ekranda <b>dört resim</b> göreceksiniz. Birkaç saniye sonra, <b>son kelimesinden önce biten</b> İngilizce bir cümle duyacaksınız.</p>"
   + "<p>Göreviniz, <b>cümleyi en iyi tamamlayan resme</b> tıklamak ya da dokunmaktır.</p>"
   + "<ul><li>Yalnızca <b>cümle bittikten sonra</b> yanıt verebilirsiniz.</li>"
   + "<li>Lütfen <b>olabildiğince hızlı ve doğru</b> yanıt veriniz.</li>"
   + "<li>Her deneme, ekranın ortasında beliren bir <b>artı işaretiyle (+)</b> başlar. Artı işareti göründüğünde lütfen ona bakınız.</li></ul>"
   + "<p>Önce <b>4 alıştırma denemesi</b> yapacaksınız.</p>",
   {buttons: [{label: 'Alıştırmayı başlat', value: 'continue', primary: true}], delay: 3}],
  practice_end: ["<h1>Alıştırma bitti</h1>"
   + "<p>Şimdi asıl görev başlayacak. Görev alıştırmayla aynıdır ve <b>yaklaşık 10 dakika</b> sürer.</p>"
   + "<p>Unutmayın: Cümleyi en iyi tamamlayan resme <b>olabildiğince hızlı ve doğru</b> biçimde tıklayınız ya da dokununuz.</p>",
   {buttons: [{label: 'Başla', value: 'continue', primary: true}], delay: 2}],
  main_end: ["<h1>Bu bölümü tamamladınız</h1><p>Teşekkür ederiz! Bir sonraki bölüm birkaç saniye içinde başlayacak.</p>",
   {autoEnd: 4}],
  lex_instr: ["<h1>Bölüm 3: Kelime Testi</h1>"
   + "<p>Şimdi ekranda tek tek <b>harf dizileri</b> göreceksiniz. Her biri için bunun İngilizcede <b>var olan bir kelime</b> olup olmadığına karar veriniz.</p>"
   + "<ul><li>Var olan bir İngilizce kelime olduğunu düşünüyorsanız <b>EVET</b> düğmesini,</li><li>olmadığını düşünüyorsanız <b>HAYIR</b> düğmesini seçiniz.</li></ul>"
   + "<p>Kelimenin tam anlamını bilmeseniz bile var olduğundan eminseniz EVET düğmesini seçebilirsiniz. Gerçek bir kelime olup olmadığından <b>emin değilseniz HAYIR</b> düğmesini seçiniz.</p>"
   + "<p>Kelimeler İngiliz İngilizcesi yazımıyla verilmiştir (örneğin <i>color</i> yerine <i>colour</i>). <b>Süre sınırı yoktur.</b> Bu bölüm yaklaşık 5 dakika sürer.</p>",
   {buttons: [{label: 'Başla', value: 'continue', primary: true}], delay: 3}],
  tr_instr: ["<h1>Bölüm 4: Çeviri Görevi</h1>"
   + "<p>Şimdi ekranda tek tek <b>İngilizce kelimeler</b> göreceksiniz. Her kelimenin <b>Türkçe anlamını</b> kutuya yazıp <b>İLERİ</b> düğmesini seçiniz.</p>"
   + "<p>Kelimenin anlamını bilmiyorsanız <b>BİLMİYORUM</b> düğmesini seçiniz. Lütfen <b>tahminde bulunmayınız</b>.</p>"
   + "<p><b>Süre sınırı yoktur.</b> Bu bölüm yaklaşık 5 dakika sürer.</p>",
   {buttons: [{label: 'Başla', value: 'continue', primary: true}], delay: 3}],
  debrief: ["<h1>Katılımınız için çok teşekkür ederiz!</h1>"
   + "<p>Bu çalışmanın amacı, İngilizce cümleleri dinlerken <b>Türkçe kelimelere ses bakımından benzeyen İngilizce kelimelerin</b>, cümlenin devamını tahmin etmeyi nasıl etkilediğini incelemektir.</p>"
   + "<ul><li>Kelimelerin bir kısmı Türkçe karşılığıyla <b>hem sesçe hem anlamca</b> benzerdi (örneğin <i>taxi</i> ve <i>taksi</i>).</li>"
   + "<li>Bir kısmı ise <b>sesçe benzediği hâlde farklı bir anlama</b> geliyordu (örneğin İngilizcede <i>pasta</i> makarna anlamına gelir, Türkçede ise tatlı anlamına gelir).</li></ul>"
   + "<p>Yanıtlarınızı etkilememesi için bu amacı çalışmanın başında ayrıntılı olarak açıklamadık.</p>"
   + "<div class='box'>Katılımcı kodunuz: <b>" + '{CODE}' + "</b></div>"
   + "<p class='meta'>Sorularınız için: Mert ÇETİNOK – mertcetinokk@gmail.com</p>",
   {buttons: [{label: 'Çalışmayı bitir', value: 'continue', primary: true}], delay: 5}]
  };
  // Initialize components for Routine "consent"
  consentClock = new util.Clock();
  consent_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'consent_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.032,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "demographics"
  demographicsClock = new util.Clock();
  demo_keepalive = new visual.TextStim({
    win: psychoJS.window,
    name: 'demo_keepalive',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "audio_check"
  audio_checkClock = new util.Clock();
  check_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'check_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.12], draggable: false, height: 0.032,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  snd_check = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  snd_check.setVolume(1.0);
  snd_check.isPlaying = false;
  snd_check.isFinished = false;
  // Initialize components for Routine "instructions"
  instructionsClock = new util.Clock();
  instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'instr_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.4, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "trial"
  trialClock = new util.Clock();
  fixation = new visual.TextStim({
    win: psychoJS.window,
    name: 'fixation',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Run 'Begin Experiment' code from pos_code
  labels = [];
  for (let i = 0; i < 19; i++) { labels.push("TC"); }
  for (let i = 0; i < 19; i++) { labels.push("NC"); }
  for (let i = 0; i < 19; i++) { labels.push("FC"); }
  n_items = labels.length;
  idx = [];
  for (let i = 0; i < n_items; i++) { idx.push(i); }
  for (let attempt = 0; attempt < 1000; attempt++) {
      util.shuffle(idx);
      let ok = true;
      let streak = 1;
      for (let j = 1; j < n_items; j++) {
          if (labels[idx[j]] === labels[idx[j - 1]]) { streak = streak + 1; } else { streak = 1; }
          if (streak > 3) { ok = false; break; }
      }
      if (ok) { break; }
  }
  order = idx;    
  img_target = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_target', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  img_d1 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_d1', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  img_d2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_d2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  img_d3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'img_d3', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  snd = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  snd.setVolume(1.0);
  snd.isPlaying = false;
  snd.isFinished = false;
  mouse = new core.Mouse({
    win: psychoJS.window,
  });
  mouse.mouseClock = new util.Clock();
  // Initialize components for Routine "practice_end"
  practice_endClock = new util.Clock();
  end_prac_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'end_prac_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.4, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "main_end"
  main_endClock = new util.Clock();
  main_end_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'main_end_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.035,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "lex_instr"
  lex_instrClock = new util.Clock();
  lex_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'lex_instr_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "lex_trial"
  lex_trialClock = new util.Clock();
  lex_word = new visual.TextStim({
    win: psychoJS.window,
    name: 'lex_word',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.08,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  btn_yes = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'btn_yes',
    text: 'EVET',
    font: 'Arvo',
    pos: [(- 0.2), (- 0.2)],
    size: [0.25, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgreen',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -1,
    letterHeight: 0.035,
    bold: true,
    italic: false,
  });
  btn_yes.clock = new util.Clock();
  
  btn_no = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'btn_no',
    text: 'HAYIR',
    font: 'Arvo',
    pos: [0.2, (- 0.2)],
    size: [0.25, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkred',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.035,
    bold: true,
    italic: false,
  });
  btn_no.clock = new util.Clock();
  
  // Run 'Begin Experiment' code from lex_code
  lex_word_corr = 0;
  lex_nonword_corr = 0;
  
  // Initialize components for Routine "tr_instr"
  tr_instrClock = new util.Clock();
  tr_instr_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'tr_instr_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.032,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "tr_trial"
  tr_trialClock = new util.Clock();
  tr_word = new visual.TextStim({
    win: psychoJS.window,
    name: 'tr_word',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.07,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  tr_box = new visual.TextBox({
    win: psychoJS.window,
    name: 'tr_box',
    text: '',
    placeholder: 'Type the Turkish meaning here',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.04,
    lineSpacing: 1.0,
    size: [0.6, 0.1],  units: undefined, 
    ori: 0.0,
    color: 'black', colorSpace: 'rgb',
    fillColor: 'white', borderColor: 'black',
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: true,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  btn_next = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'btn_next',
    text: 'İLERİ',
    font: 'Noto Sans',
    pos: [0.22, (- 0.2)],
    size: [0.3, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'darkgreen',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.03,
    bold: true,
    italic: false,
  });
  btn_next.clock = new util.Clock();
  
  btn_idk = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'btn_idk',
    text: 'BİLMİYORUM',
    font: 'Noto Sans',
    pos: [(- 0.22), (- 0.2)],
    size: [0.3, 0.08],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: 'white',
    fillColor: 'grey',
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -3,
    letterHeight: 0.03,
    bold: true,
    italic: false,
  });
  btn_idk.clock = new util.Clock();
  
  // Initialize components for Routine "leapq"
  leapqClock = new util.Clock();
  leapq_keepalive = new visual.TextStim({
    win: psychoJS.window,
    name: 'leapq_keepalive',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "debrief"
  debriefClock = new util.Clock();
  debrief_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'debrief_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.028,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: undefined,
    depth: 0.0 
  });
  
  psychoJS._saveResults = 0;
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcomeMaxDurationReached;
var welcomeMaxDuration;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcomeClock.reset();
    routineTimer.reset();
    welcomeMaxDurationReached = false;
    // update component parameters for each repeat
    // ===== device_code: Begin Routine (JS) =====
    // Cihaz bilgisini otomatik kaydeder.
    var ua = navigator.userAgent;
    var isTablet = /iPad|Tablet|PlayBook|Silk|Android(?!.*Mobile)/i.test(ua)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var isPhone = !isTablet && /Mobi|iPhone|iPod|Android.*Mobile/i.test(ua);
    var deviceType = isPhone ? 'phone' : (isTablet ? 'tablet' : 'computer');
    psychoJS.experiment.addData('device_type', deviceType);
    psychoJS.experiment.addData('touch_screen', window.isTouchDevice ? 1 : 0);
    psychoJS.experiment.addData('screen_w', window.screen.width);
    psychoJS.experiment.addData('screen_h', window.screen.height);
    psychoJS.experiment.addData('window_w', window.innerWidth);
    psychoJS.experiment.addData('window_h', window.innerHeight);
    psychoJS.experiment.addData('user_agent', ua);
    // Run 'Begin Routine' code from ui_welcome
    uiShow(PAGES.welcome[0], PAGES.welcome[1]);
    psychoJS.experiment.addData('welcome.started', globalClock.getTime());
    welcomeMaxDuration = null
    // keep track of which components have finished
    welcomeComponents = [];
    welcomeComponents.push(welcome_title);
    
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome_title* updates
    if (t >= 0 && welcome_title.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_title.tStart = t;  // (not accounting for frame time here)
      welcome_title.frameNStart = frameN;  // exact frame index
      
      welcome_title.setAutoDraw(true);
    }
    
    
    // if welcome_title is active this frame...
    if (welcome_title.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    for (const thisComponent of welcomeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome.stopped', globalClock.getTime());
    uiHide();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var consentMaxDurationReached;
var consentMaxDuration;
var consentComponents;
function consentRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'consent' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    consentClock.reset();
    routineTimer.reset();
    consentMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from ui_consen
    uiShow(PAGES.consent[0], PAGES.consent[1]);
    psychoJS.experiment.addData('consent.started', globalClock.getTime());
    consentMaxDuration = null
    // keep track of which components have finished
    consentComponents = [];
    consentComponents.push(consent_text);
    
    for (const thisComponent of consentComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function consentRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'consent' ---
    // get current time
    t = consentClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *consent_text* updates
    if (t >= 0 && consent_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      consent_text.tStart = t;  // (not accounting for frame time here)
      consent_text.frameNStart = frameN;  // exact frame index
      
      consent_text.setAutoDraw(true);
    }
    
    
    // if consent_text is active this frame...
    if (consent_text.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of consentComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function consentRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'consent' ---
    for (const thisComponent of consentComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('consent.stopped', globalClock.getTime());
    uiHide();
    // the Routine "consent" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var demographicsMaxDurationReached;
var demographicsMaxDuration;
var demographicsComponents;
function demographicsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'demographics' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    demographicsClock.reset();
    routineTimer.reset();
    demographicsMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from demo_html
    // ===== demographics: Begin Routine (JS) =====
    window.demo_done = false;
    
    (function () {
      var QUESTIONS = [
        { id: 'demo_age', text: 'Yaşınız', type: 'number', min: 15, max: 90 },
        { id: 'demo_gender', text: 'Cinsiyetiniz', type: 'radio', options: ['Kadın', 'Erkek'] },
        { id: 'demo_l1_turkish', text: 'Anadiliniz Türkçe mi?', type: 'radio', options: ['Evet', 'Hayır'] },
        { id: 'demo_education', text: 'Eğitim durumunuz (şu an almakta olduğunuz eğitim)', type: 'radio', options: ['Lise', 'Önlisans', 'Lisans', 'Yüksek lisans', 'Doktora'] },
        { id: 'demo_hearing', text: 'Bilinen bir işitme sorununuz var mı?', type: 'radio', options: ['Evet', 'Hayır'] },
        { id: 'demo_vision', text: 'Gözlük ya da lensle düzeltilemeyen bir görme sorununuz var mı?', type: 'radio', options: ['Evet', 'Hayır'] },
        { id: 'demo_learning', text: 'Tanı konmuş bir okuma ya da öğrenme güçlüğünüz (örneğin disleksi) var mı?', type: 'radio', options: ['Evet', 'Hayır'] }
      ];
    
      var css = ''
        + '#demo-overlay{position:fixed;inset:0;z-index:99999;overflow-y:auto;background:#f4f5f7;cursor:auto;'
        + 'font-family:"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;color:#1f2328;-webkit-font-smoothing:antialiased}'
        + '#demo-overlay *{box-sizing:border-box}'
        + '#demo-wrap{max-width:760px;margin:0 auto;padding:40px 20px 60px}'
        + '#demo-wrap h1{font-size:26px;font-weight:600;margin:0 0 6px}'
        + '#demo-wrap .lead{font-size:16px;color:#57606a;margin:0 0 24px;line-height:1.5}'
        + '.dq{background:#fff;border:1px solid #d8dee4;border-radius:10px;padding:18px 20px;margin:0 0 14px}'
        + '.dq.err{border-color:#cf222e;box-shadow:0 0 0 2px rgba(207,34,46,.15)}'
        + '.dq .qt{font-size:17px;font-weight:600;margin:0 0 12px;line-height:1.4}'
        + '.dq .qn{color:#57606a;font-weight:500;margin-right:6px}'
        + '.dq label.opt{display:flex;align-items:center;gap:10px;padding:9px 12px;margin:0 0 6px;border:1px solid #d8dee4;border-radius:8px;cursor:pointer;font-size:16px;background:#fff}'
        + '.dq label.opt:hover{background:#f6f8fa}'
        + '.dq label.opt.sel{border-color:#0969da;background:#eef5ff}'
        + '.dq input[type=radio]{width:18px;height:18px;margin:0;accent-color:#0969da}'
        + '.dq input[type=text]{font-size:17px;padding:9px 12px;width:140px;border:1px solid #d8dee4;border-radius:8px}'
        + '.dq input[type=text]:focus{outline:2px solid #0969da;border-color:#0969da}'
        + '.dq .em{color:#cf222e;font-size:14px;margin-top:8px;display:none}'
        + '.dq.err .em{display:block}'
        + '#demo-submit{display:block;margin:24px auto 0;font-size:18px;font-weight:600;padding:12px 48px;border:0;border-radius:8px;background:#1a7f37;color:#fff;cursor:pointer}'
        + '#demo-submit:hover{background:#176b2f}'
        + '#demo-summary{text-align:center;color:#cf222e;font-size:15px;margin-top:12px;min-height:20px}';
    
      var style = document.createElement('style');
      style.id = 'demo-style';
      style.textContent = css;
      document.head.appendChild(style);
    
      var overlay = document.createElement('div');
      overlay.id = 'demo-overlay';
      var html = '<div id="demo-wrap"><h1>Bölüm 1: Kişisel Bilgiler</h1>'
        + '<p class="lead">Lütfen aşağıdaki soruların tümünü yanıtlayınız. Yanıtlarınız yalnızca bilimsel amaçlarla kullanılacaktır.</p>';
      QUESTIONS.forEach(function (q, i) {
        html += '<div class="dq" id="box_' + q.id + '"><div class="qt"><span class="qn">' + (i + 1) + '.</span>' + q.text + '</div>';
        if (q.type === 'number') {
          html += '<input type="text" inputmode="numeric" maxlength="2" id="in_' + q.id + '" autocomplete="off">';
          html += '<div class="em">Lütfen yaşınızı rakamla yazınız (' + q.min + '–' + q.max + ').</div>';
        } else {
          q.options.forEach(function (o, j) {
            html += '<label class="opt"><input type="radio" name="' + q.id + '" value="' + o + '"> <span>' + o + '</span></label>';
          });
          html += '<div class="em">Lütfen bir seçenek işaretleyiniz.</div>';
        }
        html += '</div>';
      });
      html += '<button type="button" id="demo-submit">Devam</button><div id="demo-summary"></div></div>';
      overlay.innerHTML = html;
      document.body.appendChild(overlay);
    
      // keep key presses inside the form (so they do not reach the experiment)
      overlay.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') e.preventDefault(); });
      overlay.addEventListener('keyup', function (e) { e.stopPropagation(); });
    
      // highlight the selected option and clear the error
      overlay.addEventListener('change', function (e) {
        if (e.target.type === 'radio') {
          var name = e.target.name;
          overlay.querySelectorAll('input[name="' + name + '"]').forEach(function (r) {
            r.parentNode.classList.toggle('sel', r.checked);
          });
          document.getElementById('box_' + name).classList.remove('err');
        }
      });
      overlay.addEventListener('input', function (e) {
        if (e.target.type === 'text') {
          e.target.value = e.target.value.replace(/[^0-9]/g, '');
          e.target.parentNode.classList.remove('err');
        }
      });
    
      document.getElementById('demo-submit').addEventListener('click', function () {
        var answers = {};
        var firstErr = null;
        QUESTIONS.forEach(function (q) {
          var box = document.getElementById('box_' + q.id);
          var val = null;
          if (q.type === 'number') {
            var v = document.getElementById('in_' + q.id).value.trim();
            var n = parseInt(v, 10);
            if (v !== '' && !isNaN(n) && n >= q.min && n <= q.max) val = n;
          } else {
            var c = overlay.querySelector('input[name="' + q.id + '"]:checked');
            if (c) val = c.value;
          }
          if (val === null) {
            box.classList.add('err');
            if (!firstErr) firstErr = box;
          } else {
            box.classList.remove('err');
            answers[q.id] = val;
          }
        });
        if (firstErr) {
          document.getElementById('demo-summary').textContent = 'Lütfen işaretli soruları yanıtlayınız.';
          firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        Object.keys(answers).forEach(function (k) { psychoJS.experiment.addData(k, answers[k]); });
        window.demo_done = true;
      });
    
      overlay.scrollTop = 0;
    })();
    psychoJS.experiment.addData('demographics.started', globalClock.getTime());
    demographicsMaxDuration = null
    // keep track of which components have finished
    demographicsComponents = [];
    demographicsComponents.push(demo_keepalive);
    
    for (const thisComponent of demographicsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function demographicsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'demographics' ---
    // get current time
    t = demographicsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (window.demo_done) {
        continueRoutine = false;
    }
    
    // *demo_keepalive* updates
    if (t >= 0 && demo_keepalive.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      demo_keepalive.tStart = t;  // (not accounting for frame time here)
      demo_keepalive.frameNStart = frameN;  // exact frame index
      
      demo_keepalive.setAutoDraw(true);
    }
    
    
    // if demo_keepalive is active this frame...
    if (demo_keepalive.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of demographicsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function demographicsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'demographics' ---
    for (const thisComponent of demographicsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('demographics.stopped', globalClock.getTime());
    var demoOverlay = document.getElementById('demo-overlay');
    if (demoOverlay) { demoOverlay.remove(); }
    var demoStyle = document.getElementById('demo-style');
    if (demoStyle) { demoStyle.remove(); }
    // the Routine "demographics" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var audio_loop;
function audio_loopLoopBegin(audio_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    audio_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 50, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'audio_loop'
    });
    psychoJS.experiment.addLoop(audio_loop); // add the loop to the experiment
    currentLoop = audio_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisAudio_loop of audio_loop) {
      snapshot = audio_loop.getSnapshot();
      audio_loopLoopScheduler.add(importConditions(snapshot));
      audio_loopLoopScheduler.add(audio_checkRoutineBegin(snapshot));
      audio_loopLoopScheduler.add(audio_checkRoutineEachFrame());
      audio_loopLoopScheduler.add(audio_checkRoutineEnd(snapshot));
      audio_loopLoopScheduler.add(audio_loopLoopEndIteration(audio_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function audio_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(audio_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function audio_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var practice_loop;
function practice_loopLoopBegin(practice_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    practice_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'practice.csv',
      seed: undefined, name: 'practice_loop'
    });
    psychoJS.experiment.addLoop(practice_loop); // add the loop to the experiment
    currentLoop = practice_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisPractice_loop of practice_loop) {
      snapshot = practice_loop.getSnapshot();
      practice_loopLoopScheduler.add(importConditions(snapshot));
      practice_loopLoopScheduler.add(trialRoutineBegin(snapshot));
      practice_loopLoopScheduler.add(trialRoutineEachFrame());
      practice_loopLoopScheduler.add(trialRoutineEnd(snapshot));
      practice_loopLoopScheduler.add(practice_loopLoopEndIteration(practice_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function practice_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(practice_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function practice_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var main_loop;
function main_loopLoopBegin(main_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    main_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'main.csv', order),
      seed: undefined, name: 'main_loop'
    });
    psychoJS.experiment.addLoop(main_loop); // add the loop to the experiment
    currentLoop = main_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisMain_loop of main_loop) {
      snapshot = main_loop.getSnapshot();
      main_loopLoopScheduler.add(importConditions(snapshot));
      main_loopLoopScheduler.add(trialRoutineBegin(snapshot));
      main_loopLoopScheduler.add(trialRoutineEachFrame());
      main_loopLoopScheduler.add(trialRoutineEnd(snapshot));
      main_loopLoopScheduler.add(main_loopLoopEndIteration(main_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function main_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(main_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function main_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var lex_loop;
function lex_loopLoopBegin(lex_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    lex_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'lextale.csv',
      seed: undefined, name: 'lex_loop'
    });
    psychoJS.experiment.addLoop(lex_loop); // add the loop to the experiment
    currentLoop = lex_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisLex_loop of lex_loop) {
      snapshot = lex_loop.getSnapshot();
      lex_loopLoopScheduler.add(importConditions(snapshot));
      lex_loopLoopScheduler.add(lex_trialRoutineBegin(snapshot));
      lex_loopLoopScheduler.add(lex_trialRoutineEachFrame());
      lex_loopLoopScheduler.add(lex_trialRoutineEnd(snapshot));
      lex_loopLoopScheduler.add(lex_loopLoopEndIteration(lex_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function lex_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(lex_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function lex_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var tr_loop;
function tr_loopLoopBegin(tr_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    tr_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'translation.csv',
      seed: undefined, name: 'tr_loop'
    });
    psychoJS.experiment.addLoop(tr_loop); // add the loop to the experiment
    currentLoop = tr_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTr_loop of tr_loop) {
      snapshot = tr_loop.getSnapshot();
      tr_loopLoopScheduler.add(importConditions(snapshot));
      tr_loopLoopScheduler.add(tr_trialRoutineBegin(snapshot));
      tr_loopLoopScheduler.add(tr_trialRoutineEachFrame());
      tr_loopLoopScheduler.add(tr_trialRoutineEnd(snapshot));
      tr_loopLoopScheduler.add(tr_loopLoopEndIteration(tr_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function tr_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(tr_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function tr_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var audio_checkMaxDurationReached;
var audio_checkMaxDuration;
var audio_checkComponents;
function audio_checkRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'audio_check' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    audio_checkClock.reset();
    routineTimer.reset();
    audio_checkMaxDurationReached = false;
    // update component parameters for each repeat
    snd_check.isFinished = false;
    snd_check.setValue('audio/sound_check.wav');
    snd_check.setVolume(1.0);
    // Run 'Begin Routine' code from ui_audio
    uiShow(PAGES.audio[0], PAGES.audio[1]);
    psychoJS.experiment.addData('audio_check.started', globalClock.getTime());
    audio_checkMaxDuration = null
    // keep track of which components have finished
    audio_checkComponents = [];
    audio_checkComponents.push(check_text);
    audio_checkComponents.push(snd_check);
    
    for (const thisComponent of audio_checkComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function audio_checkRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'audio_check' ---
    // get current time
    t = audio_checkClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *check_text* updates
    if (t >= 0 && check_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      check_text.tStart = t;  // (not accounting for frame time here)
      check_text.frameNStart = frameN;  // exact frame index
      
      check_text.setAutoDraw(true);
    }
    
    
    // if check_text is active this frame...
    if (check_text.status === PsychoJS.Status.STARTED) {
    }
    
    if (snd_check.status === STARTED) {
        snd_check.isPlaying = true;
        if (t >= (snd_check.getDuration() + snd_check.tStart)) {
            snd_check.isFinished = true;
        }
    }
    // start/stop snd_check
    if (t >= 0.5 && snd_check.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      snd_check.tStart = t;  // (not accounting for frame time here)
      snd_check.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ snd_check.play(); });  // screen flip
      snd_check.status = PsychoJS.Status.STARTED;
    }
    if (snd_check.status === PsychoJS.Status.STARTED && Boolean(false) || snd_check.isFinished) {
      // keep track of stop time/frame for later
      snd_check.tStop = t;  // not accounting for scr refresh
      snd_check.frameNStop = frameN;  // exact frame index
      // update status
      snd_check.status = PsychoJS.Status.FINISHED;
      // stop playback
      snd_check.stop();
    }
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of audio_checkComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function audio_checkRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'audio_check' ---
    for (const thisComponent of audio_checkComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('audio_check.stopped', globalClock.getTime());
    snd_check.stop();  // ensure sound has stopped at end of Routine
    if (window.ui_choice === 'continue') { audio_loop.finished = true; }
    uiHide();
    // the Routine "audio_check" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instructionsMaxDurationReached;
var instructionsMaxDuration;
var instructionsComponents;
function instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructionsClock.reset();
    routineTimer.reset();
    instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from ui_instr
    uiShow(PAGES.instructions[0], PAGES.instructions[1]);
    psychoJS.experiment.addData('instructions.started', globalClock.getTime());
    instructionsMaxDuration = null
    // keep track of which components have finished
    instructionsComponents = [];
    instructionsComponents.push(instr_text);
    
    for (const thisComponent of instructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instructions' ---
    // get current time
    t = instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instr_text* updates
    if (t >= 0 && instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instr_text.tStart = t;  // (not accounting for frame time here)
      instr_text.frameNStart = frameN;  // exact frame index
      
      instr_text.setAutoDraw(true);
    }
    
    
    // if instr_text is active this frame...
    if (instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instructions' ---
    for (const thisComponent of instructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instructions.stopped', globalClock.getTime());
    uiHide();
    // the Routine "instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialMaxDurationReached;
var positions;
var pos_target;
var pos_d1;
var pos_d2;
var pos_d3;
var gotValidClick;
var trialMaxDuration;
var trialComponents;
function trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialClock.reset();
    routineTimer.reset();
    trialMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from pos_code
    positions = [[(- 0.35), 0.22], [0.35, 0.22], [(- 0.35), (- 0.25)], [0.35, (- 0.25)]];
    util.shuffle(positions);
    pos_target = positions[0];
    pos_d1 = positions[1];
    pos_d2 = positions[2];
    pos_d3 = positions[3];
    psychoJS.experiment.addData("target_pos", pos_target);
    
    img_target.setPos(pos_target);
    img_target.setImage(target);
    img_d1.setPos(pos_d1);
    img_d1.setImage(d1);
    img_d2.setPos(pos_d2);
    img_d2.setImage(d2);
    img_d3.setPos(pos_d3);
    img_d3.setImage(d3);
    snd.isFinished = false;
    snd.setValue(audio);
    snd.setVolume(1.0);
    // setup some python lists for storing info about the mouse
    // current position of the mouse:
    mouse.x = [];
    mouse.y = [];
    mouse.leftButton = [];
    mouse.midButton = [];
    mouse.rightButton = [];
    mouse.time = [];
    mouse.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('trial.started', globalClock.getTime());
    trialMaxDuration = null
    // keep track of which components have finished
    trialComponents = [];
    trialComponents.push(fixation);
    trialComponents.push(img_target);
    trialComponents.push(img_d1);
    trialComponents.push(img_d2);
    trialComponents.push(img_d3);
    trialComponents.push(snd);
    trialComponents.push(mouse);
    
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
var prevButtonState;
var _mouseButtons;
var _mouseXYs;
function trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trial' ---
    // get current time
    t = trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fixation* updates
    if (t >= 0 && fixation.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fixation.tStart = t;  // (not accounting for frame time here)
      fixation.frameNStart = frameN;  // exact frame index
      
      fixation.setAutoDraw(true);
    }
    
    
    // if fixation is active this frame...
    if (fixation.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fixation.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fixation.tStop = t;  // not accounting for scr refresh
      fixation.frameNStop = frameN;  // exact frame index
      // update status
      fixation.status = PsychoJS.Status.FINISHED;
      fixation.setAutoDraw(false);
    }
    
    // Run 'Each Frame' code from pos_code
    if ((t > ((4.5 + audio_dur) + 5))) {
        continueRoutine = false;
    }
    
    
    // *img_target* updates
    if (t >= 1.5 && img_target.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      img_target.tStart = t;  // (not accounting for frame time here)
      img_target.frameNStart = frameN;  // exact frame index
      
      img_target.setAutoDraw(true);
    }
    
    
    // if img_target is active this frame...
    if (img_target.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *img_d1* updates
    if (t >= 1.5 && img_d1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      img_d1.tStart = t;  // (not accounting for frame time here)
      img_d1.frameNStart = frameN;  // exact frame index
      
      img_d1.setAutoDraw(true);
    }
    
    
    // if img_d1 is active this frame...
    if (img_d1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *img_d2* updates
    if (t >= 1.5 && img_d2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      img_d2.tStart = t;  // (not accounting for frame time here)
      img_d2.frameNStart = frameN;  // exact frame index
      
      img_d2.setAutoDraw(true);
    }
    
    
    // if img_d2 is active this frame...
    if (img_d2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *img_d3* updates
    if (t >= 1.5 && img_d3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      img_d3.tStart = t;  // (not accounting for frame time here)
      img_d3.frameNStart = frameN;  // exact frame index
      
      img_d3.setAutoDraw(true);
    }
    
    
    // if img_d3 is active this frame...
    if (img_d3.status === PsychoJS.Status.STARTED) {
    }
    
    if (snd.status === STARTED) {
        snd.isPlaying = true;
        if (t >= (snd.getDuration() + snd.tStart)) {
            snd.isFinished = true;
        }
    }
    // start/stop snd
    if (t >= 4.5 && snd.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      snd.tStart = t;  // (not accounting for frame time here)
      snd.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ snd.play(); });  // screen flip
      snd.status = PsychoJS.Status.STARTED;
    }
    if (snd.status === PsychoJS.Status.STARTED && Boolean(false) || snd.isFinished) {
      // keep track of stop time/frame for later
      snd.tStop = t;  // not accounting for scr refresh
      snd.frameNStop = frameN;  // exact frame index
      // update status
      snd.status = PsychoJS.Status.FINISHED;
      // stop playback
      snd.stop();
    }
    // *mouse* updates
    if (t >= (4.5 + audio_dur) && mouse.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse.tStart = t;  // (not accounting for frame time here)
      mouse.frameNStart = frameN;  // exact frame index
      
      mouse.status = PsychoJS.Status.STARTED;
      mouse.mouseClock.reset();
      prevButtonState = mouse.getPressed();  // if button is down already this ISN'T a new click
    }
    frameRemains = (4.5 + audio_dur) + 5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (mouse.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      mouse.tStop = t;  // not accounting for scr refresh
      mouse.frameNStop = frameN;  // exact frame index
      // update status
      mouse.status = PsychoJS.Status.FINISHED;
      mouse.status = PsychoJS.Status.FINISHED;
    }
    
    // if mouse is active this frame...
    if (mouse.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          mouse.clickableObjects = eval([img_target, img_d1, img_d2, img_d3])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(mouse.clickableObjects)) {
              mouse.clickableObjects = [mouse.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of mouse.clickableObjects) {
              if (obj.contains(mouse)) {
                  gotValidClick = true;
                  mouse.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              mouse.clicked_name.push(null);
          }
          _mouseXYs = mouse.getPos();
          mouse.x.push(_mouseXYs[0]);
          mouse.y.push(_mouseXYs[1]);
          mouse.leftButton.push(_mouseButtons[0]);
          mouse.midButton.push(_mouseButtons[1]);
          mouse.rightButton.push(_mouseButtons[2]);
          mouse.time.push(mouse.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var resp;
var corr;
function trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trial' ---
    for (const thisComponent of trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('trial.stopped', globalClock.getTime());
    // Run 'End Routine' code from pos_code
    if (mouse.clicked_name.length > 0) {
        resp = mouse.clicked_name.slice(-1)[0];
    } else {
        resp = "timeout";
    }
    if (resp === "img_target") {
        corr = 1;
    } else {
        corr = 0;
    }
    psychoJS.experiment.addData("response", resp);
    psychoJS.experiment.addData("correct", corr);
    snd.stop();  // ensure sound has stopped at end of Routine
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse.x', mouse.x);
    psychoJS.experiment.addData('mouse.y', mouse.y);
    psychoJS.experiment.addData('mouse.leftButton', mouse.leftButton);
    psychoJS.experiment.addData('mouse.midButton', mouse.midButton);
    psychoJS.experiment.addData('mouse.rightButton', mouse.rightButton);
    psychoJS.experiment.addData('mouse.time', mouse.time);
    psychoJS.experiment.addData('mouse.clicked_name', mouse.clicked_name);
    
    // the Routine "trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var practice_endMaxDurationReached;
var practice_endMaxDuration;
var practice_endComponents;
function practice_endRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'practice_end' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    practice_endClock.reset();
    routineTimer.reset();
    practice_endMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from ui_prac_end
    uiShow(PAGES.practice_end[0], PAGES.practice_end[1]);
    psychoJS.experiment.addData('practice_end.started', globalClock.getTime());
    practice_endMaxDuration = null
    // keep track of which components have finished
    practice_endComponents = [];
    practice_endComponents.push(end_prac_text);
    
    for (const thisComponent of practice_endComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function practice_endRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'practice_end' ---
    // get current time
    t = practice_endClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *end_prac_text* updates
    if (t >= 0 && end_prac_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      end_prac_text.tStart = t;  // (not accounting for frame time here)
      end_prac_text.frameNStart = frameN;  // exact frame index
      
      end_prac_text.setAutoDraw(true);
    }
    
    
    // if end_prac_text is active this frame...
    if (end_prac_text.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of practice_endComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function practice_endRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'practice_end' ---
    for (const thisComponent of practice_endComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('practice_end.stopped', globalClock.getTime());
    uiHide();
    // the Routine "practice_end" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var main_endMaxDurationReached;
var main_endMaxDuration;
var main_endComponents;
function main_endRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'main_end' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    main_endClock.reset(routineTimer.getTime());
    routineTimer.add(4.000000);
    main_endMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from ui_main_end
    uiShow(PAGES.main_end[0], PAGES.main_end[1]);
    psychoJS.experiment.addData('main_end.started', globalClock.getTime());
    main_endMaxDuration = null
    // keep track of which components have finished
    main_endComponents = [];
    main_endComponents.push(main_end_text);
    
    for (const thisComponent of main_endComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function main_endRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'main_end' ---
    // get current time
    t = main_endClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *main_end_text* updates
    if (t >= 0 && main_end_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      main_end_text.tStart = t;  // (not accounting for frame time here)
      main_end_text.frameNStart = frameN;  // exact frame index
      
      main_end_text.setAutoDraw(true);
    }
    
    
    // if main_end_text is active this frame...
    if (main_end_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0 + 4 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (main_end_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      main_end_text.tStop = t;  // not accounting for scr refresh
      main_end_text.frameNStop = frameN;  // exact frame index
      // update status
      main_end_text.status = PsychoJS.Status.FINISHED;
      main_end_text.setAutoDraw(false);
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of main_endComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function main_endRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'main_end' ---
    for (const thisComponent of main_endComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('main_end.stopped', globalClock.getTime());
    uiHide();
    if (routineForceEnded) {
        routineTimer.reset();} else if (main_endMaxDurationReached) {
        main_endClock.add(main_endMaxDuration);
    } else {
        main_endClock.add(4.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var lex_instrMaxDurationReached;
var lex_instrMaxDuration;
var lex_instrComponents;
function lex_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'lex_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    lex_instrClock.reset();
    routineTimer.reset();
    lex_instrMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from ui_lex_instr
    uiShow(PAGES.lex_instr[0], PAGES.lex_instr[1]);
    psychoJS.experiment.addData('lex_instr.started', globalClock.getTime());
    lex_instrMaxDuration = null
    // keep track of which components have finished
    lex_instrComponents = [];
    lex_instrComponents.push(lex_instr_text);
    
    for (const thisComponent of lex_instrComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function lex_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'lex_instr' ---
    // get current time
    t = lex_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *lex_instr_text* updates
    if (t >= 0 && lex_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      lex_instr_text.tStart = t;  // (not accounting for frame time here)
      lex_instr_text.frameNStart = frameN;  // exact frame index
      
      lex_instr_text.setAutoDraw(true);
    }
    
    
    // if lex_instr_text is active this frame...
    if (lex_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of lex_instrComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function lex_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'lex_instr' ---
    for (const thisComponent of lex_instrComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('lex_instr.stopped', globalClock.getTime());
    uiHide();
    // the Routine "lex_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var lex_trialMaxDurationReached;
var lex_trialMaxDuration;
var lex_trialComponents;
function lex_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'lex_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    lex_trialClock.reset();
    routineTimer.reset();
    lex_trialMaxDurationReached = false;
    // update component parameters for each repeat
    lex_word.setText(item);
    // reset btn_yes to account for continued clicks & clear times on/off
    btn_yes.reset()
    // reset btn_no to account for continued clicks & clear times on/off
    btn_no.reset()
    psychoJS.experiment.addData('lex_trial.started', globalClock.getTime());
    lex_trialMaxDuration = null
    // keep track of which components have finished
    lex_trialComponents = [];
    lex_trialComponents.push(lex_word);
    lex_trialComponents.push(btn_yes);
    lex_trialComponents.push(btn_no);
    
    for (const thisComponent of lex_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function lex_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'lex_trial' ---
    // get current time
    t = lex_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *lex_word* updates
    if (t >= 0 && lex_word.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      lex_word.tStart = t;  // (not accounting for frame time here)
      lex_word.frameNStart = frameN;  // exact frame index
      
      lex_word.setAutoDraw(true);
    }
    
    
    // if lex_word is active this frame...
    if (lex_word.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *btn_yes* updates
    if (t >= 0.3 && btn_yes.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      btn_yes.tStart = t;  // (not accounting for frame time here)
      btn_yes.frameNStart = frameN;  // exact frame index
      
      btn_yes.setAutoDraw(true);
    }
    
    
    // if btn_yes is active this frame...
    if (btn_yes.status === PsychoJS.Status.STARTED) {
    }
    
    if (btn_yes.status === PsychoJS.Status.STARTED) {
      // check whether btn_yes has been pressed
      if (btn_yes.isClicked) {
        if (!btn_yes.wasClicked) {
          // store time of first click
          btn_yes.timesOn.push(btn_yes.clock.getTime());
          // store time clicked until
          btn_yes.timesOff.push(btn_yes.clock.getTime());
        } else {
          // update time clicked until;
          btn_yes.timesOff[btn_yes.timesOff.length - 1] = btn_yes.clock.getTime();
        }
        if (!btn_yes.wasClicked) {
          // end routine when btn_yes is clicked
          continueRoutine = false;
          
        }
        // if btn_yes is still clicked next frame, it is not a new click
        btn_yes.wasClicked = true;
      } else {
        // if btn_yes is clicked next frame, it is a new click
        btn_yes.wasClicked = false;
      }
    } else {
      // keep clock at 0 if btn_yes hasn't started / has finished
      btn_yes.clock.reset();
      // if btn_yes is clicked next frame, it is a new click
      btn_yes.wasClicked = false;
    }
    
    // *btn_no* updates
    if (t >= 0.3 && btn_no.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      btn_no.tStart = t;  // (not accounting for frame time here)
      btn_no.frameNStart = frameN;  // exact frame index
      
      btn_no.setAutoDraw(true);
    }
    
    
    // if btn_no is active this frame...
    if (btn_no.status === PsychoJS.Status.STARTED) {
    }
    
    if (btn_no.status === PsychoJS.Status.STARTED) {
      // check whether btn_no has been pressed
      if (btn_no.isClicked) {
        if (!btn_no.wasClicked) {
          // store time of first click
          btn_no.timesOn.push(btn_no.clock.getTime());
          // store time clicked until
          btn_no.timesOff.push(btn_no.clock.getTime());
        } else {
          // update time clicked until;
          btn_no.timesOff[btn_no.timesOff.length - 1] = btn_no.clock.getTime();
        }
        if (!btn_no.wasClicked) {
          // end routine when btn_no is clicked
          continueRoutine = false;
          
        }
        // if btn_no is still clicked next frame, it is not a new click
        btn_no.wasClicked = true;
      } else {
        // if btn_no is clicked next frame, it is a new click
        btn_no.wasClicked = false;
      }
    } else {
      // keep clock at 0 if btn_no hasn't started / has finished
      btn_no.clock.reset();
      // if btn_no is clicked next frame, it is a new click
      btn_no.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of lex_trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var lex_resp;
var lex_corr;
var lextale_score;
function lex_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'lex_trial' ---
    for (const thisComponent of lex_trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('lex_trial.stopped', globalClock.getTime());
    psychoJS.experiment.addData('btn_yes.numClicks', btn_yes.numClicks);
    psychoJS.experiment.addData('btn_yes.timesOn', btn_yes.timesOn);
    psychoJS.experiment.addData('btn_yes.timesOff', btn_yes.timesOff);
    psychoJS.experiment.addData('btn_no.numClicks', btn_no.numClicks);
    psychoJS.experiment.addData('btn_no.timesOn', btn_no.timesOn);
    psychoJS.experiment.addData('btn_no.timesOff', btn_no.timesOff);
    // Run 'End Routine' code from lex_code
    if ((btn_yes.numClicks > 0)) {
        lex_resp = 1;
    } else {
        lex_resp = 0;
    }
    if ((lex_resp === Number.parseInt(is_word))) {
        lex_corr = 1;
    } else {
        lex_corr = 0;
    }
    if (((Number.parseInt(dummy) === 0) && (lex_corr === 1))) {
        if ((Number.parseInt(is_word) === 1)) {
            lex_word_corr = (lex_word_corr + 1);
        } else {
            lex_nonword_corr = (lex_nonword_corr + 1);
        }
    }
    lextale_score = ((((lex_word_corr / 40) * 100) + ((lex_nonword_corr / 20) * 100)) / 2);
    psychoJS.experiment.addData("lex_resp", lex_resp);
    psychoJS.experiment.addData("lex_corr", lex_corr);
    psychoJS.experiment.addData("lextale_score", lextale_score);
    
    // the Routine "lex_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var tr_instrMaxDurationReached;
var tr_instrMaxDuration;
var tr_instrComponents;
function tr_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'tr_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    tr_instrClock.reset();
    routineTimer.reset();
    tr_instrMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from ui_tr_instr
    uiShow(PAGES.tr_instr[0], PAGES.tr_instr[1]);
    psychoJS.experiment.addData('tr_instr.started', globalClock.getTime());
    tr_instrMaxDuration = null
    // keep track of which components have finished
    tr_instrComponents = [];
    tr_instrComponents.push(tr_instr_text);
    
    for (const thisComponent of tr_instrComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function tr_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'tr_instr' ---
    // get current time
    t = tr_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *tr_instr_text* updates
    if (t >= 0 && tr_instr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      tr_instr_text.tStart = t;  // (not accounting for frame time here)
      tr_instr_text.frameNStart = frameN;  // exact frame index
      
      tr_instr_text.setAutoDraw(true);
    }
    
    
    // if tr_instr_text is active this frame...
    if (tr_instr_text.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of tr_instrComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function tr_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'tr_instr' ---
    for (const thisComponent of tr_instrComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('tr_instr.stopped', globalClock.getTime());
    uiHide();
    // the Routine "tr_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var tr_trialMaxDurationReached;
var tr_trialMaxDuration;
var tr_trialComponents;
function tr_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'tr_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    tr_trialClock.reset();
    routineTimer.reset();
    tr_trialMaxDurationReached = false;
    // update component parameters for each repeat
    tr_word.setText(word);
    tr_box.setText('');
    tr_box.refresh();
    // reset btn_next to account for continued clicks & clear times on/off
    btn_next.reset()
    // reset btn_idk to account for continued clicks & clear times on/off
    btn_idk.reset()
    psychoJS.experiment.addData('tr_trial.started', globalClock.getTime());
    tr_trialMaxDuration = null
    // keep track of which components have finished
    tr_trialComponents = [];
    tr_trialComponents.push(tr_word);
    tr_trialComponents.push(tr_box);
    tr_trialComponents.push(btn_next);
    tr_trialComponents.push(btn_idk);
    
    for (const thisComponent of tr_trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function tr_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'tr_trial' ---
    // get current time
    t = tr_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *tr_word* updates
    if (t >= 0 && tr_word.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      tr_word.tStart = t;  // (not accounting for frame time here)
      tr_word.frameNStart = frameN;  // exact frame index
      
      tr_word.setAutoDraw(true);
    }
    
    
    // if tr_word is active this frame...
    if (tr_word.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *tr_box* updates
    if (t >= 0 && tr_box.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      tr_box.tStart = t;  // (not accounting for frame time here)
      tr_box.frameNStart = frameN;  // exact frame index
      
      tr_box.setAutoDraw(true);
    }
    
    
    // if tr_box is active this frame...
    if (tr_box.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *btn_next* updates
    if (((tr_box.text != '')) && btn_next.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      btn_next.tStart = t;  // (not accounting for frame time here)
      btn_next.frameNStart = frameN;  // exact frame index
      
      btn_next.setAutoDraw(true);
    }
    
    
    // if btn_next is active this frame...
    if (btn_next.status === PsychoJS.Status.STARTED) {
    }
    
    if (btn_next.status === PsychoJS.Status.STARTED) {
      // check whether btn_next has been pressed
      if (btn_next.isClicked) {
        if (!btn_next.wasClicked) {
          // store time of first click
          btn_next.timesOn.push(btn_next.clock.getTime());
          // store time clicked until
          btn_next.timesOff.push(btn_next.clock.getTime());
        } else {
          // update time clicked until;
          btn_next.timesOff[btn_next.timesOff.length - 1] = btn_next.clock.getTime();
        }
        if (!btn_next.wasClicked) {
          // end routine when btn_next is clicked
          continueRoutine = false;
          
        }
        // if btn_next is still clicked next frame, it is not a new click
        btn_next.wasClicked = true;
      } else {
        // if btn_next is clicked next frame, it is a new click
        btn_next.wasClicked = false;
      }
    } else {
      // keep clock at 0 if btn_next hasn't started / has finished
      btn_next.clock.reset();
      // if btn_next is clicked next frame, it is a new click
      btn_next.wasClicked = false;
    }
    
    // *btn_idk* updates
    if (t >= 0.5 && btn_idk.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      btn_idk.tStart = t;  // (not accounting for frame time here)
      btn_idk.frameNStart = frameN;  // exact frame index
      
      btn_idk.setAutoDraw(true);
    }
    
    
    // if btn_idk is active this frame...
    if (btn_idk.status === PsychoJS.Status.STARTED) {
    }
    
    if (btn_idk.status === PsychoJS.Status.STARTED) {
      // check whether btn_idk has been pressed
      if (btn_idk.isClicked) {
        if (!btn_idk.wasClicked) {
          // store time of first click
          btn_idk.timesOn.push(btn_idk.clock.getTime());
          // store time clicked until
          btn_idk.timesOff.push(btn_idk.clock.getTime());
        } else {
          // update time clicked until;
          btn_idk.timesOff[btn_idk.timesOff.length - 1] = btn_idk.clock.getTime();
        }
        if (!btn_idk.wasClicked) {
          // end routine when btn_idk is clicked
          continueRoutine = false;
          
        }
        // if btn_idk is still clicked next frame, it is not a new click
        btn_idk.wasClicked = true;
      } else {
        // if btn_idk is clicked next frame, it is a new click
        btn_idk.wasClicked = false;
      }
    } else {
      // keep clock at 0 if btn_idk hasn't started / has finished
      btn_idk.clock.reset();
      // if btn_idk is clicked next frame, it is a new click
      btn_idk.wasClicked = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of tr_trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var tr_answer;
function tr_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'tr_trial' ---
    for (const thisComponent of tr_trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('tr_trial.stopped', globalClock.getTime());
    psychoJS.experiment.addData('tr_box.text',tr_box.text)
    psychoJS.experiment.addData('btn_next.numClicks', btn_next.numClicks);
    psychoJS.experiment.addData('btn_next.timesOn', btn_next.timesOn);
    psychoJS.experiment.addData('btn_next.timesOff', btn_next.timesOff);
    psychoJS.experiment.addData('btn_idk.numClicks', btn_idk.numClicks);
    psychoJS.experiment.addData('btn_idk.timesOn', btn_idk.timesOn);
    psychoJS.experiment.addData('btn_idk.timesOff', btn_idk.timesOff);
    // Run 'End Routine' code from tr_code
    if ((btn_idk.numClicks > 0)) {
        tr_answer = "IDK";
    } else {
        tr_answer = tr_box.text;
    }
    psychoJS.experiment.addData("tr_answer", tr_answer);
    
    // the Routine "tr_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var leapqMaxDurationReached;
var leapqMaxDuration;
var leapqComponents;
function leapqRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'leapq' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    leapqClock.reset();
    routineTimer.reset();
    leapqMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from leapq_code
    // ===== leapq: Begin Routine (JS) =====
    // Türkçe LEAP-Q (DBVY-A, 2023 kağıt-kalem uyarlaması): genel bölüm + İngilizce dil bölümü
    window.leapq_done = false;
    
    (function () {
      var LAB_CULT = { 0: 'Hiç', 1: 'Çok az', 5: 'orta derece', 10: 'tamamen' };
      var LAB_PROF = { 0: 'hiç', 1: 'çok az', 2: 'az', 3: 'idare eder', 4: 'biraz', 5: 'yeterli', 6: 'yeterliden iyi', 7: 'iyi', 8: 'çok iyi', 9: 'fevkalade', 10: 'kusursuz' };
      var LAB_FACT = { 0: 'Etken değil', 1: 'Düşük etken', 5: 'Orta seviye etken', 10: 'En önemli etken' };
      var LAB_FREQ = { 0: 'hiç', 1: 'neredeyse hiç', 5: 'arada sırada', 10: 'her zaman' };
      var LAB_ACC = { 0: 'hiç', 1: 'neredeyse hiç', 2: 'çok hafif', 3: 'hafif', 4: 'biraz', 5: 'orta', 6: 'anlaşılır', 7: 'ağır', 8: 'çok ağır', 9: 'fazlasıyla ağır', 10: 'yaygın' };
    
      var css = ''
        + '#lq-overlay{position:fixed;inset:0;z-index:99999;overflow-y:auto;background:#f4f5f7;cursor:auto;'
        + 'font-family:"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;color:#1f2328;-webkit-font-smoothing:antialiased}'
        + '#lq-overlay *{box-sizing:border-box}'
        + '#lq-wrap{max-width:820px;margin:0 auto;padding:36px 16px 60px}'
        + '#lq-wrap h1{font-size:25px;font-weight:700;margin:0 0 4px}'
        + '#lq-wrap .lead{font-size:15px;color:#57606a;margin:0 0 22px;line-height:1.5}'
        + '.lq{background:#fff;border:1px solid #d8dee4;border-radius:10px;padding:18px 20px;margin:0 0 14px}'
        + '.lq.err{border-color:#cf222e;box-shadow:0 0 0 2px rgba(207,34,46,.15)}'
        + '.lq .qt{font-size:16.5px;font-weight:600;margin:0 0 12px;line-height:1.45}'
        + '.lq .qn{color:#57606a;font-weight:600;margin-right:6px}'
        + '.lq .note{color:#bc4c00;font-weight:500}'
        + '.lq .sub{font-size:15px;font-weight:600;margin:14px 0 6px}'
        + '.lq .em{color:#cf222e;font-size:14px;margin-top:8px;display:none}'
        + '.lq.err .em{display:block}'
        + '.lq input[type=text]{font:inherit;font-size:16px;padding:8px 10px;border:1px solid #d8dee4;border-radius:8px;width:100%}'
        + '.lq input[type=text]:focus{outline:2px solid #0969da;border-color:#0969da}'
        + '.row5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}'
        + '.row5 label,.grid4 label{font-size:13px;color:#57606a;display:block;margin-bottom:3px}'
        + '.grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}'
        + '.pct{width:100%;border-collapse:collapse}'
        + '.pct td{padding:5px 6px;border-bottom:1px solid #eef1f4;font-size:16px}'
        + '.pct td.n{width:110px}'
        + '.pct input{text-align:right}'
        + '.sum{font-size:14px;margin-top:6px;color:#57606a}.sum b.ok{color:#1a7f37}.sum b.bad{color:#cf222e}'
        + '.ym{width:100%;border-collapse:collapse}.ym td,.ym th{padding:5px 6px;border-bottom:1px solid #eef1f4;font-size:15px;text-align:left}.ym th{font-weight:600;color:#57606a;font-size:13px}.ym td.n{width:90px}'
        + '.scale{margin:6px 0 4px}'
        + '.scale .sl{font-size:15px;font-weight:600;margin:12px 0 6px}'
        + '.scale .btns{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:4px}'
        + '.scale button{font:inherit;font-size:15px;font-weight:600;padding:8px 0;border:1px solid #d0d7de;border-radius:7px;background:#fff;color:#1f2328;cursor:pointer;min-height:38px}'
        + '.scale button:hover{background:#f6f8fa}'
        + '.scale button.sel{background:#0969da;border-color:#0969da;color:#fff}'
        + '.scale .labs{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:4px;margin-top:3px}'
        + '.scale .labs span{font-size:11px;line-height:1.2;color:#57606a;text-align:center;word-break:break-word}'
        + '.scale.err .btns button{border-color:#cf222e}'
        + '.scale .cur{font-weight:500;color:#0969da;margin-left:6px}'
        + '.leg{display:none;font-size:13.5px;color:#57606a;background:#f6f8fa;border-radius:7px;padding:7px 10px;margin:0 0 4px;line-height:1.5}'
        + '@media (max-width:640px){.scale .labs{display:none}.leg{display:block}.scale button{font-size:14px;padding:7px 0}}'
        + '.opts label{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;margin:0 8px 8px 0;border:1px solid #d8dee4;border-radius:8px;cursor:pointer;font-size:16px}'
        + '.opts label.sel{border-color:#0969da;background:#eef5ff}'
        + '.opts input{accent-color:#0969da;width:17px;height:17px;margin:0}'
        + '.cult{display:grid;grid-template-columns:200px 1fr;gap:10px;align-items:start;margin-bottom:10px}'
        + '@media (max-width:640px){.cult{grid-template-columns:1fr}.row5{grid-template-columns:repeat(3,minmax(0,1fr))}.grid4{grid-template-columns:repeat(2,minmax(0,1fr))}}'
        + '#lq-next{display:block;margin:22px auto 0;font-size:18px;font-weight:600;padding:12px 48px;border:0;border-radius:8px;background:#1a7f37;color:#fff;cursor:pointer}'
        + '#lq-summary{text-align:center;color:#cf222e;font-size:15px;margin-top:12px;min-height:20px}';
    
      var style = document.createElement('style');
      style.id = 'lq-style';
      style.textContent = css;
      document.head.appendChild(style);
    
      var overlay = document.createElement('div');
      overlay.id = 'lq-overlay';
      document.body.appendChild(overlay);
    
      var answers = {};
      var page = 1;
    
      function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    
      function scaleHTML(id, label, labels) {
        var h = '<div class="scale" id="sc_' + id + '" data-id="' + id + '" data-labs="' + esc(JSON.stringify(labels)) + '">';
        h += '<div class="sl">' + (label || '') + '<span class="cur"></span></div>';
        h += '<div class="btns">';
        for (var i = 0; i <= 10; i++) { h += '<button type="button" data-v="' + i + '">' + i + '</button>'; }
        h += '</div><div class="labs">';
        for (var k = 0; k <= 10; k++) { h += '<span>' + (labels[k] || '') + '</span>'; }
        h += '</div></div>';
        return h;
      }
      function legend(labels) {
        var parts = []; Object.keys(labels).forEach(function (k) { parts.push('<b>' + k + '</b> = ' + labels[k]); });
        return '<div class="leg">' + parts.join(' · ') + '</div>';
      }
      function box(id, num, text, inner, em) {
        return '<div class="lq" id="box_' + id + '"><div class="qt"><span class="qn">(' + num + ')</span>' + text + '</div>'
          + inner + '<div class="em">' + (em || 'Lütfen bu soruyu yanıtlayınız.') + '</div></div>';
      }
      function five(prefix) {
        var h = '<div class="row5">';
        for (var i = 1; i <= 5; i++) { h += '<div><label>' + i + '</label><input type="text" id="' + prefix + i + '" autocomplete="off"></div>'; }
        return h + '</div>';
      }
    
      // ---------- PAGE 1: general section ----------
      function renderPage1() {
        var h = '<div id="lq-wrap"><h1>Bölüm 5: Dil Geçmişi (1/2)</h1>'
          + '<p class="lead">Dil Becerisi ve Yeterlilik Anketi (DBVY-A). Lütfen tüm soruları yanıtlayınız.</p>';
        h += box('q1', 1, 'Lütfen, bildiğiniz dilleri <b>dil hakimiyetine göre</b>, sıralı bir şekilde yazınız:', five('q1_'), 'Lütfen en az iki dil yazınız.');
        h += box('q2', 2, 'Lütfen, bildiğiniz tüm dilleri <b>öğrenme sıranıza göre</b> (anadil başta olmak üzere) sıralı bir şekilde yazınız:', five('q2_'), 'Lütfen en az iki dil yazınız.');
        var pctQ = [
          ['q3', 3, 'Lütfen, <i>şu anda</i> ve <i>ortalama olarak</i> her bir dile maruz kalma sürenizi yüzdesel olarak belirtiniz. <span class="note">(Vermiş olduğunuz yüzdeler toplamda %100 olmalı)</span>'],
          ['q4', 4, 'Bildiğiniz tüm dillerde yazılmış olan bir metni istediğiniz dilde okumayı seçeceğinizde, dillerinizin her biri için yüzdesel olarak seçim tercihiniz ne olurdu? Lütfen her dil için, yüzdelik bir değer giriniz. Yazının orijinal dilini bilmediğinizi farz ediniz. <span class="note">(Vermiş olduğunuz yüzdeler toplamda %100 olmalı)</span>'],
          ['q5', 5, 'Bildiğiniz tüm dillerde eşit derecede akıcı olan bir kişiyle konuşmak için bir dili seçerken, her bir dili konuşmayı yüzde kaç seçerdiniz? <span class="note">(Vermiş olduğunuz yüzdeler toplamda %100 olmalı)</span>']
        ];
        pctQ.forEach(function (q) {
          h += box(q[0], q[1], q[2], '<div id="tbl_' + q[0] + '"><div class="sum">Önce 2. soruda dillerinizi yazınız; diller burada otomatik olarak görünecektir.</div></div>', 'Yüzdelerin toplamı 100 olmalıdır.');
        });
        var c = '';
        for (var i = 1; i <= 4; i++) {
          c += '<div class="cult"><div><label style="font-size:13px;color:#57606a;display:block;margin-bottom:3px">Kültür ' + i + (i === 1 ? '' : ' (isteğe bağlı)') + '</label><input type="text" id="q6_name' + i + '" autocomplete="off"></div>'
            + scaleHTML('q6_rate' + i, '', LAB_CULT) + '</div>';
        }
        c = legend(LAB_CULT) + c;
        h += box('q6', 6, 'Lütfen, kendinizi ait hissettiğiniz kültürleri yazınız. Lütfen 0 ile 10 arasındaki bir ölçekte, her bir kültüre ne kadar ait hissettiğinizi derecelendirin. (Örnek kültürler; Türk, Laz, Kürt, Rum, Ermeni, Alman, Amerikan, vs.)', c, 'Lütfen en az bir kültür yazıp derecelendiriniz; yazdığınız her kültür için bir derece seçiniz.');
        h += box('q8', 8, 'Türkiye’ye göç ettiyseniz, göç tarihinizi yazınız. Eğer farklı bir ülkeye göç ettiyseniz, lütfen ülke adını ve göç tarihini yazınız.',
          '<div class="grid4" style="grid-template-columns:1fr 1fr"><div><label>Türkiye’ye göç tarihi</label><input type="text" id="q8_tr" autocomplete="off"></div><div><label>Ülke adı ve göç tarihi</label><input type="text" id="q8_other" autocomplete="off"></div></div>'
          + '<div class="sum">Göç etmediyseniz boş bırakabilirsiniz.</div>');
        h += '<button type="button" id="lq-next">Devam</button><div id="lq-summary"></div></div>';
        overlay.innerHTML = h;
        overlay.scrollTop = 0;
        overlay.querySelectorAll('[id^="q2_"]').forEach(function (inp) { inp.addEventListener('input', buildPctTables); });
        bindScales();
        document.getElementById('lq-next').addEventListener('click', submitPage1);
      }
    
      function langs() {
        var L = [];
        for (var i = 1; i <= 5; i++) { var v = document.getElementById('q2_' + i).value.trim(); if (v) { L.push(v); } }
        return L;
      }
      function buildPctTables() {
        var L = langs();
        ['q3', 'q4', 'q5'].forEach(function (q) {
          var holder = document.getElementById('tbl_' + q);
          var old = {};
          holder.querySelectorAll('input').forEach(function (inp) { old[inp.getAttribute('data-lang')] = inp.value; });
          if (L.length === 0) { holder.innerHTML = '<div class="sum">Önce 2. soruda dillerinizi yazınız; diller burada otomatik olarak görünecektir.</div>'; return; }
          var t = '<table class="pct">';
          L.forEach(function (lang) {
            t += '<tr><td>' + esc(lang) + '</td><td class="n"><input type="text" inputmode="numeric" maxlength="3" data-lang="' + esc(lang) + '" value="' + esc(old[lang] || '') + '"></td><td style="width:20px">%</td></tr>';
          });
          t += '</table><div class="sum">Toplam: <b id="sum_' + q + '">0</b> / 100</div>';
          holder.innerHTML = t;
          holder.querySelectorAll('input').forEach(function (inp) {
            inp.addEventListener('input', function () { inp.value = inp.value.replace(/[^0-9]/g, ''); updSum(q); document.getElementById('box_' + q).classList.remove('err'); });
          });
          updSum(q);
        });
      }
      function pctValues(q) {
        var out = [];
        document.getElementById('tbl_' + q).querySelectorAll('input').forEach(function (inp) {
          out.push([inp.getAttribute('data-lang'), inp.value === '' ? null : parseInt(inp.value, 10)]);
        });
        return out;
      }
      function updSum(q) {
        var s = 0; pctValues(q).forEach(function (p) { s += (p[1] || 0); });
        var b = document.getElementById('sum_' + q);
        if (b) { b.textContent = s; b.className = (s === 100 ? 'ok' : 'bad'); }
      }
    
      function bindScales() {
        overlay.querySelectorAll('.scale').forEach(function (sc) {
          sc.querySelectorAll('button').forEach(function (btn) {
            btn.addEventListener('click', function () {
              sc.querySelectorAll('button').forEach(function (b) { b.classList.remove('sel'); });
              btn.classList.add('sel');
              sc.setAttribute('data-val', btn.getAttribute('data-v'));
              var lb = JSON.parse(sc.getAttribute('data-labs'))[btn.getAttribute('data-v')];
              sc.querySelector('.cur').textContent = lb ? '(' + btn.getAttribute('data-v') + ' = ' + lb + ')' : '';
              sc.classList.remove('err');
              var bx = sc.closest('.lq'); if (bx) { bx.classList.remove('err'); }
            });
          });
        });
        overlay.querySelectorAll('.opts input').forEach(function (r) {
          r.addEventListener('change', function () {
            overlay.querySelectorAll('input[name="' + r.name + '"]').forEach(function (x) { x.parentNode.classList.toggle('sel', x.checked); });
            var bx = r.closest('.lq'); if (bx) { bx.classList.remove('err'); }
          });
        });
        overlay.querySelectorAll('input[type=text]').forEach(function (inp) {
          inp.addEventListener('input', function () { var bx = inp.closest('.lq'); if (bx) { bx.classList.remove('err'); } });
        });
      }
      function scaleVal(id) { var sc = document.getElementById('sc_' + id); var v = sc ? sc.getAttribute('data-val') : null; return v === null ? null : parseInt(v, 10); }
      function val(id) { return document.getElementById(id).value.trim(); }
    
      function fail(list) {
        list.forEach(function (id) { document.getElementById('box_' + id).classList.add('err'); });
        document.getElementById('lq-summary').textContent = 'Lütfen işaretli soruları yanıtlayınız.';
        document.getElementById('box_' + list[0]).scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    
      function submitPage1() {
        var bad = [];
        var q1 = [], q2 = [];
        for (var i = 1; i <= 5; i++) { if (val('q1_' + i)) { q1.push(val('q1_' + i)); } if (val('q2_' + i)) { q2.push(val('q2_' + i)); } }
        if (q1.length < 2) { bad.push('q1'); }
        if (q2.length < 2) { bad.push('q2'); }
        var pcts = {};
        ['q3', 'q4', 'q5'].forEach(function (q) {
          var v = pctValues(q); var s = 0; var miss = false;
          v.forEach(function (p) { if (p[1] === null || p[1] > 100) { miss = true; } else { s += p[1]; } });
          if (v.length === 0 || miss || s !== 100) { bad.push(q); } else { pcts[q] = v; }
        });
        var cult = []; var cultBad = false;
        for (var c = 1; c <= 4; c++) {
          var nm = val('q6_name' + c); var r = scaleVal('q6_rate' + c);
          if (nm && r === null) { cultBad = true; }
          if (!nm && r !== null) { cultBad = true; }
          if (nm && r !== null) { cult.push([nm, r]); }
        }
        if (cult.length === 0 || cultBad) { bad.push('q6'); }
        if (bad.length) { fail(bad); return; }
    
        answers.leapq_q1_dominance = q1.join('; ');
        answers.leapq_q2_order = q2.join('; ');
        ['q3', 'q4', 'q5'].forEach(function (q) {
          answers['leapq_' + q] = pcts[q].map(function (p) { return p[0] + ': ' + p[1]; }).join('; ');
        });
        var en = pcts.q3.filter(function (p) { return /ngiliz|english/i.test(p[0]); })[0];
        answers.leapq_q3_english_pct = en ? en[1] : '';
        var tr = pcts.q3.filter(function (p) { return /ürk|turk/i.test(p[0]); })[0];
        answers.leapq_q3_turkish_pct = tr ? tr[1] : '';
        answers.leapq_q6_cultures = cult.map(function (p) { return p[0] + ': ' + p[1]; }).join('; ');
        answers.leapq_q8_migration_tr = val('q8_tr');
        answers.leapq_q8_migration_other = val('q8_other');
        page = 2;
        renderPage2();
      }
    
      // ---------- PAGE 2: English section ----------
      var LEARN = [['friends', 'Arkadaşlarla iletişim'], ['family', 'Aile ile iletişim'], ['reading', 'Okumak'], ['selfstudy', 'Dil edinim uygulamaları/Kendi kendine eğitim'], ['tv', 'TV izlemek'], ['radio', 'Radyo/müzik dinlemek']];
      var EXPO = [['friends', 'Arkadaşlarla iletişim'], ['family', 'Aile ile iletişim'], ['tv', 'TV izlemek'], ['radio', 'Radyo/müzik dinlemek'], ['reading', 'Okumak'], ['course', 'Dil kursu/Kendi kendine eğitim']];
    
      function renderPage2() {
        var h = '<div id="lq-wrap"><h1>Bölüm 5: Dil Geçmişi (2/2)</h1>'
          + '<p class="lead">Bu sayfadaki tüm sorular <b>İngilizce</b> ile ilgilidir.</p>';
        var opts = ['Ana', 'İkinci', 'Üçüncü', 'Dördüncü', 'Beşinci'];
        var o = '<div class="opts">';
        opts.forEach(function (x) { o += '<label><input type="radio" name="en_rank" value="' + x + '"> ' + x + '</label>'; });
        o += '</div>';
        h += '<div class="lq" id="box_en0"><div class="qt">İngilizce benim (Ana / İkinci / Üçüncü / Dördüncü / Beşinci) dilim.</div>' + o + '<div class="em">Lütfen bir seçenek işaretleyiniz.</div></div>';
        var ages = [['start', 'Öğrenmeye başladığınız yaş'], ['fluent_speak', 'Akıcı konuşmaya başladığınız yaş'], ['read', 'Okumaya başladığınız yaş'], ['fluent_read', 'Akıcı olarak okumaya başladığınız yaş']];
        var a = '<div class="grid4">';
        ages.forEach(function (x) { a += '<div><label>' + x[1] + ':</label><input type="text" inputmode="numeric" maxlength="2" id="en_age_' + x[0] + '" autocomplete="off"></div>'; });
        a += '</div>';
        h += box('en1', 1, 'Dil gelişim dönemlerinizi yaş olarak giriniz:', a, 'Lütfen yaşları rakamla yazınız (öğrenmeye ve okumaya başladığınız yaş gereklidir).');
        var env = [['country', 'İngilizce dilinin konuşulduğu ülkede'], ['family', 'İngilizce dilinin konuşulduğu ailede'], ['school', 'İngilizce dilinin konuşulduğu okul ve/veya iş yerinde']];
        var t = '<table class="ym"><tr><th></th><th>Yıl</th><th>Ay</th></tr>';
        env.forEach(function (x) { t += '<tr><td>' + x[1] + '</td><td class="n"><input type="text" inputmode="numeric" maxlength="2" id="en_env_' + x[0] + '_y" autocomplete="off"></td><td class="n"><input type="text" inputmode="numeric" maxlength="2" id="en_env_' + x[0] + '_m" autocomplete="off"></td></tr>'; });
        t += '</table>';
        h += box('en2', 2, 'Lütfen, İngilizce dilini öğrendiğiniz çevrelerde geçen süreyi yıl ve ay olarak yazınız.', t, 'Lütfen her satır için yıl ve ay yazınız (hiç bulunmadıysanız 0 yazınız).');
        h += box('en3', 3, 'Sıfırdan 10’a kadar bir ölçekte, lütfen İngilizce dilindeki konuşma, anlama ve okumadaki yeterlilik seviyenizi değerlendiriniz.',
          legend(LAB_PROF) + scaleHTML('en_prof_speak', 'Konuşma', LAB_PROF) + scaleHTML('en_prof_comp', 'Anlama', LAB_PROF) + scaleHTML('en_prof_read', 'Okuma', LAB_PROF));
        var l = legend(LAB_FACT); LEARN.forEach(function (x) { l += scaleHTML('en_learn_' + x[0], x[1], LAB_FACT); });
        h += box('en4', 4, 'Sıfırdan 10’a kadar olan bir ölçekte, lütfen aşağıdaki faktörlerin her birinin İngilizce dilini öğrenmenize ne kadar katkıda bulunduğunu değerlendiriniz.', l);
        var e = legend(LAB_FREQ); EXPO.forEach(function (x) { e += scaleHTML('en_expo_' + x[0], x[1], LAB_FREQ); });
        h += box('en5', 5, 'Sıfırdan 10’a kadar olan bir ölçekte, lütfen İngilizce diline şu anda aşağıdaki bağlamlarda ne ölçüde maruz kaldığınızı değerlendiriniz:', e);
        h += box('en6', 6, 'Sizce, İngilizce dilindeki yabancı aksanınız ne düzeyde? (Lütfen seçiniz)', legend(LAB_ACC) + scaleHTML('en_accent', '', LAB_ACC));
        h += box('en7', 7, 'İngilizce dilindeki aksanınızdan dolayı, çevrenizdeki kişiler anadilinizde konuşmadığınızı ne sıklıkla anlar?', legend(LAB_FREQ) + scaleHTML('en_accent_id', '', LAB_FREQ));
        h += '<button type="button" id="lq-next">Bitir</button><div id="lq-summary"></div></div>';
        overlay.innerHTML = h;
        overlay.scrollTop = 0;
        overlay.querySelectorAll('input[inputmode=numeric]').forEach(function (inp) { inp.addEventListener('input', function () { inp.value = inp.value.replace(/[^0-9]/g, ''); }); });
        bindScales();
        document.getElementById('lq-next').addEventListener('click', submitPage2);
      }
    
      function submitPage2() {
        var bad = [];
        var rk = overlay.querySelector('input[name="en_rank"]:checked');
        if (!rk) { bad.push('en0'); }
        if (!val('en_age_start') || !val('en_age_read')) { bad.push('en1'); }
        var envOk = true;
        ['country', 'family', 'school'].forEach(function (k) { if (val('en_env_' + k + '_y') === '' || val('en_env_' + k + '_m') === '') { envOk = false; } });
        if (!envOk) { bad.push('en2'); }
        var groups = { en3: ['en_prof_speak', 'en_prof_comp', 'en_prof_read'], en4: LEARN.map(function (x) { return 'en_learn_' + x[0]; }), en5: EXPO.map(function (x) { return 'en_expo_' + x[0]; }), en6: ['en_accent'], en7: ['en_accent_id'] };
        Object.keys(groups).forEach(function (g) {
          var miss = false;
          groups[g].forEach(function (id) { if (scaleVal(id) === null) { miss = true; document.getElementById('sc_' + id).classList.add('err'); } });
          if (miss) { bad.push(g); }
        });
        if (bad.length) { fail(bad); return; }
    
        answers.leapq_en_rank = rk.value;
        ['start', 'fluent_speak', 'read', 'fluent_read'].forEach(function (k) { answers['leapq_en_age_' + k] = val('en_age_' + k); });
        ['country', 'family', 'school'].forEach(function (k) {
          answers['leapq_en_' + k + '_years'] = parseInt(val('en_env_' + k + '_y'), 10);
          answers['leapq_en_' + k + '_months'] = parseInt(val('en_env_' + k + '_m'), 10);
        });
        Object.keys(groups).forEach(function (g) { groups[g].forEach(function (id) { answers['leapq_' + id] = scaleVal(id); }); });
        Object.keys(answers).forEach(function (k) { psychoJS.experiment.addData(k, answers[k]); });
        window.leapq_done = true;
      }
    
      overlay.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); } });
      overlay.addEventListener('keyup', function (e) { e.stopPropagation(); });
      renderPage1();
    })();
    psychoJS.experiment.addData('leapq.started', globalClock.getTime());
    leapqMaxDuration = null
    // keep track of which components have finished
    leapqComponents = [];
    leapqComponents.push(leapq_keepalive);
    
    for (const thisComponent of leapqComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function leapqRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'leapq' ---
    // get current time
    t = leapqClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *leapq_keepalive* updates
    if (t >= 0.0 && leapq_keepalive.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      leapq_keepalive.tStart = t;  // (not accounting for frame time here)
      leapq_keepalive.frameNStart = frameN;  // exact frame index
      
      leapq_keepalive.setAutoDraw(true);
    }
    
    
    // if leapq_keepalive is active this frame...
    if (leapq_keepalive.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.leapq_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of leapqComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function leapqRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'leapq' ---
    for (const thisComponent of leapqComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('leapq.stopped', globalClock.getTime());
    var o = document.getElementById('lq-overlay'); if (o) { o.remove(); }
    var s = document.getElementById('lq-style'); if (s) { s.remove(); }
    // the Routine "leapq" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var debriefMaxDurationReached;
var debriefMaxDuration;
var debriefComponents;
function debriefRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'debrief' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    debriefClock.reset();
    routineTimer.reset();
    debriefMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.nextEntry();
    const dp_filename = expInfo['participant'] + '_' + expInfo['date'] + '.json';
    const dp_data = JSON.stringify(psychoJS.experiment._trialsData);
    fetch('https://pipe.jspsych.org/api/data/', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: '*/*'},
      body: JSON.stringify({experimentID: 'b6GNel3tUICA', filename: dp_filename, data: dp_data})
    }).then(r => r.json()).then(d => console.log('DataPipe:', d)).catch(e => console.error('DataPipe error:', e));
    // Run 'Begin Routine' code from ui_debrief
    uiShow(PAGES.debrief[0].replace('{CODE}', expInfo['participant']), PAGES.debrief[1]);
    psychoJS.experiment.addData('debrief.started', globalClock.getTime());
    debriefMaxDuration = null
    // keep track of which components have finished
    debriefComponents = [];
    debriefComponents.push(debrief_text);
    
    for (const thisComponent of debriefComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function debriefRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'debrief' ---
    // get current time
    t = debriefClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *debrief_text* updates
    if (t >= 0 && debrief_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      debrief_text.tStart = t;  // (not accounting for frame time here)
      debrief_text.frameNStart = frameN;  // exact frame index
      
      debrief_text.setAutoDraw(true);
    }
    
    
    // if debrief_text is active this frame...
    if (debrief_text.status === PsychoJS.Status.STARTED) {
    }
    
    if (window.ui_done) { continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of debriefComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function debriefRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'debrief' ---
    for (const thisComponent of debriefComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('debrief.stopped', globalClock.getTime());
    uiHide();
    // the Routine "debrief" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
