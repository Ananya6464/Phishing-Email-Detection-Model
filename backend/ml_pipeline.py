import re
import math
from typing import Dict, List, Tuple

class PhishingDetector:
    def __init__(self):
        # Demo mode logic for prototyping
        # In a real implementation, this would load a trained Scikit-Learn pipeline
        # e.g., self.model = joblib.load('models/logistic_regression.pkl')
        #       self.vectorizer = joblib.load('models/tfidf_vectorizer.pkl')
        self.phishing_keywords = [
            "urgent", "immediately", "action required", "verify",
            "password", "login", "username", "account verification",
            "payment", "bank", "transaction", "invoice",
            "winner", "reward", "prize", "claim", "suspended"
        ]

    def extract_features(self, subject: str, body: str) -> Dict[str, any]:
        full_text = f"{subject} {body}".lower()
        
        # Keyword detection
        suspicious_keywords_found = []
        for kw in self.phishing_keywords:
            if kw in full_text:
                suspicious_keywords_found.append(kw)
        
        # URL detection (simple regex for demo)
        urls = re.findall(r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+', body)
        url_count = len(urls)
        
        suspicious_url_count = 0
        ip_urls = 0
        for url in urls:
            if re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url):
                ip_urls += 1
                suspicious_url_count += 1
            if len(url) > 75:
                suspicious_url_count += 1
            if not url.startswith("https"):
                suspicious_url_count += 1

        features = {
            "email_length": len(body),
            "word_count": len(body.split()),
            "url_count": url_count,
            "suspicious_url_count": suspicious_url_count,
            "suspicious_keywords": len(suspicious_keywords_found),
            "special_characters": len(re.findall(r'[^a-zA-Z0-9\s]', body)),
            "external_links": url_count,
            "html_indicators": len(re.findall(r'<[^>]+>', body)),
            "ip_based_urls": ip_urls
        }
        
        return features, suspicious_keywords_found, urls

    def generate_indicators(self, features: Dict, keywords: List[str]) -> List[str]:
        indicators = []
        if features["suspicious_keywords"] > 0:
            if any(k in ["urgent", "immediately", "action required", "suspended"] for k in keywords):
                indicators.append("Urgency language detected")
            if any(k in ["password", "login", "username", "verify", "account verification"] for k in keywords):
                indicators.append("Credential request detected")
        
        if features["suspicious_url_count"] > 0:
            indicators.append("Suspicious URL detected")
        if features["ip_based_urls"] > 0:
            indicators.append("IP-based URL detected")
        
        if not indicators:
            indicators = [
                "No suspicious keywords",
                "No suspicious URLs",
                "Normal email structure",
                "No credential request detected"
            ]
        
        return indicators

    def analyze(self, sender: str, subject: str, body: str) -> Dict:
        features, keywords, urls = self.extract_features(subject, body)
        
        # Demo heuristic scoring
        phishing_score = 0
        phishing_score += features["suspicious_keywords"] * 10
        phishing_score += features["suspicious_url_count"] * 15
        phishing_score += features["ip_based_urls"] * 25
        if "trusted-bank.com" not in sender and "bank" in keywords:
            phishing_score += 20

        # Base confidence calculation
        if phishing_score > 30:
            prediction = "PHISHING"
            risk_level = "HIGH"
            confidence = min(0.99, 0.70 + (phishing_score / 200))
        elif phishing_score > 15:
            prediction = "PHISHING"
            risk_level = "MEDIUM"
            confidence = min(0.85, 0.60 + (phishing_score / 200))
        else:
            prediction = "SAFE"
            risk_level = "LOW"
            confidence = min(0.99, 0.80 + ((20 - phishing_score) / 100))

        indicators = self.generate_indicators(features, keywords)

        return {
            "prediction": prediction,
            "confidence": round(confidence, 3),
            "risk_level": risk_level,
            "features": features,
            "indicators": indicators,
            "urls_detected": urls
        }
