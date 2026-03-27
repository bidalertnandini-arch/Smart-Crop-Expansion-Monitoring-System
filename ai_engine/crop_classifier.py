import numpy as np
import pandas as pd
import geopandas as gpd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix
import joblib

class CropClassifier:
    """
    Core AI Engine for Satellite-based Crop Classification.
    Focuses on millets, pulses, and oilseeds using Sentinel-2 time-series.
    """

    def __init__(self, model_path=None):
        self.model = RandomForestClassifier(n_estimators=100, max_depth=15, random_state=42)
        if model_path:
            self.model = joblib.load(model_path)

    def calculate_ndvi(self, red_band, nir_band):
        """
        Computes Normalized Difference Vegetation Index (NDVI).
        NDVI = (NIR - Red) / (NIR + Red)
        """
        # Avoid division by zero
        denominator = nir_band + red_band
        denominator[denominator == 0] = 1e-6
        ndvi = (nir_band - red_band) / denominator
        return ndvi

    def prepare_timeseries_dataset(self, satellite_data_points):
        """
        satellite_data_points: List of dictionaries with spectral bands over time.
        """
        features = []
        labels = []
        for point in satellite_data_points:
            # Extract NDVI, Green, SWIR features over the growing season (Kharif)
            point_features = [
                point['ndvi_july'], point['ndvi_august'], 
                point['ndvi_september'], point['ndvi_october'],
                point['swir_mean'], point['slope']
            ]
            features.append(point_features)
            labels.append(point['crop_type'])
        
        return np.array(features), np.array(labels)

    def train(self, X, y):
        """
        Trains the Random Forest model for crop classification.
        """
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        print("Training Random Forest model for crop classification...")
        self.model.fit(X_train, y_train)
        
        # Validation
        predictions = self.model.predict(X_test)
        print("\nModel Performance Report:")
        print(classification_report(y_test, predictions))
        print("\nConfusion Matrix:")
        print(confusion_matrix(y_test, predictions))
        
        return self.model

    def predict_parcel(self, features):
        """
        Predicts crop type for a single parcel based on seasonal features.
        """
        # Expected outputs: 0: Millets, 1: Pulses, 2: Oilseeds, 3: Fallow
        return self.model.predict([features])[0]

    def save_model(self, path):
        joblib.dump(self.model, path)

if __name__ == "__main__":
    # Example usage for demonstration
    engine = CropClassifier()
    
    # Mock data generation for demo
    # Features: [ndvi_jul, ndvi_aug, ndvi_sep, ndvi_oct, swir, slope]
    X_mock = np.random.rand(1000, 6)
    y_mock = np.random.randint(0, 4, 1000) # 4 classes
    
    engine.train(X_mock, y_mock)
    print("\nAI Engine ready for CropSense AI deployment.")
