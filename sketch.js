
/*
 SUNSPOT / TEMPERATURE SLIME MOLD
 p5.js single-file visualization
 Sunspots: SILSO monthly means, 1880–Sep 2026
 Temperature: NASA GISTEMP v4 annual anomalies
 2026 temperature: Jan–Sep average

 SPACE pause
 R restart
 +/- speed
 F finish instantly
 S save image
 X toggle solar flares
*/

const SIDE=900, FIRST_YEAR=1880, PER_TURN=132;

const SUN64='kQHGAUEBRAGHATkCbQEjA00EzQL/Ae4BXgJ2A1oDXQPVAvADAgXNA3YDMQSTAxQD7gKHBFsEPAYtBPIC9QKjAsED2gN+BbkC8gMOA8kCWAUNAvgEQAX+Am4DdAWABfEE9gWoBbIF9QRVBFUDdQOjAwcEHANhAhIDygKtBD0DlQPABHMFVQRDA5QChQIEAmsB8gGwAbsD2QIAAsUB+AEZAWUBkAAGANkAqgDcAEcAdABOAQUBhQFlAXwAbgBzAFkB1AB2AIMAVQB1AHYAMgAuAJIAIgCzAG8ADQCOAG8ASQAoAGwAngBXAW0AIgADAHAAWAALAFUAGwBPABYAwQCOAB4BugCfAIMA4QBxAawAVgGtAiQD1AMnAoEDXAO6Ah8CgATtBEEDiAQvBfkE/ASaBhcElwRBBB4F4gTABEcEvAWFBdoFxAVqCBMFNQXkBBwGagWCBWcDUAWXBnAG5waTBEwE6QSvA+kDHgRgBPgDAgVlBKcEHQN9BMEDbAQSA5sE5AG9A2ED2gLNATED8ALGAf4D3wF5AsYCpALqAecBBQJNAb0AzQFsASQD7wCMACsC+AFfAn8C8gCuAXMBlgALAkUCOwIEAtMARAGZAC8B7ACBAFUB4QAxAIwA2QCCALAAnQDkAJAADAH9AMkAiwBHAIsA2ABLAAUABAAoAEoAAACqAGEADAARAAkAPwBAAAAAXQAAAM8AAAAvABgADwAmAH4AEAGsABIAiwAcAeEAswHzABAB0AHgAbkAiALmAvoCDgKYAWsCzAKRAroCSwPLA/YBiAN6Ao8DkAOWBa8DjwIfAzADwATVA5YDIAX7Bp0D9gIKAjIEmgPCAx0EvwYcA6cDKQGIAjgE+gQKB/MDbAPKAqACPQOJA4kFQwQBBBUDjgI2At8BwQOoAiIDkgLlBakFGwL3ApMCsgMIA1EEGQJYAnoBVAKBAYcCzgOiA4YDuAENAmUBjQBxAc0A6wDBALUBfwJTAGAAOACWAIIAFAGXACUAOwBDAEMALQBGACUABAAAAFIATABKAEUAMQAFAJ8ATAATAGoAJgAwAAgAEAAAAAAAHQAEABQANAAMAD8ALwAsADUAIQFXAL8AWwCBANQAiQARAXUBgQHAAogCsQInAnsEqgSIBDgDewPFAj8C8wKcA10ErgTYBGkEfQNKAu8CTQNHBHMD3QSvBCwG3gRuB3oHzQcRCmwIswRHBmsIQAY/BLQEPQX/BN4DAwegBjQFiQVuBdkDIgMtBVUEXwO9BT0HNgR/BI8DcAO7AkQCVQOCA5EE9wAqAoYCyQE/AV0COwPFAfIBDQLXAb0BHAJyATICuQJ8ASgBLwEoAVMBxQC3AZEDtwCGAGIAtwBtAE4AaAB6ACIBSwAZADcAZgA1AJkAOwAIAN0AwwCnAC4ACABVAB4AvQBaAZAB1QFBAaMBqgF3ARMBWwCCASwBEgLKAhcDggJ5AusDgQTQA2wGrQSMBBIEggIuBMgEaAMDBPYDqQTwAywFUAUPBokEFgYnBdkDlAOAA3UEHARhBPECcAXIBJAFPwUDBfQFYgZ0BdgF/wNHA9cDfAQXBEYDbwPKA68EkwRIBD0ChQNHBQcHQAQ/A0gCfQJmAuABbQGfARcCPAJSAq4B9ADOAvUBCAKYAf8AIgHYAD0BpgA4ASkByQCwALwAuwApAXEBoABxAEIAlACJALkAzABxAagAMQA1AFcALwAEAFUAMgAKAAQAOQCBAEgAvABJAXAAmQCLAEMAXwCRAAEBNwFVAYEBzADGAfoCNQL2Ab0CdwMuBAEEFwTXBAQF4ASNA48EaAOqBfMEygWDBwgIoQhdCHUFHgeYB3sIcgn3CI8GIgjXBMcFaAbCB6IFlAZLCFoGxAqIB9UFdQb0BwsGOwUKBTYEGwe1B5MGWgbjBlUHvQVxBL4CSQPfA20F8wOKA3YFZQTfBlQEkwPOA3IE+QLnAgcDIgLqAeQDWgTpA0oEBAOAAjICUwJvA4gD9AOiAb0AKAFRAR8BQAEBAngBzwDhAckBswHsAH8A3ABDAacAggCqADoBPQAIALcABAApAFIAVQAXAe0AGQGzANoBNAHUAGcBFgL+AVoCxgKvAUUCeQT+AskBGQOeBf0E7QSIBcoEkQf7BiYGqQYPCO0HZQZhBy4HSQgiCxEJuwhyCl8JDQkVB3EGAAbEBD8FfQqgCUcJ3ge9CO0HiQdMBaEHlgYUCrYIIQjgBbwG9wbZBgoIRwfwB4IGnwU+BRIGRgbhBZ8ECQW2BNcCZgMJA/8CUgNQAxkDJQUBBpAFaANhA5kE3QLmAooCQwJEATsBoQFQAQgCMQIKA5QBVgE+AekBewE7AJMAjAG3ADsBfwBQARgBewAZACcABAAIAJ4AGwAMAAQASQB+ABcAaQCGAHEATgErAUkApACdAcQBfgFEAmACPgPvBEAEEQTcBo0GHwaOB3MGIwdiCZYJlwgiC6AKIQk1B7QIsAkaCRsLWwq9CAwNCg6qCz4NMwsgCYwK2AqyCX0JlgoTCyMLCQpsCGEKBQzqB0YKCQmECVUJRwgKCwgIKQbcBusGGAjbBaYFvwadBhgGvAZsBwkHlQT1BLwENQOOAvACZQPTAkcE4QMYA4UDGQLRATkCJwLNAokCkwJrAlQCOgE7AdcCMQKEAUwBHwFgAfgAoQFjAgACHwHbASgC9QFRAdgA4gD9APEAgQCPAIcAMACKAEYAXABvAN0A/gDQAK8AZgBZAekArQCFAPUAIwHkAPcAkwFhAWwBsgKCAqUCIgPWAscCLAMqA+YDIgYuBS8G2APJBLoDDwXuBT8E4gQ4Bf4GvQYxBhkFfgQIBxoGUgUMBnwG9QXBBBMGxgWpBoMH5wWjBt0FWwVsBQ0FSgUsBWoFKwYQB7EFDwYNB+kFOQYlBYAFygREBZ4EDAVeBFsD+AMvA8MCewRmA8kC3gJ/A40EZgPlBG8EgANzBN8EOwRBBIsDZQNQAoMCagJhAo4CMgNbAjECTAFuAUkDtQFXAU0BigF0ATUBPwIzAgMCFwPfATwCoAJnASgBEQGnAKkATQCDAKcAlAE3AssAiAAXAXQAdwBAADsBEQG2ALMAHQDxAMgAKQFPAN8A7gBMAYIAvgAOASUCMgGuAXACbQKgAWYC4QIuBTwEhAWTBEIF5QM4A6UH6wZpBcsGNwmbB6EHnQVvB0UI0QjeB20KTAojCsAJ1QiSCPsGEgnzCbMIiQd9B5QIHQkvCKUJHgZrB64HzQibByQFBQh5CZUJcghEB6IH2gUFCaMIpwapBGUGcgVTBooGPwX7BJoGgwTbAncDSAQtBSMFQQTAA7sC1QLJAcgB7AJOBI8EiAPJA4sCLQJeAeIAfgAJAdYAsgDPAKkAzABEARsBjwFlACsA3ACzAJ4AHAAXAYoA4AChAAYAtQBjADMAkQGaADoAYgAiAK4AzAGHAbwAfgHfAaYBegLoASMBwQLGAZADQATmAtsEIgVyBZMFHQYgBggJNQgnCKgGfwaiBx0LDQcQCcsISghOCUII4gi2Bn0HaQfYBv0FdwfZCZsGygf8BrMHoQdiCbIHuAeFBscIYgloCZkGswc7Bk4IvwcDCeYFjgWvA9kDdgSXA6wDNgUQBcQELgP+BAAEsAMUA7gCJANxAjgBxwLiAawCUQMlAtsBEgEqAY0B+gFXAZUBnwInAUIBRgHKAc8B2ADCAOEAzAC2AJ0AMgGMAJUAhQBNAH4ARABMAKUAdgDFAB4ABwD5AIwASgBuAHkA5gD+ANAAgQBlAVUCSAH4ASsCvQH2ATQDwgLkAokDxwO7BCgFEQPNA6gEXAPUAwsEqAPYBRgIxwaPBScElwZbB5AEMwV5BoEIewd7BlgHiwkNBxgGiAUtBpkFkgW/BHoGUQaNBe0HzgRPBk4JlQfmBlYINgemBr8FTQdTBwgFSgbcBlcH6AXABUkFNwX1Au8D0wNkA6MEAwWCBBED0gM9A9ICXgLqAuwCUALYApkCRgO5AugB5gK9AiEB4QGzAYwBgwFrAjgCcAJdAnQBhAATAVEC0QA5AK0A9wF0AfUA3gDQAO0AlQBlAd8AJQG4AEgANgDDANUAlwBiACgADwAcAK0AKQAdAJsAJAAuADQABgADAAwAKgBCAAoADQAMAAYADAAdAD8ANwAAAEcATQBFAKMAwwAdAfAAaACLALwA/AAoAWwBUAFYAfUAEQHjARID+QJGAjEChQKSArEE6QRvBUUEsAPeAWIDWwPFA5gD6QO0A6kD/QJsAzgCwQNhAg8DMQSyBP8CXgOWAyECeARzBNoEkgS1BQcFZQRlBAUE6gMtBBQFhAMMBGkEogObAiEC8QJ4A5kCkgKEAhIDfAJuAkQCOgI0Ah0CewEDAs0ARAH2Ab4BTgHWALkABQEIAbEAQwG9AMAAsgBGAbUBhAA5AFIARABrABkAWQCDAJwAEABXACEAMQAxAB8ATQAIAF4AWwBjAAwACQAFAAsABAAFAA8APgACAA8ANAACADoAPQBLAAYAkgBZAecAaABSAKwA9QDUAPoAVwHcAAECdgFcAaMCKQJhAhIDSAPFA78CkgPqAsADuwMlA2gEpAVZBNEE0ANeBUUGQAZ8BD4F5wMvBG8E7ATOBA0EWgW5BmkGsAdwCIMFegYFBgoGWgUVBj4FhgURA3oE6wQ5BREFfASVA9oEfgQGA2IDFgP6A6UDDQP4AlsC';

