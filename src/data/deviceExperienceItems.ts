import { ComponentType, SVGProps } from 'react';
import IconSmartphone from '../assets/images/icons/smartphone.svg?react';
import IconTablet from '../assets/images/icons/tablet.svg?react';
import IconSmartTV from '../assets/images/icons/smarttv.svg?react';
import IconLaptop from '../assets/images/icons/laptop.svg?react';
import IconGamingConsole from '../assets/images/icons/gamingConsole.svg?react';
import IconVRHeadset from '../assets/images/icons/vrHeadsets.svg?react';

export interface DeviceExperienceItem {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  span: string;
}

export const deviceExperienceItems: DeviceExperienceItem[] = [
  {
    icon: IconSmartphone,
    label: 'Smartphones',
    span: `StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store`
  },
  {
    icon: IconTablet,
    label: 'Tablet',
    span: `StreamVibe is optimized for both Android and iOS tablets. Download our app from the Google Play Store or the Apple App Store`
  },
  {
    icon: IconSmartTV,
    label: 'Smart TV',
    span: `StreamVibe is optimized for both Android and iOS smart TVs. Download our app from the Google Play Store or the Apple App Store`
  },
  {
    icon: IconLaptop,
    label: 'Laptops',
    span: `StreamVibe is optimized for both Android and iOS laptops. Download our app from the Google Play Store or the Apple App Store`
  },
  {
    icon: IconGamingConsole,
    label: 'Gaming Consoles',
    span: `StreamVibe is optimized for both Android and iOS gaming consoles. Download our app from the Google Play Store or the Apple App Store`
  },
  {
    icon: IconVRHeadset,
    label: 'VR Headsets',
    span: `StreamVibe is optimized for both Android and iOS VR headsets. Download our app from the Google Play Store or the Apple App Store`
  },
];
