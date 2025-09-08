import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ObjectDetectionServiceService {
  private apiUrl = "https://object-detection-api-bza8haeybecee0g4.westindia-01.azurewebsites.net/api/ObjectDetection";

  constructor(private httpClient: HttpClient) { }
  detectObject(image: File, objectToDetect: string): Observable<Blob> {
    const formData: FormData = new FormData();
    formData.append('image', image)
    formData.append('objectToDetect', objectToDetect="static");

    return this.httpClient.post(this.apiUrl, formData, { responseType: 'blob' });
  }
}
