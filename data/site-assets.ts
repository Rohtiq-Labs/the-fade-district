const IMG = "/assets/images";

export const siteImages = {
  heroPoster: `${IMG}/640441152_18573784408048854_8992546378528980990_n.jpg`,
  about: `${IMG}/368267610_18384126637000879_6345942264385467438_n.jpg`,
  booking: `${IMG}/591169731_18550862161000879_7630604674736684375_n.jpg`,
  team: [
    {
      src: `${IMG}/652666586_18575252590000879_6558559533144861815_n.jpg`,
      alt: "Darius Mills cutting a client's hair",
    },
    {
      src: `${IMG}/550152253_18532571641000879_2085023632413214291_n.jpg`,
      alt: "Jordan Reyes performing a straight razor shave",
    },
    {
      src: `${IMG}/710597906_18596869129000879_1089297391353164432_n.jpg`,
      alt: "Marcus Cole sculpting a client's beard",
    },
  ],
  services: [
    {
      src: `${IMG}/673114315_26594043113539858_3930019221289393169_n.jpg`,
      alt: "Precision signature fade haircut",
    },
    {
      src: `${IMG}/688500674_18589766821000879_7087033615375828668_n.jpg`,
      alt: "Classic cut and style in the chair",
    },
    {
      src: `${IMG}/710597906_18596869129000879_1089297391353164432_n.jpg`,
      alt: "Beard sculpting and grooming",
    },
    {
      src: `${IMG}/550152253_18532571641000879_2085023632413214291_n.jpg`,
      alt: "Straight razor shave service",
    },
    {
      src: `${IMG}/620976777_18559232497000879_7365723668259382905_n.jpg`,
      alt: "Full cut and beard combo session",
    },
    {
      src: `${IMG}/558836310_18535858702000879_1950953079946239125_n.jpg`,
      alt: "Fresh fade haircut result",
    },
  ],
  gallery: [
    {
      src: `${IMG}/640441152_18573784408048854_8992546378528980990_n.jpg`,
      alt: "Barbershop interior with Belmont chairs",
      tall: true,
    },
    {
      src: `${IMG}/645796193_18572880673000879_2981102456508535610_n.jpg`,
      alt: "The Fade District shop floor and stations",
      tall: false,
    },
    {
      src: `${IMG}/639887575_18571501075000879_8806140123162301950_n.jpg`,
      alt: "Barbers working with an ocean view",
      tall: true,
    },
    {
      src: `${IMG}/671743670_18585307096000879_1552983068189744951_n.jpg`,
      alt: "The Fade District barber team",
      tall: false,
    },
    {
      src: `${IMG}/707912704_18595905703000879_8333861623460964562_n.jpg`,
      alt: "Exterior barbershop signage at night",
      tall: false,
    },
    {
      src: `${IMG}/559813170_18536543023000879_6293136227033064222_n.jpg`,
      alt: "Premium barber chairs by the window",
      tall: false,
    },
    {
      src: `${IMG}/707774977_18595008088000879_1030696058764356793_n.jpg`,
      alt: "Award-winning barbershop team celebration",
      tall: true,
    },
    {
      src: `${IMG}/707490996_18594961918000879_9171900227954021215_n.jpg`,
      alt: "Team receiving Best Barber award",
      tall: false,
    },
    {
      src: `${IMG}/612661848_18556258492000879_436664103378832557_n.webp`,
      alt: "Barbershop craftsmanship in action",
      tall: false,
    },
  ],
} as const;
