let leadSlider = slider(0.721)
let bassSlider = slider(0.45)
let gainSlider = slider (1.5, 0, 1.5)

setCpm(136/4)
register('acidenv',(x,pat)=>pat.lpf(200).lpenv(x *9).lps(.2).lpd(.12))

// Trance
let lead= n("<0 4 9 7>*16".add("<7 _ _ 6 5 _ 8 4>*2"))
.scale("g:minor").trans(-12)
.s("sawtooth").acidenv(leadSlider)  
.delay(4)
.fm(0.7).fmwave('white').postgain(gainSlider)
.room(.3)

let bass= n("<7 _ _ 6 5 _ <5 3> <6 4>>*2")
.scale("g:minor").trans(-24)
.detune(rand)
.s("supersaw").acidenv(bassSlider)  
.delay(5)
.room(.5)

let drums= s("<bd _ sd hh>*8").bank("RolandTR909")

let clap= s("cp:1*4")

let bassDrums= s("sbd:1").struct(" ~ ~ x x ~ x ~ x")

stack (
  bassDrums,
  clap,
  drums,
  bass,
  lead
  )