const NASA_ANNUAL_100TH_C='-17 -9 -11 -18 -28 -33 -31 -36 -18 -11 -36 -22 -27 -31 -30 -23 -11 -11 -28 -18 -8 -16 -28 -37 -47 -26 -22 -38 -42 -48 -44 -44 -37 -34 -15 -14 -36 -46 -30 -27 -27 -18 -28 -26 -27 -22 -11 -22 -20 -36 -15 -9 -16 -28 -13 -20 -15 -3 0 -2 12 18 6 9 20 9 -7 -3 -11 -11 -17 -7 1 8 -13 -14 -19 5 6 3 -2 6 3 5 -20 -11 -6 -2 -8 5 3 -8 1 16 -7 -1 -10 18 7 16 26 32 14 31 16 12 18 32 39 27 45 41 22 23 31 45 33 47 61 38 39 53 63 62 53 68 64 66 54 66 72 61 65 67 75 89 101 91 85 98 101 85 89 117 128 118';

let sun,temp,strands,aura,substrate,signal;
let indexMonth=0,moving=true,monthsPerFrame=2,solarCursor=0;

const MONTHS=[
  'JAN','FEB','MAR','APR','MAY','JUN',
  'JUL','AUG','SEP','OCT','NOV','DEC'
];

const cold=[69,157,233];
const mild=[94,218,220];
const warm=[247,172,119];
const hot=[244,82,93];

