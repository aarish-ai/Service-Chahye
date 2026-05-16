import { db } from '../config/firebase.js';
import { Client } from '@googlemaps/google-maps-services-js';

const mapsClient = new Client({});

export class ProviderAgent {
  async discover(serviceType, locationString) {
    // Get providers from Firebase matching service type
    const providersSnapshot = await db
      .collection('providers')
      .where('serviceType', '==', serviceType.toLowerCase())
      .get();

    if (providersSnapshot.empty) {
      // Fallback to mock data if Firebase is empty
      return this.getMockProviders(serviceType, locationString);
    }

    const providers = [];
    providersSnapshot.forEach(doc => {
      providers.push({ id: doc.id, ...doc.data() });
    });

    // Calculate distances using Google Maps API
    const userLocation = await this.geocodeLocation(locationString);
    
    for (let provider of providers) {
      const distance = await this.calculateDistance(
        userLocation,
        provider.location
      );
      provider.distance = distance;
    }

    return {
      providers,
      count: providers.length,
      searchLocation: locationString
    };
  }

  async geocodeLocation(locationString) {
    // Use Google Maps Geocoding API
    const response = await mapsClient.geocode({
      params: {
        address: `${locationString}, Islamabad, Pakistan`,
        key: process.env.GOOGLE_MAPS_API_KEY
      }
    });

    if (response.data.results.length === 0) {
      // Return mock coordinates for common areas
      return this.getMockCoordinates(locationString);
    }

    const { lat, lng } = response.data.results[0].geometry.location;
    return { latitude: lat, longitude: lng };
  }

  async calculateDistance(origin, destination) {
    // Calculate straight-line distance (can upgrade to Distance Matrix API)
    const R = 6371; // Earth radius in km
    const dLat = this.toRad(destination.latitude - origin.latitude);
    const dLon = this.toRad(destination.longitude - origin.longitude);
    
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(this.toRad(origin.latitude)) * 
              Math.cos(this.toRad(destination.latitude)) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distance in km
  }

  toRad(degrees) {
    return degrees * (Math.PI / 180);
  }

  getMockCoordinates(locationString) {
    const mockCoords = {
      'G-13': { latitude: 33.6673, longitude: 73.0456 },
      'F-7': { latitude: 33.7182, longitude: 73.0514 },
      'I-8': { latitude: 33.6651, longitude: 73.0790 },
      'Blue Area': { latitude: 33.7181, longitude: 73.0776 }
    };
    return mockCoords[locationString] || { latitude: 33.6844, longitude: 73.0479 };
  }

  getMockProviders(serviceType, location) {
    // Mock providers for demo
    const mockData = [
      {
        id: 'prov_001',
        name: 'Ali AC Services',
        serviceType: 'ac technician',
        location: { latitude: 33.6673, longitude: 73.0456 },
        rating: 4.7,
        completedJobs: 156,
        phone: '+92 300 1234567',
        distance: 0.8
      },
      {
        id: 'prov_002',
        name: 'Quick Fix Electronics',
        serviceType: 'ac technician',
        location: { latitude: 33.6680, longitude: 73.0465 },
        rating: 4.5,
        completedJobs: 98,
        phone: '+92 301 2345678',
        distance: 1.2
      },
      {
        id: 'prov_003',
        name: 'Expert Cooling Solutions',
        serviceType: 'ac technician',
        location: { latitude: 33.6690, longitude: 73.0440 },
        rating: 4.8,
        completedJobs: 203,
        phone: '+92 302 3456789',
        distance: 2.1
      }
    ];

    return {
      providers: mockData,
      count: mockData.length,
      searchLocation: location,
      source: 'mock_data'
    };
  }
}
