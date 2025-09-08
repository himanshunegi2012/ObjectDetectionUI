import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ObjectDetectionServiceService } from './service/object-detection-service.service';
import { CommonModule } from '@angular/common';
import { FeatureFlag, FeatureFlagHierarchy, FeatureFlagsService } from './service/feature-flags.service';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  featureHierarchy: FeatureFlagHierarchy[] = [];
  
  version = "1.2.0";
  featureFlags: FeatureFlag[] = [];
  isFeatureEnabled: { [key: string]: boolean } = {};
  isSubFeatureEnabled: { [key: string]: boolean } = {};
  selectedFile: File | null = null;
  loading = false;
  objectToDetect: string = '';
  resultImageUrl: string | null = null;
  title = 'objection-detection-app';
  objectDetectionForm: FormGroup;
  constructor(private fb: FormBuilder, private objectDetectionService: ObjectDetectionServiceService,
    private featureFlagsService: FeatureFlagsService) {
    this.objectDetectionForm = this.fb.group({
      objectName: [''],
      objectToDetect: ['']
    });
  }

  ngOnInit() {
    
    this.featureFlagsService.getFeatureHierarchyByVersion(this.version).subscribe(
      (hierarchy) => {
        this.featureHierarchy = hierarchy;

        // Map features and subfeatures to the isFeatureEnabled dictionary
        hierarchy.forEach((item) => {
          this.isFeatureEnabled[item.feature.featureName] = item.feature.isEnabled;

          item.subFeatures.forEach((subFeature) => {
            this.isFeatureEnabled[subFeature.featureName] = subFeature.isEnabled;
          });
        });
      },
      (error) => {
        console.error('Error fetching feature flags:', error);
      }
    );
  }
  onSubmit() {
    console.log(this.objectDetectionForm.value);
  }
  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }
  onDetectObject(): void {
    if (this.selectedFile) {
      this.loading = true;
      this.objectDetectionService.detectObject(this.selectedFile, this.objectDetectionForm.value.objectToDetect).subscribe(
        (response: Blob) => {
          const url = window.URL.createObjectURL(response);
          this.resultImageUrl = url;
          this.loading = false;
        },
        error => {
          console.error('Error detecting object:', error);
          this.loading = false;
        }
      );
    }
  }
}