// --------------------------------------------------
// SETUP
// --------------------------------------------------

function setup(){
  createCanvas(windowWidth,windowHeight);
  pixelDensity(1);
  frameRate(30);

  const bin=atob(SUN64);
  sun=new Float32Array(bin.length/2);

  for(let i=0;i<sun.length;i++){
    sun[i]=(bin.charCodeAt(i*2)|
      (bin.charCodeAt(i*2+1)<<8))/10;
  }

  temp=NASA_ANNUAL_100TH_C.trim()
    .split(/\s+/).map(Number);

  temp.push(
    (108+123+130+116+113+117+124+142+138)/9
  );

  substrate=createGraphics(SIDE,SIDE);
  strands=createGraphics(SIDE,SIDE);
  aura=createGraphics(SIDE,SIDE);

  substrate.pixelDensity(1);
  strands.pixelDensity(1);
  aura.pixelDensity(1);

  signal=new Float32Array(SIDE*SIDE);

  createBackdrop();
  restart();
}

// --------------------------------------------------
// RESET
// --------------------------------------------------

function restart(){
  strands.clear();
  aura.clear();
  signal.fill(0);

  randomSeed(3651);
  noiseSeed(3651);

  solarCursor=0;
  indexMonth=0;
  moving=true;
}

// --------------------------------------------------
// BACKDROP
// --------------------------------------------------

