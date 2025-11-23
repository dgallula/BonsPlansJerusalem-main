import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Restaurant {
  id: number;
  name: string;
  description: string;
  long_description?: string;
  category: string;
  location: string;
  image?: string;
  rating: number;
  total_ratings: number;
  phone: string;
  website?: string;
  price_range: string;
  kosher: boolean;
  certification?: string;
  features?: string[];
  opening_hours?: any;
}

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private apiUrl = 'http://localhost:8000/api/v1/restaurants';

  constructor(private http: HttpClient) {}

  getRestaurants(category?: string, kosher?: boolean): Observable<Restaurant[]> {
    let params: any = {};
    if (category) params['category'] = category;
    if (kosher !== undefined) params['kosher'] = kosher;
    
    return this.http.get<Restaurant[]>(this.apiUrl, { params });
  }

  getRestaurant(id: number): Observable<Restaurant> {
    return this.http.get<Restaurant>(`${this.apiUrl}/${id}`);
  }

  searchRestaurants(query: string): Observable<Restaurant[]> {
    return this.http.get<Restaurant[]>(`${this.apiUrl}/search/`, { 
      params: { q: query } 
    });
  }
}
