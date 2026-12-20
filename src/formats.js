export const DPI = 300;
export const mmToPixels = mm => Math.round(mm / 25.4 * DPI);

export const presets = [
  {
    id: 'in', name: 'India passport · 35 × 45 mm', mm: [35, 45], head: [0.80, 0.85], free: true,
    digital: { pixels: [630, 810], maxKB: 250 },
    notice: 'For Passport Seva workflows that ask you to upload. Take the photo against a white background; do not retouch it. Some offices take your photo in person.',
    guide: 'https://mportal.passportindia.gov.in/pdf/Guidelines_for_ICAO_Compliant_Photographs_for_Passport_Applications.pdf',
  },
  {
    id: 'oci', name: 'India OCI · 51 × 51 mm', mm: [51, 51], head: [0.80, 0.85],
    digital: { pixels: [600, 600], maxKB: 200 }, backgrounds: ['cream', 'blue'],
    notice: 'Use a plain light-coloured background, not white. Check your mission’s OCI photo and upload rules.',
    guide: 'https://www.eoiparis.gov.in/page/OCI_Services_Guidelines/',
  },
  {
    id: 'in-evisa', name: 'India e-Visa · online', head: [0.65, 0.75],
    digital: { pixels: [600, 600], minKB: 10, maxKB: 1000 },
    notice: 'For the e-Visa portal, not Passport Seva or OCI. Take a square, full-face photo against a plain white background.',
    guide: 'https://www.indianvisaonline.gov.in/evisa/',
  },
  {
    id: 'us', name: 'US visa digital / passport print', mm: [50.8, 50.8], head: [0.50, 0.69], headCenter: 0.42, free: true,
    digital: { pixels: [600, 600], minKB: 54, maxKB: 240 },
    notice: 'Use a plain white or off-white background and no retouching. For US passport renewal online, upload your original photo to the government portal instead.',
    guide: 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html',
  },
  {
    id: 'uk', name: 'UK passport · original JPG / 35 × 45 mm print', mm: [35, 45], head: [29 / 45, 34 / 45],
    digital: { minPixels: [600, 750], minKB: 50, maxKB: 10000 },
    notice: 'Online: use an unedited photo of your head, shoulders and upper body, at least 600 × 750 px and 50 KB–10 MB. Save Original JPG keeps it unchanged. The preview crop is for print only.',
    guide: 'https://www.gov.uk/photos-for-passports',
  },
  {
    id: 'eu', name: 'Schengen visa · 35 × 45 mm print', mm: [35, 45], head: [0.70, 0.80],
    notice: 'Print layout only. There is no single digital upload size for all Schengen applications; follow your consulate’s instructions.',
    guide: 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en',
  },
  {
    id: 'ca', name: 'Canada passport · studio required', mm: [50, 70], head: [31 / 70, 36 / 70], print: false,
    notice: 'Reference only. Canada requires a commercial photographer or studio for passport photos and does not accept home prints or altered digital files.',
    guide: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html',
  },
  {
    id: 'au', name: 'Australia passport · 35 × 45 mm print', mm: [35, 45], head: [32 / 45, 36 / 45],
    notice: 'Print layout only. Use unretouched photos on glossy paper of at least 200 gsm. For online renewal, get a photo code from your photo provider.',
    guide: 'https://www.passports.gov.au/PhotoGuidelines',
  },
  {
    id: 'cn', name: 'China visa · online', head: [28 / 48, 33 / 48], headCenter: 0.41,
    digital: { pixels: [354, 472], minKB: 40, maxKB: 120 }, backgrounds: ['white', 'cream'],
    notice: 'Use a white or near-white background. At 354 × 472 px, check the centre’s eye position and face width diagram; the on-screen head-height lines are only a guide.',
    guide: 'https://bio.visaforchina.cn/KUL3_EN/upload/20231123/4b89d0c364d44f778f85d6fd76d93475.pdf',
  },
  {
    id: 'cn-print', name: 'China visa · 33 × 48 mm print', mm: [33, 48], head: [28 / 48, 33 / 48], headCenter: 0.40, backgrounds: ['white', 'cream'],
    notice: 'Print layout only. Use a near-white background and leave 3–5 mm between the crown and the top edge.',
    guide: 'https://bio.visaforchina.cn/KUL3_EN/upload/20231123/4b89d0c364d44f778f85d6fd76d93475.pdf',
  },
  {
    id: 'in-visa', name: 'India visa (regular) · online', head: [0.50, 0.69], backgrounds: ['white'],
    digital: { pixels: [600, 600], minKB: 10, maxKB: 300 },
    notice: 'For the regular India visa application, not e-Visa. Upload a square JPEG of 10–300 KB showing the full head against a plain white or light background, without borders.',
    guide: 'https://indianvisaonline.gov.in/visa/instruction.html',
  },
  {
    id: 'sg', name: 'Singapore ICA · 400 × 514 px', head: [0.65, 0.75], backgrounds: ['white'],
    digital: { pixels: [400, 514], maxKB: 8000 },
    notice: 'ICA e-Services ask for 400 × 514 pixels. Resize only; do not alter your features or use filters. Check ICA’s Dos and Don’ts for framing, since the on-screen head lines are only a guide.',
    guide: 'https://www.ica.gov.sg/photo-guidelines',
  },
  {
    id: 'nz', name: 'New Zealand passport · online 3:4', head: [0.60, 0.72],
    digital: { pixels: [1200, 1600], minKB: 250, maxKB: 5000 },
    notice: 'Crop only: New Zealand rejects filtered or altered photos, selfies and scans of prints. Leave a clear gap around the head and include shoulders, then test the file in the official online photo checker.',
    guide: 'https://passports.govt.nz/passport-photos/check-your-photo-meets-the-technical-requirements',
  },
  {
    id: 'ibps', name: 'IBPS / bank exam · 200 × 230 px', head: [0.60, 0.72], backgrounds: ['white'],
    digital: { pixels: [200, 230], minKB: 20, maxKB: 50 },
    notice: 'IBPS prefers 200 × 230 pixels and requires 20–50 KB, in colour against a light, preferably white, background. Your notification may also ask for a live photo, signature and thumb impression.',
    guide: 'https://www.ibps.in/',
  },
  {
    id: 'upsc', name: 'UPSC · 20–300 KB JPG', head: [0.70, 0.80], backgrounds: ['white'],
    digital: { pixels: [600, 600], minKB: 20, maxKB: 300 },
    notice: 'UPSC accepts JPG files of 20–300 KB between 350 × 350 and 1000 × 1000 pixels, with the face filling about ¾ of the photo on a white background. UPSC also wants your name and the photo date on the photograph: take the picture with them shown at the bottom.',
    guide: 'https://www.upsc.gov.in/sites/default/files/FAQ-Examination-engl-090724.pdf',
  },
  {
    id: 'neet', name: 'NEET (UG) · 10–200 KB JPG', mm: [35, 45], head: [0.75, 0.85], backgrounds: ['white'],
    digital: { minKB: 10, maxKB: 200 },
    notice: 'NTA asks for a recent passport-size photo, JPG/JPEG of 10–200 KB, white background, with the face (ears visible, no mask) filling about 80% of the image. Check the current Information Bulletin for the photo date rule.',
    guide: 'https://neet.nta.nic.in/document/information-bulletin-english/',
  },
  {
    id: 'jee', name: 'JEE (Main) · 10–300 KB JPG', mm: [35, 45], head: [0.75, 0.85], backgrounds: ['white'],
    digital: { minKB: 10, maxKB: 300 },
    notice: 'NTA asks for a recent colour passport-size photo, JPG/JPEG of 10–300 KB, white background, with 80% face and ears visible and no mask. Limits can change each session; check your Information Bulletin.',
    guide: 'https://jeemain.nta.nic.in/',
  },
  {
    id: 'pan', name: 'PAN card (Protean) · 2.5 × 3.5 cm', mm: [25, 35], head: [0.65, 0.75], backgrounds: ['white'],
    digital: { pixels: [197, 276], maxKB: 20 },
    notice: 'Protean’s online PAN instructions ask for a colour JPEG of 3.5 × 2.5 cm at 200 DPI (about 197 × 276 pixels), 20 KB at most. UTIITSL applications use different sizes.',
    guide: 'https://tin.tin.nsdl.com/pan/InstructionDSC.html',
  },
  {
    id: 'custom', name: 'Custom dimensions', mm: [35, 45], head: [0.65, 0.75],
    digital: {}, backgrounds: ['white', 'cream', 'blue'],
  },
];