function createBackdrop(){

  substrate.background(3,8,18);
  substrate.push();
  substrate.translate(SIDE/2,SIDE/2);
  substrate.noFill();

  for(let n=1;n<14;n++){

    const radius=42+n*(350/13);

    substrate.stroke(40,78,101,19);
    substrate.strokeWeight(.8);
    substrate.circle(0,0,2*radius);
  }

  substrate.stroke(57,112,137,13);
  substrate.strokeWeight(.6);

  for(let a=0;a<24;a++){

    let t=a*TWO_PI/24;

    substrate.line(
      36*cos(t),36*sin(t),
      425*cos(t),425*sin(t)
    );
  }

  substrate.noStroke();

  for(let k=0;k<600;k++){

    const a=random(TWO_PI);
    const r=sqrt(random())*435;

    substrate.fill(150,192,205,random(8,28));

    substrate.circle(
      cos(a)*r,
      sin(a)*r,
      random(.4,1.2)
    );
  }

  substrate.pop();
}

// --------------------------------------------------
// DATA MAPPING
// --------------------------------------------------

function pointAt(m){

  const t=constrain(m/(sun.length-1),0,1);
  const r=43+344*t;
  const a=-HALF_PI+m*TWO_PI/PER_TURN;

  return {
    x:SIDE/2+r*cos(a),
    y:SIDE/2+r*sin(a),
    a,r
  };
}

function valueTemperature(m){

  const y=Math.floor(m/12);
  const f=(m%12)/12;

  return lerp(
    temp[Math.min(y,temp.length-1)],
    temp[Math.min(y+1,temp.length-1)],
    f
  )/100;
}

function solarLevel(m){
  return constrain(pow(sun[m]/245,.82),0,1);
}

