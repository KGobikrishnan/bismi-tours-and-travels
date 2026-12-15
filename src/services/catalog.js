import { packages } from '../data/packages';
import { vehicles } from '../data/vehicles';
import { gallery } from '../data/gallery';

// Replace these read methods with API calls when a backend is approved.
export const catalog = {
  getPackages: () => packages,
  getPackage: (slug) => packages.find((item) => item.slug === slug),
  getVehicles: () => vehicles,
  getVehicle: (slug) => vehicles.find((item) => item.slug === slug),
  getGallery: () => gallery,
};
