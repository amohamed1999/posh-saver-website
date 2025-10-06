import { StaticImageData } from "next/image";
import ZeroGold from "../public/assets/images/gold-numbers/0.png";
import OneGold from "../public/assets/images/gold-numbers/1.png";
import TwoGold from "../public/assets/images/gold-numbers/2.png";
import ThreeGold from "../public/assets/images/gold-numbers/3.png";
import FourGold from "../public/assets/images/gold-numbers/4.png";
import FiveGold from "../public/assets/images/gold-numbers/5.png";
import SixGold from "../public/assets/images/gold-numbers/6.png";
import SevenGold from "../public/assets/images/gold-numbers/7.png";
import EightGold from "../public/assets/images/gold-numbers/8.png";
import NineGold from "../public/assets/images/gold-numbers/9.png";
import slashGold from "../public/assets/images/gold-numbers/slash.png";
import dashGold from "../public/assets/images/gold-numbers/dash.png";
import apostrophGold from "../public/assets/images/gold-numbers/apostroph.png";
import dotGold from "../public/assets/images/gold-numbers/dot.png";
import aGold from "../public/assets/images/gold-numbers/a.png";
import bGold from "../public/assets/images/gold-numbers/b.png";
import cGold from "../public/assets/images/gold-numbers/c.png";
import dGold from "../public/assets/images/gold-numbers/d.png";
import eGold from "../public/assets/images/gold-numbers/e.png";
import fGold from "../public/assets/images/gold-numbers/f.png";
import gGold from "../public/assets/images/gold-numbers/g.png";
import hGold from "../public/assets/images/gold-numbers/h.png";
import iGold from "../public/assets/images/gold-numbers/i.png";
import jGold from "../public/assets/images/gold-numbers/j.png";
import kGold from "../public/assets/images/gold-numbers/k.png";
import lGold from "../public/assets/images/gold-numbers/l.png";
import mGold from "../public/assets/images/gold-numbers/m.png";
import nGold from "../public/assets/images/gold-numbers/n.png";
import oGold from "../public/assets/images/gold-numbers/o.png";
import pGold from "../public/assets/images/gold-numbers/p.png";
import qGold from "../public/assets/images/gold-numbers/q.png";
import rGold from "../public/assets/images/gold-numbers/r.png";
import sGold from "../public/assets/images/gold-numbers/s.png";
import tGold from "../public/assets/images/gold-numbers/t.png";
import uGold from "../public/assets/images/gold-numbers/u.png";
import vGold from "../public/assets/images/gold-numbers/v.png";
import wGold from "../public/assets/images/gold-numbers/w.png";
import xGold from "../public/assets/images/gold-numbers/x.png";
import yGold from "../public/assets/images/gold-numbers/y.png";
import zGold from "../public/assets/images/gold-numbers/z.png";

