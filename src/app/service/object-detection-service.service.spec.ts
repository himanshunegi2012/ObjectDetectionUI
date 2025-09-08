import { TestBed } from '@angular/core/testing';

import { ObjectDetectionServiceService } from './object-detection-service.service';

describe('ObjectDetectionServiceService', () => {
  let service: ObjectDetectionServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ObjectDetectionServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