function tempColor(nasaAnomaly){

  // Approximate preindustrial-style reference.
  const warming=nasaAnomaly+0.19;

  const stops=[
    [-0.20,[42,119,210]],
    [0.30,[78,204,218]],
    [0.55,[255,214,84]],
    [0.80,[255,140,20]],
    [1.00,[255,70,18]],
    [1.15,[255,20,20]],
    [1.30,[255,0,32]],
    [1.50,[215,0,45]]
  ];

  if(warming<=stops[0][0]){
    return stops[0][1];
  }

  for(let i=1;i<stops.length;i++){

    if(warming<=stops[i][0]){

      const a=stops[i-1];
      const b=stops[i];
      const f=(warming-a[0])/(b[0]-a[0]);

      return [
        lerp(a[1][0],b[1][0],f),
        lerp(a[1][1],b[1][1],f),
        lerp(a[1][2],b[1][2],f)
      ];
    }
  }

  return stops[stops.length-1][1];
}

// --------------------------------------------------
// SLIME MOLD SENSORS
// --------------------------------------------------

function sensor(x,y){

  let ix=x|0,iy=y|0;

  if(ix<0||iy<0||ix>=SIDE||iy>=SIDE){
    return 0;
  }

  return signal[iy*SIDE+ix];
}

function deposit(x,y){

  const ix=x|0,iy=y|0;

  if(ix>=0&&iy>=0&&ix<SIDE&&iy<SIDE){

    const j=iy*SIDE+ix;

    signal[j]=min(255,signal[j]+35);
  }
}

// --------------------------------------------------
// MONTHLY GROWTH
// --------------------------------------------------

function growMonth(m){

  const p=pointAt(m);
  const prev=pointAt(max(0,m-1));

  const s=solarLevel(m);
  const t=valueTemperature(m);
  const c=tempColor(t);

  const [colorR,colorG,colorB]=c;

  const outwardX=cos(p.a);
  const outwardY=sin(p.a);

  const acrossX=-outwardY;
  const acrossY=outwardX;

  if(m>0){

    strands.stroke(colorR,colorG,colorB,24+80*s);
    strands.strokeWeight(.35+.4*s);
    strands.line(prev.x,prev.y,p.x,p.y);
  }

  aura.noStroke();

  aura.fill(colorR,colorG,colorB,2+11*s);
  aura.circle(p.x,p.y,10+22*s);

  aura.fill(colorR,colorG,colorB,3+6*s);
  aura.circle(p.x,p.y,3+7*s);

  // Agent-based Physarum-style growth.

  const agents=floor(2+19*s);

  for(let j=0;j<agents;j++){

    let x=p.x+random(-2,2);
    let y=p.y+random(-2,2);

    let a=p.a+random(-1.8,1.8)+
      (random()<.33?PI:0);

    const steps=floor(5+14*s);
    const speed=.8+.5*s;

    strands.stroke(colorR,colorG,colorB,45+120*s);
    strands.strokeWeight(random(.35,.75));

    for(let k=0;k<steps;k++){

      const d=5.5;
      const sa=.62;
      const turn=.38;

      const front=sensor(
        x+cos(a)*d,
        y+sin(a)*d
      );

      const left=sensor(
        x+cos(a-sa)*d,
        y+sin(a-sa)*d
      );

      const right=sensor(
        x+cos(a+sa)*d,
        y+sin(a+sa)*d
      );

      if(front<left&&front<right){

        a+=random()<.5?turn:-turn;

      }else if(left>right){

        a-=turn;

      }else if(right>left){

        a+=turn;

      }else if(random()<.17){

        a+=random(-.4,.4);
      }

      a+=random(-.075,.075);

      let nx=x+cos(a)*speed;
      let ny=y+sin(a)*speed;

      if(nx<12||ny<12||nx>=SIDE-12||ny>=SIDE-12){
        break;
      }

      strands.line(x,y,nx,ny);

      deposit(nx,ny);

      x=nx;
      y=ny;
    }
  }

  // Solar activity controls branching density.

  const forks=floor(1+12*s);

  for(let q=0;q<forks;q++){

    const side=random()<.5?-1:1;

    const travel=(5+22*s)*random(.45,1);
    const span=random(-7-9*s,7+9*s);

    const x0=p.x+random(-2,2);
    const y0=p.y+random(-2,2);

    const ex=x0+side*outwardX*travel+acrossX*span;
    const ey=y0+side*outwardY*travel+acrossY*span;

    const bend=random(-7,7);

    const h1x=x0+side*outwardX*travel*.3+acrossX*bend;
    const h1y=y0+side*outwardY*travel*.3+acrossY*bend;

    const h2x=ex-side*outwardX*travel*.3-acrossX*bend*.6;
    const h2y=ey-side*outwardY*travel*.3-acrossY*bend*.6;

    strands.noFill();

    strands.stroke(colorR,colorG,colorB,38+120*s);
    strands.strokeWeight(random(.35,.8));

    strands.bezier(
      x0,y0,h1x,h1y,h2x,h2y,ex,ey
    );

    if(random()<.25+.55*s){

      const midx=bezierPoint(x0,h1x,h2x,ex,.62);
      const midy=bezierPoint(y0,h1y,h2y,ey,.62);

      strands.stroke(colorR,colorG,colorB,25+85*s);
      strands.strokeWeight(.36);

      strands.bezier(
        midx,midy,
        midx+acrossX*4,midy+acrossY*4,
        ex+acrossX*7,ey+acrossY*7,
        ex+acrossX*random(4,12),
        ey+acrossY*random(4,12)
      );
    }
  }

  // Connect neighboring solar cycles.

  if(m>PER_TURN&&random()<.08+.5*s){

    const near=pointAt(
      m-PER_TURN+floor(random(-3,4))
    );

    strands.noFill();
    strands.stroke(colorR,colorG,colorB,18+72*s);
    strands.strokeWeight(.35+.35*s);

    const bx=(p.x+near.x)/2+random(-6,6);
    const by=(p.y+near.y)/2+random(-6,6);

    strands.bezier(
      p.x,p.y,bx,by,bx,by,near.x,near.y
    );
  }

  strands.noStroke();
  strands.fill(colorR,colorG,colorB,45+180*s);
  strands.circle(p.x,p.y,.65+2.5*s);

  if(s>.62&&random()<s){

    aura.fill(255,241,200,12+25*s);
    aura.circle(p.x,p.y,3+6*s);
  }
}