import ZeroSilver from "../public/assets/images/silver-numbers/0.png";
import OneSilver from "../public/assets/images/silver-numbers/1.png";
import TwoSilver from "../public/assets/images/silver-numbers/2.png";
import ThreeSilver from "../public/assets/images/silver-numbers/3.png";
import FourSilver from "../public/assets/images/silver-numbers/4.png";
import FiveSilver from "../public/assets/images/silver-numbers/5.png";
import SixSilver from "../public/assets/images/silver-numbers/6.png";
import SevenSilver from "../public/assets/images/silver-numbers/7.png";
import EightSilver from "../public/assets/images/silver-numbers/8.png";
import NineSilver from "../public/assets/images/silver-numbers/9.png";
import slashSilver from "../public/assets/images/silver-numbers/slash.png";
import dashSilver from "../public/assets/images/silver-numbers/dash.png";
import apostrophSilver from "../public/assets/images/silver-numbers/apostroph.png";
import dotSilver from "../public/assets/images/silver-numbers/dot.png";
import aSilver from "../public/assets/images/silver-numbers/a.png";
import bSilver from "../public/assets/images/silver-numbers/b.png";
import cSilver from "../public/assets/images/silver-numbers/c.png";
import dSilver from "../public/assets/images/silver-numbers/d.png";
import eSilver from "../public/assets/images/silver-numbers/e.png";
import fSilver from "../public/assets/images/silver-numbers/f.png";
import gSilver from "../public/assets/images/silver-numbers/g.png";
import hSilver from "../public/assets/images/silver-numbers/h.png";
import iSilver from "../public/assets/images/silver-numbers/i.png";
import jSilver from "../public/assets/images/silver-numbers/j.png";
import kSilver from "../public/assets/images/silver-numbers/k.png";
import lSilver from "../public/assets/images/silver-numbers/l.png";
import mSilver from "../public/assets/images/silver-numbers/m.png";
import nSilver from "../public/assets/images/silver-numbers/n.png";
import oSilver from "../public/assets/images/silver-numbers/o.png";
import pSilver from "../public/assets/images/silver-numbers/p.png";
import qSilver from "../public/assets/images/silver-numbers/q.png";
import rSilver from "../public/assets/images/silver-numbers/r.png";
import sSilver from "../public/assets/images/silver-numbers/s.png";
import tSilver from "../public/assets/images/silver-numbers/t.png";
import uSilver from "../public/assets/images/silver-numbers/u.png";
import vSilver from "../public/assets/images/silver-numbers/v.png";
import wSilver from "../public/assets/images/silver-numbers/w.png";
import xSilver from "../public/assets/images/silver-numbers/x.png";
import ySilver from "../public/assets/images/silver-numbers/y.png";
import zSilver from "../public/assets/images/silver-numbers/z.png";

import { Membership } from "@/actions/Memberships/memberships";
const CARD_LETTERS: Record<
  Membership["letters_type"],
  Record<string, StaticImageData>
> = {
  gold: {
    "0": ZeroGold,
    "1": OneGold,
    "2": TwoGold,
    "3": ThreeGold,
    "4": FourGold,
    "5": FiveGold,
    "6": SixGold,
    "7": SevenGold,
    "8": EightGold,
    "9": NineGold,
    "/": slashGold,
    "-": dashGold,
    "'": apostrophGold,
    ".": dotGold,
    a: aGold,
    b: bGold,
    c: cGold,
    d: dGold,
    e: eGold,
    f: fGold,
    g: gGold,
    h: hGold,
    i: iGold,
    j: jGold,
    k: kGold,
    l: lGold,
    m: mGold,
    n: nGold,
    o: oGold,
    p: pGold,
    q: qGold,
    r: rGold,
    s: sGold,
    t: tGold,
    u: uGold,
    v: vGold,
    w: wGold,
    x: xGold,
    y: yGold,
    z: zGold,
  },
  silver: {
    "0": ZeroSilver,
    "1": OneSilver,
    "2": TwoSilver,
    "3": ThreeSilver,
    "4": FourSilver,
    "5": FiveSilver,
    "6": SixSilver,
    "7": SevenSilver,
    "8": EightSilver,
    "9": NineSilver,
    "/": slashSilver,
    "-": dashSilver,
    "'": apostrophSilver,
    ".": dotSilver,
    a: aSilver,
    b: bSilver,
    c: cSilver,
    d: dSilver,
    e: eSilver,
    f: fSilver,
    g: gSilver,
    h: hSilver,
    i: iSilver,
    j: jSilver,
    k: kSilver,
    l: lSilver,
    m: mSilver,
    n: nSilver,
    o: oSilver,
    p: pSilver,
    q: qSilver,
    r: rSilver,
    s: sSilver,
    t: tSilver,
    u: uSilver,
    v: vSilver,
    w: wSilver,
    x: xSilver,
    y: ySilver,
    z: zSilver,
  },
};

export default CARD_LETTERS;
