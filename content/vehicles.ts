/**
 * Sample vehicle list for design E's make and model lookup. The live quote app
 * loads these from its vehicle database; this local copy only needs enough to
 * show the autocomplete working. Model names follow the live app's format.
 */
export const VEHICLE_MODELS: Record<string, string[]> = {
  Toyota: [
    "86 ZN6 Coupe 2dr Man 6sp 2.0i",
    "Alphard AGH30W Wagon 7st 5dr CVT 2.5i",
    "Aqua NHP10 Hybrid Hatchback 5dr CVT 1.5i",
    "C-HR NGX10R Wagon 5dr CVT 1.2T",
    "Camry AXVH71R Hybrid SX Sedan 4dr CVT 2.5i",
    "Corolla ZRE182R GX Hatchback 5dr CVT 1.8i",
    "Highlander GSU55R GXL Wagon 7st 5dr Spts Auto 8sp 4x4 3.5i",
    "Hilux GUN126R SR5 Cab Chassis Double Cab 4dr Spts Auto 6sp 4x4 2.8DT",
    "Hiace KDH201R Van LWB 4dr Auto 4sp 3.0DT",
    "Land Cruiser Prado GDJ150R GXL Wagon 7st 5dr Spts Auto 6sp 4x4 2.8DT",
    "RAV4 AXAH54R Hybrid GXL Wagon 5dr eCVT AWD 2.5i",
    "Yaris NHP130R Hybrid ZR Hatchback 5dr CVT 1.5i",
  ],
  Mazda: [
    "CX-3 DK2W7A Maxx Wagon 5dr Spts Auto 6sp 2.0i",
    "CX-5 KF2W7A GSX Wagon 5dr Spts Auto 6sp 2.0i",
    "CX-9 TC Touring Wagon 7st 5dr Spts Auto 6sp AWD 2.5T",
    "Mazda2 DJ2HAA Genki Hatchback 5dr Spts Auto 6sp 1.5i",
    "Mazda3 BP2HLA G20 Evolve Hatchback 5dr Spts Auto 6sp 2.0i",
    "Mazda6 GL1031 Sport Sedan 4dr Spts Auto 6sp 2.5i",
    "MX-5 ND Roadster 2dr Man 6sp 2.0i",
    "BT-50 TF GT Utility Dual Cab 4dr Spts Auto 6sp 4x4 3.0DT",
  ],
  Ford: [
    "Escape ZH Titanium Wagon 5dr Spts Auto 8sp AWD 2.0T",
    "Everest UA Trend Wagon 7st 5dr Spts Auto 10sp 4x4 2.0DTT",
    "Fiesta WT Zetec Hatchback 5dr Man 5sp 1.6i",
    "Focus SA Trend Hatchback 5dr Spts Auto 8sp 1.5T",
    "Mustang FN GT Fastback 2dr Spts Auto 10sp 5.0i",
    "Ranger PX XLT Utility Double Cab 4dr Spts Auto 6sp 4x4 3.2DT",
    "Transit Custom VN 340S Van SWB 4dr Man 6sp 2.0DT",
  ],
  Honda: [
    "Accord CV Hybrid VTi-LX Sedan 4dr eCVT 2.0i",
    "Civic FK MY17 VTi-S Hatchback 5dr CVT 1.8i",
    "CR-V RW VTi-S Wagon 5dr CVT 1.5T",
    "Fit GK3 Hatchback 5dr CVT 1.3i",
    "HR-V RU VTi Wagon 5dr CVT 1.8i",
    "Jazz GK MY18 VTi Hatchback 5dr CVT 1.5i",
    "Odyssey RC VTi Wagon 8st 5dr CVT 2.4i",
  ],
  Nissan: [
    "Leaf ZE1 Hatchback 5dr Auto 1sp 110kW",
    "Navara D23 ST Utility Dual Cab 4dr Spts Auto 7sp 4x4 2.3DTT",
    "Note E12 Hatchback 5dr CVT 1.2i",
    "Qashqai J11 ST Wagon 5dr CVT 2.0i",
    "Skyline V37 Hybrid Sedan 4dr Auto 7sp 3.5i",
    "Tiida C11 Hatchback 5dr Auto 4sp 1.5i",
    "X-Trail T32 ST Wagon 5dr CVT 2WD 2.5i",
  ],
  Mitsubishi: [
    "ASX XD LS Wagon 5dr CVT 2.0i",
    "Eclipse Cross YB ES Wagon 5dr CVT 1.5T",
    "Outlander ZM PHEV ES Wagon 5dr Auto 1sp AWD 2.4i",
    "Pajero Sport QF GLS Wagon 7st 5dr Spts Auto 8sp 4x4 2.4DT",
    "Triton MR GLS Utility Double Cab 4dr Spts Auto 6sp 4x4 2.4DT",
  ],
  Suzuki: [
    "Baleno EW GL Hatchback 5dr Auto 4sp 1.4i",
    "Jimny GJ Hardtop 3dr Auto 4sp 4x4 1.5i",
    "Swift AZ GL Navigator Hatchback 5dr CVT 1.2i",
    "Vitara LY JLX Wagon 5dr Spts Auto 6sp 1.6i",
  ],
  Hyundai: [
    "i30 PD Active Hatchback 5dr Spts Auto 6sp 2.0i",
    "Kona OS Active Wagon 5dr Spts Auto 6sp 2WD 2.0i",
    "Santa Fe TM Elite Wagon 7st 5dr Spts Auto 8sp AWD 2.2DT",
    "Tucson TL Active X Wagon 5dr Spts Auto 6sp 2WD 2.0i",
  ],
  Kia: [
    "Cerato BD S Hatchback 5dr Spts Auto 6sp 2.0i",
    "Picanto JA S Hatchback 5dr Auto 4sp 1.25i",
    "Sorento MQ4 Sport Wagon 7st 5dr Spts Auto 8sp AWD 2.2DT",
    "Sportage NQ5 S Wagon 5dr Spts Auto 6sp 2WD 2.0i",
  ],
  Volkswagen: [
    "Amarok 2H TDI420 Highline Utility Dual Cab 4dr Auto 8sp 4MOTION 2.0DTT",
    "Golf 7.5 110TSI Comfortline Hatchback 5dr DSG 7sp 1.4T",
    "Polo AW 85TSI Comfortline Hatchback 5dr DSG 7sp 1.0T",
    "Tiguan 5N 110TSI Comfortline Wagon 5dr DSG 6sp 2WD 1.4T",
  ],
  Subaru: [
    "Forester S5 2.5i-S Wagon 5dr CVT AWD 2.5i",
    "Impreza G5 2.0i-L Hatchback 5dr CVT AWD 2.0i",
    "Legacy B4 BM Sedan 4dr CVT AWD 2.5i",
    "Outback BT Touring Wagon 5dr CVT AWD 2.5i",
    "XV GT 2.0i-S Hatchback 5dr CVT AWD 2.0i",
  ],
  Tesla: ["Model 3 Standard Range Plus Sedan 4dr Auto 1sp RWD", "Model S Long Range Hatchback 5dr Auto 1sp AWD", "Model Y Long Range Wagon 5dr Auto 1sp AWD"],
  BMW: [
    "1 Series F40 118i Hatchback 5dr Steptronic 7sp 1.5T",
    "3 Series G20 320i Sedan 4dr Spts Auto 8sp 2.0T",
    "X3 G01 xDrive20d Wagon 5dr Spts Auto 8sp 4x4 2.0DT",
    "X5 G05 xDrive30d Wagon 5dr Spts Auto 8sp 4x4 3.0DT",
  ],
};

export const VEHICLE_MAKES = Object.keys(VEHICLE_MODELS).sort();

/** The live app's body types. */
export const BODY_TYPES = [
  "Cab Chassis",
  "Convertible",
  "Coupe",
  "Hatchback",
  "Light Truck",
  "People Mover",
  "Sedan",
  "SUV",
  "Utility",
  "Van",
  "Wagon",
];