// --------------------------------------------------
// DRAW
// --------------------------------------------------

function draw(){

  if(moving){

    solarCursor+=monthsPerFrame;

    while(
      indexMonth<sun.length &&
      indexMonth<floor(solarCursor)
    ){
      growMonth(indexMonth++);
    }

    if(indexMonth>=sun.length){
      moving=false;
    }
  }

  background(1,5,12);

  const sf=min(width/SIDE,height/SIDE)*.96;

  push();

  translate(width/2,height/2);
  scale(sf);

  imageMode(CENTER);

  image(substrate,0,0);
  image(aura,0,0);
  image(strands,0,0);

  const m=max(0,min(indexMonth-1,sun.length-1));
  const pt=pointAt(m);
  const activity=solarLevel(m);
  const clr=tempColor(valueTemperature(m));

  noStroke();

  fill(clr[0],clr[1],clr[2],30);
  circle(pt.x-450,pt.y-450,20+18*activity);

  fill(252,246,224,220);
  circle(pt.x-450,pt.y-450,2.5+4*activity);

  textAlign(CENTER,CENTER);
  textSize(12);
  fill(136,171,182,135);
  text('1880',0,0);

  pop();

  // Historical data display.

  const idx=max(0,min(indexMonth-1,sun.length-1));

  const solarYear=FIRST_YEAR+floor(idx/12);
  const solarMonth=MONTHS[idx%12];
  const tempNow=valueTemperature(idx);

  noStroke();

  fill(236,242,244);
  textAlign(LEFT,TOP);
  textSize(17);
  textStyle(BOLD);

  text('SUNSPOT / TEMPERATURE SLIME MOLD',25,22);

  textStyle(NORMAL);
  fill(159,181,194);
  textSize(11);

  text(
    'SUNSPOT DENSITY × GLOBAL TEMPERATURE COLOR',
    25,47
  );

  fill(232,231,219);
  textSize(28);
  textAlign(RIGHT,TOP);

  text(solarMonth+' '+solarYear,width-25,19);

  fill(175,194,202);
  textSize(12);

  text(
    'Sunspots: '+sun[idx].toFixed(1)+
    '   ·   Temp: '+(tempNow>=0?'+':'')+
    tempNow.toFixed(2)+'°C',
    width-25,56
  );

  textAlign(LEFT,BOTTOM);
  fill(139,163,178);
  textSize(11);

  text(
    'SPACE pause · +/- speed · R replay · F finish · S save',
    25,height-20
  );

  fill(87,120,135,150);
  rect(25,height-12,max(0,width-50),2);

  fill(146,222,225);

  rect(
    25,height-12,
    (width-50)*(indexMonth/sun.length),
    2
  );

  if(!moving){

    textAlign(RIGHT,BOTTOM);
    fill(211,225,227);

    text(
      'COMPLETED · 1880–2026',
      width-25,height-20
    );
  }
}

