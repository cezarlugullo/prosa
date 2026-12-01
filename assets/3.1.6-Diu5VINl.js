const e=`---\r
version: 3.1.6\r
date: 2026-08-28\r
title: "Bla tilbake i en transkripsjon mens den fortsatt skrives"\r
source: 26448db6dadc\r
---\r
\r
## Improved\r
\r
- 📜 **Bla tilbake i en transkripsjon mens den fortsatt skrives** — å følge den levende teksten var umulig å slippe unna: å bla opp, eller klikke på en linje for å spille den av, sendte deg rett tilbake til halen ved neste segment. Overleveringen til leseren utløste seg på en rullehendelse som ble ignorert i 700 ms etter enhver rulling Prosa gjorde selv, og hvert innkommende segment fornyet det vinduet, så under en ekte transkripsjon lukket det seg aldri. Følging avsluttes nå av bevegelsene du faktisk gjør — hjul, styreplate, rullefelt, Page Up — og fortsetter når du ruller tilbake til bunnen\r
\r
## Fixed\r
\r
- 🎥 **Google Meet-gjenkjenning ber om tillatelsen den trenger** — nevnt i notatene til 3.1.5, men endringen kom rett etter den taggen; dette er det første buildet som har den. Å lese en nettlesers vindustittel krever Skjermopptak på macOS, og Prosa sjekket for den uten noen gang å spørre. Den ber nå om den én gang og lenker rett til innstillingspanelet hvis du avslår. Zoom og Teams trengte den aldri\r
`;export{e as default};
