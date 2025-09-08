import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface FeatureFlag {
  id: number;
  featureName: string;
  isEnabled: boolean;
  parentId?: number;
  targetVersion: string;
  createdAt: string;
  updatedAt: string;
}
export interface FeatureFlag {
  id: number;
  featureName: string;
  isEnabled: boolean;
  parentId?: number;
  targetVersion: string;
  createdAt: string;
  updatedAt: string;
}

export interface FeatureFlagHierarchy {
  feature: FeatureFlag;
  subFeatures: FeatureFlag[];
}

@Injectable({
  providedIn: 'root'
})
export class FeatureFlagsService {

  private apiUrl = 'https://object-detection-api-bza8haeybecee0g4.westindia-01.azurewebsites.net/api/ObjectDetection'; 

  constructor(private http: HttpClient) { }

  // Fetch all feature flags
  getAllFeatureFlags(version: string): Observable<FeatureFlag[]> {
    return this.http.get<FeatureFlag[]>(this.apiUrl);
  }

  getFeatureHierarchyByVersion(version: string): Observable<FeatureFlagHierarchy[]> {
    return this.http.get<FeatureFlagHierarchy[]>(`${this.apiUrl}/hierarchy/${version}`);
  }

  // Fetch a specific feature flag by name and version
  getFeatureFlag(featureName: string, version: string): Observable<FeatureFlag> {
    return this.http.get<FeatureFlag>(`${this.apiUrl}/${featureName}/${version}`);
  }

  // Fetch enabled sub-features for a parent feature
  getEnabledSubFeatures(parentFeatureName: string, version: string): Observable<FeatureFlag[]> {
    return this.http.get<FeatureFlag[]>(`${this.apiUrl}/subfeatures/${parentFeatureName}/${version}`);
  }
}