// --------------------------------------------------
// KEYBOARD CONTROLS
// --------------------------------------------------

function keyPressed(){

  if(key===' '){

    moving=!moving&&indexMonth<sun.length;

    return false;
  }

  if(key==='r'||key==='R'){

    restart();

    return false;
  }

  if(key==='f'||key==='F'){

    while(indexMonth<sun.length){
      growMonth(indexMonth++);
    }

    moving=false;
    solarCursor=sun.length;

    return false;
  }

  if(key==='s'||key==='S'){

    saveCanvas('solar-thermal-physarum','png');

    return false;
  }

  if(key==='+'||key==='='){

    monthsPerFrame=min(12,monthsPerFrame+1);

    return false;
  }

  if(key==='-'){

    monthsPerFrame=max(1,monthsPerFrame-1);

    return false;
  }
}

function windowResized(){
  resizeCanvas(windowWidth,windowHeight);
}

// --------------------------------------------------
// NEON SOLAR FLARE SPIKES
// --------------------------------------------------

/*
 Neon orange: sharp lightning spikes
 Electric red: thick outer glow
 Brighter / longer: stronger X-class flares
 Press X to toggle flares.
*/

const NEON_FLARE_DATES=[
  [1978,7,11,15],
  [1982,6,6,12],
  [1984,4,24,13],
  [1989,3,6,15],
  [1989,8,16,20],
  [1989,10,19,13],
  [1991,6,1,12],
  [1991,6,4,12],
  [1997,11,6,9.4],
  [2001,4,2,20],
  [2001,4,15,14.4],
  [2003,10,28,17.2],
  [2003,11,4,28],
  [2005,9,7,17],
  [2006,12,5,9],
  [2017,9,6,9.3],
  [2024,10,3,9]
].map(([yr,mo,day,x])=>({
  yr,mo,day,x,
  at:(yr-FIRST_YEAR)*12+(mo-1)+(day-1)/31
}));

let neonGlowLayer;
let neonSpikeLayer;
let neonFlareIndex=0;
let neonEnabled=true;

