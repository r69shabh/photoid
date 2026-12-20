export const homeFaq = [
  ['What passport and visa photo sizes can I make?', 'Digital JPGs and print layouts have different requirements. The editor shows the supported downloads and official guidance when you choose a format. For online UK passport applications it can save an eligible original JPG unchanged. PhotoID does not produce Canadian passport photos. Free India passport and US crop exports are watermarked; Pro removes the watermark from supported exports.'],
  ['Where does my photo go?', 'Nowhere. Your browser handles the photo, camera, crop, background and exports. Automatic framing and background removal download models, not your image. Gumroad only receives the key when you activate Pro.'],
  ['Will my application accept the photo?', 'PhotoID does not certify eligibility. Check the official requirements beside your format before editing, printing or buying. Some applications only accept originals or studio photos. Do not submit a watermarked preview or use a custom crop to bypass those requirements.'],
  ['How do I print at the right size?', 'Pick the paper size in PhotoID and in your print dialog, then choose Actual size or 100%. Turn off “Fit to page.” Measure one cut rectangle before printing further copies.'],
  ['How do I unlock Pro?', 'Buy once on Gumroad. Paste the license key from your receipt above; activation is stored in this browser. On a new browser or after clearing site data, enter the same key again.'],
];

const usPassport = 'https://travel.state.gov/en/passports/apply/help/photos.html';
const ukPrint = 'https://www.gov.uk/photos-for-passports/photo-requirements';

