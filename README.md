# Gaadi 3D

## Phone se upload
1. Zip ko phone mein extract karo.
2. GitHub repo > Add file > Upload files > saari files ek saath chuno > Commit.
3. Settings > Pages > Deploy from a branch > main / root > Save.
4. Thodi der baad Pages wala link phone mein kholo.

## Kaunsi file kya hai
- car-body.js, car-doors.js, car-bonnet-dikki.js, car-engine.js, car-wheels.js
- car-interior.js, car-seats.js, car-dashboard.js
- studio.js, lights-floor.js, sound.js, controls.js, camera.js, main.js, core.js
- parts.json: customize ke options
- lib-*.js: 3D library, ise mat badlo

## Naya option
parts.json mein list ke andar ek line jodo.

## Apni GLB car
File upload karo (jaise car2.glb) aur parts.json ke "model" mein jodo:
{"name": "Car 2", "glb": "car2.glb"}
GLB car dikhegi aur chalegi, par uske gate aur pahiye abhi animate nahi honge.