export const printDimensions = preset => preset.mm?.map(mmToPixels);
export const digitalDimensions = preset => !preset.digital || preset.digital.minPixels
  ? undefined
  : preset.digital.pixels ?? printDimensions(preset);
export const previewDimensions = preset => digitalDimensions(preset) ?? printDimensions(preset);

export const sheets = {
  '4x6': { mm: [101.6, 152.4], pixels: [1200, 1800] },
  a4: { mm: [210, 297], pixels: [2480, 3508] },
};

export const targetHead = preset => (preset.head[0] + preset.head[1]) / 2;
export const headCenter = preset => preset.headCenter ?? 0.48;

export function layoutSheet(page, photo, gap = 30, margin = 36) {
  const [width, height] = page;
  const options = [photo, [photo[1], photo[0]]].map(([w, h], index) => {
    const cols = Math.max(0, Math.floor((width - 2 * margin + gap) / (w + gap)));
    const rows = Math.max(0, Math.floor((height - 2 * margin + gap) / (h + gap)));
    return { w, h, cols, rows, rotated: Boolean(index), count: cols * rows };
  });
  const result = options[1].count > options[0].count ? options[1] : options[0];
  const { w, h, cols, rows } = result;
  return {
    ...result,
    left: (width - cols * w - (cols - 1) * gap) / 2,
    top: (height - rows * h - (rows - 1) * gap) / 2,
    gap,
  };
}
