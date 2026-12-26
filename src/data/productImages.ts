import m365FamilyImg from '../assets/images/m365_family_box_1793933935941.jpg';
import m365BusinessImg from '../assets/images/m365_business_std_1793933953063.jpg';
import office2021ProImg from '../assets/images/office_2021_pro_1793933952631.jpg';
import office2024HbImg from '../assets/images/office_2024_hb_1793934815265.jpg';
import win11OemImg from '../assets/images/win11_oem_dvd_1793933968553.jpg';
import win11FppImg from '../assets/images/win11_fpp_box_1793933968794.jpg';

import ssdRamImg from '../assets/images/ssd_ram_hardware_1793934006159.jpg';

import tuSacRealImg from '../assets/images/tu_sac_da_nang_sce_real.png';

export const PRODUCT_IMAGES = {
  // Software
  'm365-family': m365FamilyImg,
  'm365-business-standard': m365BusinessImg,
  'office-pro-plus-2021': office2021ProImg,
  'office-home-business-2024': office2024HbImg,
  'win11-pro-dsp-oem': win11OemImg,
  'win11-pro-fpp': win11FppImg,
  'kaspersky-plus-1u': '/assets/aistudio/image_b13ae7f9.png',

  // Hardware
  'pc-dell-optiplex-edu': '/assets/aistudio/image_419e44f8.png',
  'pc-msi': '/assets/aistudio/image_a49c0028.png',
  'laptop-edu-lenovo': '/assets/aistudio/image_c862084b.png',
  'laptop-msi': '/assets/aistudio/image_c862084b.png',
  'tablet-hmay-tab-11-fe': '/assets/aistudio/image_b57beb5e.png',
  'ssd-upgrade-ram': ssdRamImg,

  // Smart Cabinets
  'smart-charge-25': tuSacRealImg,
  'smart-charge-40': tuSacRealImg,
} as Record<string, string>;