function neonDrawFlare(e){

  const p=pointAt(e.at);
  const angle=p.a+0.10*sin(e.at*1.7);

  const dx=cos(angle);
  const dy=sin(angle);

  const sx=-dy;
  const sy=dx;

  const power=constrain((e.x-9)/19,0,1);

  const flareLength=max(
    24,
    min(438-p.r,45+e.x*3.3)
  );

  const kink=4+7*power;

  const path=[
    [
      p.x-6*dx,
      p.y-6*dy
    ],
    [
      p.x+.27*flareLength*dx+.5*kink*sx,
      p.y+.27*flareLength*dy+.5*kink*sy
    ],
    [
      p.x+.67*flareLength*dx-.6*kink*sx,
      p.y+.67*flareLength*dy-.6*kink*sy
    ],
    [
      p.x+flareLength*dx,
      p.y+flareLength*dy
    ]
  ];

  function trace(g,r,gChannel,b,a,w){

    g.noFill();
    g.stroke(r,gChannel,b,a);
    g.strokeWeight(w);

    for(let k=0;k<3;k++){

      g.line(...path[k],...path[k+1]);
    }
  }

  // Massive red-orange glow.

  trace(
    neonGlowLayer,
    255,0,20,35,37+10*power
  );

  trace(
    neonGlowLayer,
    255,45,0,65,21+7*power
  );

  trace(
    neonGlowLayer,
    255,102,0,110,11+4*power
  );

  // Sharply defined neon orange spike.

  trace(
    neonSpikeLayer,
    255,23,5,255,7+3*power
  );

  trace(
    neonSpikeLayer,
    255,112,0,255,5+power
  );

  // Bright center.

  trace(
    neonSpikeLayer,
    255,230,54,255,1.7+power
  );

  // Lightning forks.

  for(const flareSign of [-1,1]){

    const a=angle+flareSign*(.46+.07*power);

    const ex=
      path[2][0]+
      cos(a)*flareLength*(.32+.12*power);

    const ey=
      path[2][1]+
      sin(a)*flareLength*(.32+.12*power);

    neonGlowLayer.stroke(255,24,0,85);
    neonGlowLayer.strokeWeight(15);

    neonGlowLayer.line(
      ...path[2],ex,ey
    );

    neonSpikeLayer.stroke(255,67,0,255);
    neonSpikeLayer.strokeWeight(5);

    neonSpikeLayer.line(
      ...path[2],ex,ey
    );

    neonSpikeLayer.stroke(255,209,35,255);
    neonSpikeLayer.strokeWeight(1.3);

    neonSpikeLayer.line(
      ...path[2],ex,ey
    );
  }

  // Red shock halo at flare origin.

  neonGlowLayer.noStroke();

  neonGlowLayer.fill(255,0,16,55);

  neonGlowLayer.circle(
    p.x,p.y,42+26*power
  );

  neonGlowLayer.fill(255,94,0,125);

  neonGlowLayer.circle(
    p.x,p.y,17+10*power
  );

  // Intense orange core.

  neonSpikeLayer.noStroke();

  neonSpikeLayer.fill(255,145,0);

  neonSpikeLayer.circle(
    p.x,p.y,8+4*power
  );

  neonSpikeLayer.fill(255,239,65);

  neonSpikeLayer.circle(
    p.x,p.y,3.5+2*power
  );
}

// --------------------------------------------------
// ATTACH FLARES TO EXISTING SIMULATION
// --------------------------------------------------

const neonOriginalSetup=setup;

setup=function(){

  neonOriginalSetup();

  neonGlowLayer=createGraphics(SIDE,SIDE);
  neonSpikeLayer=createGraphics(SIDE,SIDE);

  neonGlowLayer.pixelDensity(1);
  neonSpikeLayer.pixelDensity(1);

  neonFlareIndex=0;
};

const neonOriginalGrowth=growMonth;

growMonth=function(m){

  neonOriginalGrowth(m);

  while(
    neonFlareIndex<NEON_FLARE_DATES.length &&
    NEON_FLARE_DATES[neonFlareIndex].at<m+1
  ){

    neonDrawFlare(
      NEON_FLARE_DATES[neonFlareIndex++]
    );
  }
};

const neonOriginalRestart=restart;

restart=function(){

  neonOriginalRestart();

  neonFlareIndex=0;

  if(neonGlowLayer){

    neonGlowLayer.clear();
    neonSpikeLayer.clear();
  }
};

const neonOriginalDraw=draw;

draw=function(){

  neonOriginalDraw();

  if(!neonEnabled||!neonGlowLayer){
    return;
  }

  const sf=min(width/SIDE,height/SIDE)*.96;

  push();

  translate(width/2,height/2);
  scale(sf);

  imageMode(CENTER);

  image(neonGlowLayer,0,0);
  image(neonSpikeLayer,0,0);

  pop();
};

const neonOriginalKeyPressed=keyPressed;

keyPressed=function(){

  if(key==='x'||key==='X'){

    neonEnabled=!neonEnabled;

    return false;
  }

  return neonOriginalKeyPressed();
};
