import { Injectable } from '@nestjs/common';
import NodeGeocoder, {
  Geocoder,
  Options as GeoCoderOptions,
} from 'node-geocoder';
import { LatitudeLongitude } from './interfaces/interface';
@Injectable()
export class GeocodeService {
  private geocoder: Geocoder;
  constructor() {
    const options: GeoCoderOptions = {
      provider: 'google',
      apiKey: process.env.GOOGLE_MAPS_API_KEY,
    };
    this.geocoder = NodeGeocoder(options);
  }
  async geocode(zipcode: string): Promise<LatitudeLongitude> {
    const response = await this.geocoder.geocode(zipcode);
    if (
      !response.length ||
      response[0].latitude === undefined ||
      response[0].longitude === undefined
    ) {
      throw new Error('Invalid zipcode');
    }

    return {
      latitude: response[0].latitude,
      longitude: response[0].longitude,
    };
  }
}
