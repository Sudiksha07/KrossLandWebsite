export type CarrierLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  wide?: boolean;
};

const companies = "/images/companies";

export const carrierLogos: CarrierLogo[] = [
  {
    name: "MSC",
    src: `${companies}/msc.png`,
    width: 1200,
    height: 1061,
  },
  {
    name: "Maersk",
    src: `${companies}/maersk.png`,
    width: 1600,
    height: 1000,
  },
  {
    name: "CMA CGM",
    src: `${companies}/cmacgm.png`,
    width: 800,
    height: 751,
  },
  {
    name: "ONE",
    src: `${companies}/ocean.png`,
    width: 840,
    height: 327,
    wide: true,
  },
  {
    name: "Hapag-Lloyd",
    src: `${companies}/hapag.png`,
    width: 2400,
    height: 2400,
  },
  {
    name: "COSCO",
    src: `${companies}/cosco.png`,
    width: 1000,
    height: 500,
    wide: true,
  },
  {
    name: "Evergreen",
    src: `${companies}/evergreen.png`,
    width: 800,
    height: 568,
  },
  {
    name: "Yang Ming",
    src: `${companies}/yangming.png`,
    width: 500,
    height: 300,
    wide: true,
  },
  {
    name: "PIL",
    src: `${companies}/pil.png`,
    width: 664,
    height: 664,
  },
  {
    name: "ZIM",
    src: `${companies}/zim.png`,
    width: 320,
    height: 320,
  },
  {
    name: "OOCL",
    src: `${companies}/oocl.svg`,
    width: 96,
    height: 40,
  },
];
