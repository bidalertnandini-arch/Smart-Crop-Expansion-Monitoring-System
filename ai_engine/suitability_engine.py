import pandas as pd
import numpy as np

class SuitabilityEngine:
    """
    Suitability Analysis Engine using agronomic factors.
    Formula: Soil (30%) + Rainfall (30%) + Temperature (20%) + Yield (20%)
    """

    def __init__(self, crop_weights=None):
        self.weights = {
            'soil': 0.30,
            'rainfall': 0.30,
            'temperature': 0.20,
            'yield': 0.20
        }
        if crop_weights:
            self.weights = crop_weights

    def calculate_suitability(self, soil_score, rain_score, temp_score, historical_yield_score):
        """
        Calculates the suitability score for a given crop in a specific parcel.
        """
        score = (
            (soil_score * self.weights['soil']) +
            (rain_score * self.weights['rainfall']) +
            (temp_score * self.weights['temperature']) +
            (historical_yield_score * self.weights['yield'])
        )
        return round(score, 2)

    def categorize_suitability(self, score):
        """
        Categorizes the score into High, Medium, Low.
        """
        if score >= 85:
            return "High", "#4ade80" # Emerald
        elif score >= 70:
            return "Medium", "#f59e0b" # Amber
        else:
            return "Low", "#ef4444" # Red

    def detect_expansion_zones(self, parcel_data_list):
        """
        Identifies expansion zones by comparing current crops to potential suitability.
        Returns parcels where a "Recommended crop shift" is possible.
        """
        expansion_zones = []
        for parcel in parcel_data_list:
            # Logic: If current crop is Low suitability but others are High, it's an expansion zone for a new crop
            # In a real scenario, this would evaluate multiple crops for the same parcel.
            suitability_score = self.calculate_suitability(
                parcel['soil_score'], 
                parcel['rain_score'], 
                parcel['temp_score'], 
                parcel['yield_score']
            )
            
            if suitability_score >= 85 and parcel['current_crop'] == 'Fallow':
                expansion_zones.append({
                    'parcel_id': parcel['id'],
                    'recommended_crop': parcel['best_suited_crop'],
                    'confidence': suitability_score,
                    'is_expansion': True
                })
        
        return expansion_zones

if __name__ == "__main__":
    # Example usage
    engine = SuitabilityEngine()
    
    # Sample scores (0-100)
    score = engine.calculate_suitability(92, 78, 90, 85)
    category, color = engine.categorize_suitability(score)
    
    print(f"Calculated Suitability Score: {score}")
    print(f"Category: {category} ({color})")
    print("\nSuitability Engine initialized correctly.")