export const guides = [
  {
    slug: 'us-passport-photo-2x2',
    preset: 'us',
    label: 'US passport photo · 2 × 2 in',
    title: 'US Passport Photo 2×2: Size, Print & Online Renewal',
    description: 'Check US passport photo dimensions, head size and paper rules. Lay out a 2×2-inch print or learn when to upload your unedited original.',
    facts: [
      ['Paper application', '2 × 2 inches (51 × 51 mm, rounded). Measure 1 to 1⅜ inches (25–35 mm) from the bottom of the chin to the top of the head.'],
      ['Original photo', 'Use a recent color photo (last six months) on a plain white or off-white background. Face the camera, keep both eyes open and remove glasses unless an exception applies. Do not retouch or replace the background.'],
      ['Online passport renewal', 'Upload your original, unedited photo to the State Department’s renewal application, not the PhotoID crop. The government’s application can reposition or crop it.'],
    ],
    steps: [
      'For a paper application, start with an unaltered photo already taken against the correct background. Open the US preset and check framing with the crown and chin guides.',
      'Keep the original background. For print layout, choose 4 × 6 in and download a Print JPG or PDF. The free US export is watermarked; do not submit a watermarked copy.',
      'Print at Actual size (100%) on matte or glossy photo-quality paper. Measure the cut photo and head before submitting.',
    ],
    faq: [
      ['Is a 600 × 600 pixel JPG a US passport photo?', 'PhotoID’s US digital crop is 600 × 600 pixels, the minimum pixel size in the State Department’s US visa digital-image guidance. It is not the correct upload workflow for US passport renewal online; use your original there.'],
      ['Can I print a 2×2 passport photo on 4×6 paper?', 'Yes, the paper is the carrier sheet. Print at 100% without Fit to page, then cut and measure a 2 × 2 inch square.'],
    ],
    sources: [
      ['US Department of State: paper passport photos', usPassport],
      ['US Department of State: online renewal uploads', 'https://travel.state.gov/en/passports/renew-replace/online/upload-digital-photo.html'],
      ['US Department of State: visa digital image requirements', 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html'],
    ],
  },
  {
    slug: 'uk-passport-photo-size',
    preset: 'uk',
    label: 'UK passport photo · digital or 35 × 45 mm',
    title: 'UK Passport Photo Size: Digital Pixels & 35×45 mm Print',
    description: 'Compare UK passport photo sizes: an unedited digital photo of at least 600×750 pixels online, or a 35×45 mm photo for paper applications.',
    facts: [
      ['Digital application', 'At least 600 × 750 pixels and 50 KB to 10 MB. Use an unaltered photo against a plain light-coloured background. If you take it yourself, include your head, shoulders and upper body so the application can crop it.'],
      ['Paper application', 'Two identical 35 × 45 mm photos. Crown to chin must be 29–34 mm, against plain cream or light grey. Use borderless white photographic paper and professional-standard printing.'],
      ['Pose and lighting', 'Look straight at the camera with a neutral expression, mouth closed and eyes visible. Retake the photo if there are shadows or the background is unsuitable.'],
    ],
    steps: [
      'For an online application, open the UK preset and choose Save Original JPG if starting with an eligible JPG. This saves your file unchanged; the editor preview crop is for printing only.',
      'For a paper application, use a correctly lit original and check the guides for the 35 × 45 mm print layout. UK print downloads require Pro.',
      'Use a professional-quality print at 100%, cut two photos and measure them before applying.',
    ],
    faq: [
      ['Should I crop my UK digital passport photo to 35 × 45 mm?', 'No. 35 × 45 mm is for paper photos. For online applications do not crop your own photo; the application handles the crop.'],
      ['Is a 2 × 2 inch photo the right size for a UK passport?', 'No. Use 35 × 45 mm for a paper application or follow the separate digital requirements when applying online.'],
    ],
    sources: [
      ['GOV.UK: digital passport photos', 'https://www.gov.uk/photos-for-passports'],
      ['GOV.UK: printed passport photos', ukPrint],
    ],
  },
  {
    slug: 'schengen-visa-photo-size',
    preset: 'eu',
    label: 'Schengen visa photo · 35 × 45 mm print',
    title: 'Schengen Visa Photo Size: 35×45 mm Print Guide',
    description: 'Check whether your Schengen visa office wants a 35×45 mm photo, how much of the frame your face should fill, and which background to use.',
    facts: [
      ['Printed size', '35 × 45 mm is used by some Schengen visa offices. For example, the German Embassy in Dhaka specifies this size, a white background and 70–80% face coverage for its tourist visa checklist.'],
      ['Face and background', 'France-Visas specifies a recent (at most six months old), straight-on photo with 70–80% face coverage and an even, plain light-coloured background. Follow your own office for the exact background shade and paper requirements.'],
      ['Digital submission', 'This PhotoID preset makes a print layout only. Use the pixel dimensions and file format from your application portal if it asks for an upload.'],
    ],
    steps: [
      'Find the photo instructions from the consulate handling your application. If it asks for a 35 × 45 mm print and allows a print you prepare, take a new photo against the required background.',
      'Open the Schengen preset, use the guides to check framing and export a print sheet with Pro. Keep your original background so the photo shows natural edges and skin tone.',
      'Print at Actual size on photo-quality paper, using a print service if your office requires higher-resolution or professional printing. Measure the cut photo before your appointment.',
    ],
    faq: [
      ['Is the background always white for a Schengen visa photo?', 'No. Some offices specify white, while others specify a plain light-coloured background. Use the colour in your own application checklist.'],
      ['Are Schengen and UK passport photos interchangeable?', 'Not necessarily. Even when both prints are 35 × 45 mm, face framing, background shade and submission rules may differ.'],
    ],
    sources: [
      ['European Commission: applying for a Schengen visa', 'https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en'],
      ['France-Visas: photograph instructions (PDF)', 'https://www.france-visas.gouv.fr/documents/d/france-visas/iso_iec_fv_visa_photograph_requirements_en'],
      ['German Embassy in Dhaka: tourist visa checklist (PDF)', 'https://dhaka.diplo.de/resource/blob/2691324/95ea03064452d139100eb2a188e819d7/p-06-2026-vfs-requirements-for-tourist-visa-data.pdf'],
    ],
  },
  {
    slug: 'india-passport-photo-size',
    preset: 'in',
    label: 'India passport photo · 630 × 810 px upload',
    title: 'India Passport Photo Size: 630×810 px & 35×45 mm',
    description: 'Check Passport Seva’s 630×810 pixel photo guidance, face coverage and white background rules, plus 35×45 mm prints where requested.',
    facts: [
      ['Digital upload', 'Passport Seva’s published photo guidance specifies a 630 × 810 pixel colour photo, with the face occupying 80–85% of the photo.'],
      ['Printed photo', 'Some overseas missions ask for 35 × 45 mm prints. Check the mission or appointment checklist before printing: not every passport process asks applicants to supply a photo.'],
      ['Background and pose', 'Take the photo against white with even lighting, looking straight at the camera. Keep the face and upper shoulders visible. Passport Seva asks for a photo unaltered by computer software.'],
    ],
    steps: [
      'Check whether your application asks for an upload, prints or an in-person capture. If it requires an unaltered file, capture the photo to the stated specifications and use the original rather than an edited export.',
      'Open the India passport preset to check 630 × 810 pixel framing. Keep your real white background; retake the photo if there are shadows or the background is wrong.',
      'If your mission allows a print you prepare, use the preset’s 35 × 45 mm print layout. The editor’s free India exports are watermarked and for preview, not submission.',
    ],
    faq: [
      ['Is the Indian passport photo the same as the OCI photo?', 'No. The Passport Seva guidance describes a rectangular photo on white. OCI generally asks for a square photo on a plain light background that is not white.'],
      ['Is 630 × 810 pixels the same size as a 35 × 45 mm print?', 'They share the same proportions, but pixels describe the upload and millimetres describe the print. Follow the specification for your submission method.'],
    ],
    sources: [
      ['Passport Seva: photograph guidelines (PDF)', 'https://mportal.passportindia.gov.in/pdf/Guidelines_for_ICAO_Compliant_Photographs_for_Passport_Applications.pdf'],
      ['High Commission of India, Kigali: passport services', 'https://www.hcikigali.gov.in/passport.php'],
    ],
  },
  {
    slug: 'oci-photo-requirements',
    preset: 'oci',
    label: 'OCI photo · square JPG up to 200 KB',
    title: 'OCI Photo Requirements: Square JPG, Size & Background',
    description: 'Prepare an OCI photo: check the 51×51 mm reference, 200–900 pixel square JPG range, 200 KB limit and non-white background rule.',
    facts: [
      ['Physical size and framing', 'The OCI portal says no smaller than 51 × 51 mm and about 80% face coverage. Show the head and shoulders from the front, with the full face centred and no border.'],
      ['Digital upload', 'A square JPG or JPEG, from 200 × 200 to 900 × 900 pixels and no more than 200 KB. Check your mission for any additional photo or signature instructions.'],
      ['Background', 'Use a plain light-coloured background that is not white. Taking the original against a suitable wall avoids visible editing around hair or shoulders.'],
    ],
    steps: [
      'Take the photo with even light, then open the OCI preset and fit the face inside the square guides.',
      'Keep your original background if it already meets your mission’s rule. Avoid background editing if your mission asks for an unaltered photo.',
      'With Pro, download the 600 × 600 Digital JPG (the preset targets the 200 KB limit). Check the saved file before uploading it to the OCI portal.',
    ],
    faq: [
      ['Does OCI accept a white photo background?', 'The official OCI portal specifies a plain light-coloured background that is not white. Do not reuse a passport photo with a white backdrop.'],
      ['Is there one required pixel size for the OCI photo?', 'No. The OCI portal accepts square images from 200 × 200 to 900 × 900 pixels and a maximum file size of 200 KB.'],
    ],
    sources: [
      ['Government of India OCI portal: photograph specifications', 'https://ociservices.gov.in/onlineOCI/faq'],
      ['Embassy of India in Paris: OCI guidelines', 'https://www.eoiparis.gov.in/page/OCI_Services_Guidelines/'],
    ],
  },
  {
    slug: 'india-evisa-photo-size',
    preset: 'in-evisa',
    label: 'India e-Visa photo · square JPEG',
    title: 'India e-Visa Photo Size: Pixels, KB Limit & Background',
    description: 'India e-Visa photo requirements: square JPEG, at least 350×350 pixels, 10 KB to 1 MB, white background. Crop and compress it in your browser.',
    facts: [
      ['File', 'JPEG, minimum 10 KB and maximum 1 MB. The minimum dimensions are 350 × 350 pixels.'],
      ['Photo', 'A recent, clear, front-facing photograph with a white or light-coloured background.'],
      ['Do not reuse the passport image', 'The e-Visa portal says not to crop your passport page to use as the photograph. Applications with unclear photos can be rejected.'],
    ],
    steps: [
      'Take a new front-facing photo against a plain white wall with even light and no shadows.',
      'Open the India e-Visa preset. PhotoID crops to a 600 × 600 pixel square, inside the portal’s limits. Adjust the crown and chin guides.',
      'Download the Digital JPG with Pro and upload it on the e-Visa portal’s Upload Photograph step.',
    ],
    faq: [
      ['Is the India e-Visa photo the same as the regular India visa photo?', 'No. The e-Visa portal allows up to 1 MB. The regular online visa application allows 10–300 KB and 350–1000 pixels square. PhotoID has a separate preset for each.'],
      ['What size in pixels should an India e-Visa photo be?', 'At least 350 × 350 pixels. PhotoID exports 600 × 600 pixels.'],
    ],
    sources: [
      ['Bureau of Immigration: e-Visa sample form with photo specifications', 'https://indianvisaonline.gov.in/evisa/images/SampleForm.pdf'],
      ['Indian e-Visa portal', 'https://www.indianvisaonline.gov.in/evisa/'],
    ],
  },
  {
    slug: 'india-visa-photo-size',
    preset: 'in-visa',
    label: 'India visa photo · 10–300 KB square',
    title: 'India Visa Photo Size for Online Application: 10–300 KB Square JPEG',
    description: 'India visa online photo upload rules: square JPEG, 350 to 1000 pixels, 10–300 KB, full head on a plain light background. Make it in your browser.',
    facts: [
      ['File', 'JPEG, minimum 10 KB and maximum 300 KB.'],
      ['Dimensions', 'Height and width must be equal: at least 350 × 350 pixels and at most 1000 × 1000 pixels.'],
      ['Photo', 'Full face, front view, eyes open, head centred and shown from the top of the hair to the bottom of the chin. Plain white or light-coloured background, no shadows and no borders.'],
    ],
    steps: [
      'Take a front-facing photo against a plain white or light wall with no shadows on your face or behind you.',
      'Open the India visa preset. PhotoID crops to 600 × 600 pixels and keeps the JPEG between 10 and 300 KB.',
      'Download the Digital JPG with Pro and upload it in the online visa application.',
    ],
    faq: [
      ['Why does the India visa site reject my photo?', 'The upload page shows an error when the file is not JPEG, is outside 10–300 KB, is not square, or is outside 350–1000 pixels on each side.'],
      ['Do I also need a printed photo?', 'Many Indian missions and visa centres ask for a printed photo with the signed application. Follow the checklist of the mission where you apply.'],
    ],
    sources: [
      ['India Visa Online: photo requirements', 'https://indianvisaonline.gov.in/visa/instruction.html'],
      ['India Visa Online: photo upload process', 'https://indianvisaonline.gov.in/visa/VSS_IMAGE.pdf'],
    ],
  },
  {
    slug: 'dv-lottery-photo-size',
    preset: 'us',
    label: 'DV lottery photo · 600 × 600 px',
    title: 'DV Lottery Photo Size: 600×600 Pixels, 240 KB JPEG',
    description: 'Diversity Visa (green card lottery) photo requirements: JPEG, 600×600 pixels, 240 KB or less, white or off-white background. Crop yours free.',
    facts: [
      ['Digital image', 'JPEG (.jpg), square, 600 × 600 pixels, 240 kB or less.'],
      ['Scanning a print', 'An existing photo must be 2 × 2 inches (51 × 51 mm) scanned at 300 pixels per inch.'],
      ['Photo', 'Head 1 to 1⅜ inches (22–35 mm) from chin to top of head on a 2 × 2 inch photo, plain white or off-white background, neutral expression, both eyes open, no eyeglasses. Photos must not be digitally altered to change your appearance.'],
    ],
    steps: [
      'Take a recent photo against a plain white or off-white wall. Keep the original background.',
      'Open the US preset. PhotoID crops to 600 × 600 pixels and keeps the JPEG under 240 KB.',
      'Download the Digital JPG. The free export is watermarked, so activate Pro before you submit an entry.',
    ],
    faq: [
      ['Can I use last year’s DV lottery photo?', 'Use a recent photo that shows your current appearance. The State Department reviews photos and can disqualify entries whose photo does not meet the requirements.'],
      ['Do selectees need printed photos?', 'Yes. Each DV applicant brings two identical 2 × 2 inch photos printed on photo-quality paper to the interview.'],
    ],
    sources: [
      ['US Department of State: visa photo requirements (Diversity Visa section)', 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html'],
      ['US Department of State: digital image requirements', 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos/digital-image-requirements.html'],
    ],
  },
  {
    slug: 'singapore-passport-photo-size',
    preset: 'sg',
    label: 'Singapore ICA photo · 400 × 514 px',
    title: 'Singapore Passport & IC Photo Size: 400×514 Pixels (ICA)',
    description: 'ICA online photo size for Singapore passport and identity card applications: 400×514 pixels, JPG or PNG, up to 8 MB. Resize yours in the browser.',
    facts: [
      ['Online submission', 'The photograph must be 400 × 514 pixels when uploaded through ICA e-Services.'],
      ['File', 'JPG, JPEG, HEIC, HEIF or PNG, 8 MB at most.'],
      ['Photo', 'A new colour photograph that follows ICA’s guidelines. You may resize it, but must not alter it in any other way, including facial features and filters. Hard-copy photos need a matte or semi-matte finish.'],
    ],
    steps: [
      'Ask someone to take your photo; ICA says selfies usually fail its requirements.',
      'Open the Singapore ICA preset and frame your head with the guides. PhotoID exports exactly 400 × 514 pixels.',
      'Download the Digital JPG with Pro and upload it in the ICA e-Service.',
    ],
    faq: [
      ['Can I take a Singapore passport photo with my phone?', 'ICA allows phone photos resized to the required dimensions, as long as the photo is not altered or enhanced in any other way.'],
      ['What is 400 × 514 pixels in millimetres?', 'It has the same shape as a 35 × 45 mm passport photo.'],
    ],
    sources: [
      ['Immigration & Checkpoints Authority: photo guidelines', 'https://www.ica.gov.sg/photo-guidelines'],
    ],
  },
  {
    slug: 'new-zealand-passport-photo-size',
    preset: 'nz',
    label: 'New Zealand passport photo · online',
    title: 'New Zealand Passport Photo Size: Pixels, KB & 3:4 Ratio',
    description: 'NZ passport photo requirements online: 3:4 portrait JPG, 900–4500 pixels wide, 1200–6000 high, 250 KB to 5 MB. Crop to the right ratio in your browser.',
    facts: [
      ['Dimensions', 'Between 900 and 4500 pixels wide and between 1200 and 6000 pixels high, in a 3:4 portrait aspect ratio.'],
      ['File', '.jpg or .jpeg, in colour, between 250 KB and 5 MB. Scans of printed photos are not accepted.'],
      ['Photo', 'Less than six months old, taken by someone else from about 1.5 m at eye level, with a plain light-coloured background and a clear gap around the head. Do not use filters, editing or AI tools.'],
    ],
    steps: [
      'Have someone take the photo from about 1.5 m away, including your shoulders and upper chest, against a plain light background.',
      'Open the New Zealand preset. PhotoID only crops, to 1200 × 1600 pixels, and keeps the file between 250 KB and 5 MB. Leave the background as Original.',
      'Download the Digital JPG with Pro, then test it in the official online photo checker before you apply.',
    ],
    faq: [
      ['Why does the NZ photo checker give an aspect ratio error?', 'The photo must be portrait with a 3:4 width-to-height ratio. Cropping to 1200 × 1600 pixels gives exactly that ratio.'],
      ['My photo is under 250 KB. What now?', 'Start from a larger original. Photos saved from email or chat apps are often shrunk below the minimum.'],
    ],
    sources: [
      ['New Zealand Passports: technical requirements', 'https://passports.govt.nz/passport-photos/check-your-photo-meets-the-technical-requirements'],
      ['New Zealand Passports: passport photos', 'https://passports.govt.nz/passport-photos/'],
    ],
  },
  {
    slug: 'australia-passport-photo-size',
    preset: 'au',
    label: 'Australia passport photo · 35 × 45 mm',
    title: 'Australian Passport Photo Size: 35×45 mm, Face 32–36 mm',
    description: 'Australian passport photo size: 35–40 mm wide, 45–50 mm high, face 32–36 mm chin to crown, white or light grey background. Lay out a print sheet.',
    facts: [
      ['Photo size', '35–40 mm wide and 45–50 mm high. The face must measure 32–36 mm from chin to crown.'],
      ['Print quality', 'Two photos less than six months old, colour, dye-sublimation prints (not inkjet) on glossy paper of at least 200 gsm.'],
      ['Photo', 'Plain white or light grey background, no retouching, neutral expression, no glasses unless medically required.'],
    ],
    steps: [
      'Take an unretouched photo against a plain white or light grey background.',
      'Open the Australia preset, fit the crown and chin guides, and export a print sheet with Pro.',
      'Have the sheet printed at 100% by a lab that uses dye-sublimation printing, then measure a cut photo.',
    ],
    faq: [
      ['Can I print an Australian passport photo at home?', 'Not on an inkjet printer. The Australian Passport Office requires dye-sublimation prints on glossy paper of at least 200 gsm.'],
      ['Does Australia recommend online photo tools?', 'No. The Australian Passport Office recommends a professional passport photo provider. Use PhotoID only to prepare a layout your print provider can produce.'],
    ],
    sources: [
      ['Australian Passport Office: passport photos', 'https://www.passports.gov.au/PhotoGuidelines'],
    ],
  },
  {
    slug: 'canada-passport-photo-size',
    preset: 'ca',
    label: 'Canada passport photo · 50 × 70 mm',
    title: 'Canada Passport Photo Size: 50×70 mm and Why You Need a Studio',
    description: 'Canadian passport photos are 50×70 mm with a 31–36 mm face and must be taken and printed by a commercial photographer. Check the rules before you pay.',
    facts: [
      ['Size', '50 mm wide by 70 mm high (2 × 2¾ inches). The face must measure 31–36 mm from chin to crown.'],
      ['Who takes it', 'A commercial photographer or photo studio, in person. Photos printed at home are not accepted.'],
      ['No editing', 'Canada rejects altered photos, including cropping around the head, background changes, filters and AI tools.'],
    ],
    steps: [
      'Open the Canada preset to see the 50 × 70 mm frame and face-height guides for reference.',
      'Give the official requirements page to a commercial photographer and have two identical photos taken and printed.',
      'Measure the face height on the print (31–36 mm) before you leave the studio.',
    ],
    faq: [
      ['Can PhotoID make my Canadian passport photo?', 'No. Canada requires a commercial photographer and unaltered prints, so PhotoID shows this format for reference only and does not export it.'],
      ['Is a 2 × 2 inch US photo accepted for a Canadian passport?', 'No. Canadian passport photos are 50 × 70 mm.'],
    ],
    sources: [
      ['Government of Canada: passport photo requirements', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html'],
    ],
  },
  {
    slug: 'ibps-photo-size',
    preset: 'ibps',
    label: 'IBPS photo · 200 × 230 px, 20–50 KB',
    title: 'IBPS Photo Size: 200×230 Pixels, 20–50 KB (PO, Clerk, RRB)',
    description: 'IBPS photograph upload size: 4.5 × 3.5 cm, 200×230 pixels preferred, 20–50 KB, light background. Resize and compress your photo in the browser.',
    facts: [
      ['Dimensions', '200 × 230 pixels (preferred), for a 4.5 cm × 3.5 cm photograph.'],
      ['File size', 'Between 20 KB and 50 KB. The system does not let you continue until the photograph meets the specifications.'],
      ['Photo', 'A recent passport-style colour picture against a light-coloured, preferably white, background. No caps, hats or dark glasses; religious headwear must not cover the face.'],
    ],
    steps: [
      'Take a colour photo against a white or light wall, looking straight at the camera.',
      'Open the IBPS preset. PhotoID exports 200 × 230 pixels and keeps the JPG between 20 and 50 KB.',
      'Download the Digital JPG with Pro and upload it in the IBPS application form.',
    ],
    faq: [
      ['What is the IBPS signature size?', 'IBPS guidelines prefer 140 × 60 pixels for the signature. The KB limit is stated in each notification, so check yours.'],
      ['Is a live photo also needed?', 'Recent IBPS guidelines also ask candidates to capture a live photograph by webcam or phone during the application.'],
    ],
    sources: [
      ['IBPS: guidelines for scanning and upload of documents (in each recruitment notification)', 'https://www.ibps.in/'],
    ],
  },
  {
    slug: 'upsc-photo-size',
    preset: 'upsc',
    label: 'UPSC photo · 20–300 KB JPG',
    title: 'UPSC Photo Size: 20–300 KB JPG, 350 to 1000 Pixels',
    description: 'UPSC photograph upload rules: JPG, 20–300 KB, 350×350 to 1000×1000 pixels, white background, face filling ¾, name and date on the photo.',
    facts: [
      ['File', 'JPG, not less than 20 KB and not more than 300 KB.'],
      ['Resolution', 'Minimum 350 × 350 pixels and maximum 1000 × 1000 pixels.'],
      ['Photo', 'White background, with ¾ of the photograph showing the full face from the top of the hair to the bottom of the chin. The candidate’s name and the date of the photo must appear at the bottom, and the photo must be no more than 10 days old when applications open.'],
    ],
    steps: [
      'Take a new photo against a white background with your name and the date shown at the bottom, as UPSC’s sample photograph shows.',
      'Open the UPSC preset and frame the photo so the name and date stay visible. PhotoID exports 600 × 600 pixels between 20 and 300 KB.',
      'Download the Digital JPG with Pro and upload it in Part II of the application.',
    ],
    faq: [
      ['Does PhotoID add the name and date for me?', 'No. Include them when the photo is taken, and keep your appearance the same at every stage of the examination.'],
      ['What is the UPSC signature size?', 'The signature uses the same file limits: JPG between 20 KB and 300 KB.'],
    ],
    sources: [
      ['UPSC: examination FAQ (photograph and signature)', 'https://www.upsc.gov.in/sites/default/files/FAQ-Examination-engl-090724.pdf'],
      ['UPSC: online recruitment application FAQ', 'https://www.upsc.gov.in/sites/default/files/RecttORAFAQ-Engl-070325.pdf'],
    ],
  },
  {
    slug: 'neet-photo-size',
    preset: 'neet',
    label: 'NEET photo · 10–200 KB',
    title: 'NEET Photo Size: 10–200 KB JPG, White Background, 80% Face',
    description: 'NEET (UG) passport-size photo upload rules: JPG/JPEG, 10 kb to 200 kb, white background, 80% face with ears visible. Compress yours in the browser.',
    facts: [
      ['File', 'JPG/JPEG, clearly legible, between 10 kb and 200 kb.'],
      ['Photo', 'A recent passport-size photograph, colour or black and white, against a white background. The face, without a mask and with ears visible, should fill 80% of the image.'],
      ['Other uploads', 'The signature file is JPG/JPEG between 10 kb and 100 kb. NTA also asks for a live photograph during the application.'],
    ],
    steps: [
      'Take a photo against a white background with both ears visible.',
      'Open the NEET preset and move the crown and chin guides so your face fills most of the frame. PhotoID keeps the JPG between 10 and 200 KB.',
      'Download the Digital JPG with Pro. Use the same photo for prints: NTA advises keeping 6–8 passport-size copies.',
    ],
    faq: [
      ['What pixel size should a NEET photo be?', 'The bulletin sets a KB range, not pixel dimensions. PhotoID exports a 35 × 45 mm passport-size photo at 413 × 531 pixels.'],
      ['Which year do these rules come from?', 'The NEET (UG) 2026 Information Bulletin. Read the bulletin for your year before you upload.'],
    ],
    sources: [
      ['NTA: NEET (UG) 2026 Information Bulletin', 'https://www.nta.gov.in/cms/uploads/neet_Information_Bulletin_2026_6aee60b758.pdf'],
      ['NTA: NEET (UG) website', 'https://neet.nta.nic.in/'],
    ],
  },
  {
    slug: 'jee-main-photo-size',
    preset: 'jee',
    label: 'JEE Main photo · 10–300 KB',
    title: 'JEE Main Photo Size: 10–300 KB JPG with 80% Face',
    description: 'JEE (Main) photograph upload rules from NTA: passport size, JPG/JPEG, 10 kb to 300 kb, white background, 80% face with ears visible.',
    facts: [
      ['File', 'JPG/JPEG, passport size, between 10 kb and 300 kb.'],
      ['Photo', 'Recent and in colour, against a white background, with 80% face (without mask) visible including ears. Spectacles are allowed only if you wear them regularly.'],
      ['Not accepted', 'Polaroid and computer-generated photos. Applications with unclear photos can be rejected.'],
    ],
    steps: [
      'Take a real photo against a white wall with both ears visible. Keep the original background.',
      'Open the JEE Main preset and fit the head guides. PhotoID keeps the JPG between 10 and 300 KB.',
      'Download the Digital JPG with Pro and upload it in the application form.',
    ],
    faq: [
      ['Is the JEE Main limit 200 KB or 300 KB?', 'It has changed between sessions: older bulletins said 10–200 kb and the 2025 notice said 10–300 kb. Use the Max KB setting in Pro if your bulletin gives a lower limit.'],
      ['Can I replace the background?', 'NTA rejects computer-generated photos, so take the photo against a real white background instead.'],
    ],
    sources: [
      ['NTA: public notice on JEE (Main) 2025 photograph specifications', 'http://nta.ac.in/Download/Notice/Notice_20250116172121.pdf'],
      ['NTA: JEE (Main) website', 'https://jeemain.nta.nic.in/'],
    ],
  },
  {
    slug: 'pan-card-photo-size',
    preset: 'pan',
    label: 'PAN card photo · 2.5 × 3.5 cm',
    title: 'PAN Card Photo Size: 3.5×2.5 cm, 200 DPI, 20 KB (Protean/NSDL)',
    description: 'PAN card photo size for Protean (NSDL) online applications: 3.5 × 2.5 cm colour JPEG at 200 DPI, 20 KB maximum. Signature: 2 × 4.5 cm, 10 KB.',
    facts: [
      ['Photograph', 'Colour JPEG, 3.5 × 2.5 cm at 200 DPI, 20 KB maximum. At 200 DPI that is about 197 × 276 pixels.'],
      ['Signature', 'Colour JPEG, 2 × 4.5 cm at 200 DPI, 10 KB maximum.'],
      ['Scope', 'These figures are from Protean’s guidelines for applications signed with a Digital Signature Certificate. UTIITSL applications use different sizes.'],
    ],
    steps: [
      'Take a clear colour photo against a plain light background.',
      'Open the PAN preset. PhotoID exports about 197 × 276 pixels and compresses the JPG to 20 KB or less.',
      'Download the Digital JPG with Pro, or a print sheet of 2.5 × 3.5 cm photos for a paper form.',
    ],
    faq: [
      ['Why is my PAN photo rejected for size?', 'The limit is 20 KB, far smaller than a phone photo. It must be resized to about 197 × 276 pixels and compressed.'],
      ['Is the PAN photo the same size as a passport photo?', 'No. A PAN photo is 2.5 × 3.5 cm, smaller than the 3.5 × 4.5 cm Indian passport photo.'],
    ],
    sources: [
      ['Protean (NSDL): guidelines for DSC-based PAN applications', 'https://tin.tin.nsdl.com/pan/InstructionDSC.html'],
    ],
  },
  {
    slug: 'print-passport-photos-4x6',
    label: 'Print passport photos on 4 × 6 paper',
    title: 'How to Print Passport Photos on 4×6 Paper at Actual Size',
    description: 'Make a 4×6 passport photo print sheet, turn off scaling, and measure your cut photos. Use the country’s real photo dimensions, not the paper size.',
    facts: [
      ['Paper versus photo', 'A 4 × 6 inch sheet (101.6 × 152.4 mm) holds photos for cutting. It is not the submission size. For example, US paper passport photos are 2 × 2 inches, while UK paper photos are 35 × 45 mm.'],
      ['File to send', 'PhotoID’s 4 × 6 layout is 1200 × 1800 pixels (300 pixels per inch at actual size). Use Print JPG for photo labs that take images, or Print PDF for a print dialog with an Actual size setting.'],
      ['When not to print', 'Skip this workflow for digital-only submissions, studio-only photos, or when your authority specifies print quality your provider cannot achieve. Use photo-quality paper of the required finish.'],
    ],
    steps: [
      'Choose the exact document preset, not a generic passport photo size. Adjust the framing guides to match the official instructions.',
      'Set Print paper to 4 × 6 in, then choose Print JPG or Print PDF. Do not use Digital JPG as the sheet. Do not submit a watermarked test export.',
      'Select 4 × 6 paper and Actual size or 100%; turn off Fit to page and any automatic enlargement from borderless printing. Ask a photo lab for an unscaled, uncropped print.',
      'Cut one rectangle on the guide marks and measure its width and height with a ruler. If it is off, fix the print settings before printing the rest.',
    ],
    faq: [
      ['Why did my passport photo print too small or too large?', 'The print dialog or photo lab may have resized the sheet. Choose 4 × 6 paper, disable Fit to page and photo auto-cropping, then measure a test print.'],
      ['How many passport photos fit on a 4×6 sheet?', 'It depends on each photo’s size and the spacing needed for cut marks. The editor reports how many images it placed after you download a sheet.'],
    ],
    sources: [
      ['US Department of State: size and photo-quality paper', usPassport],
      ['GOV.UK: printed passport photos', ukPrint],
    ],
  },
];
