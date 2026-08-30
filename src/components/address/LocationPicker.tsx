"use client";

import React, { useState } from "react";
import { MapPin, Navigation, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { CustomerAddress } from "@/types";

interface LocationPickerProps {
  onLocationDetected: (addressFields: Partial<CustomerAddress>) => void;
}

export default function LocationPicker({
  onLocationDetected,
}: LocationPickerProps) {
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const requestGPS = () => {
    if (!("geolocation" in navigator)) {
      setStatusMessage("Geolocation is not supported by your browser. Please fill address manually.");
      return;
    }

    setLoading(true);
    setStatusMessage("Locating nearby delivery hub in Andhra Pradesh...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        // Perform smart geocoding approximation for Andhra Pradesh
        let detectedDistrict = "Visakhapatnam";
        let detectedCity = "Visakhapatnam";
        let detectedPincode = "530001";

        // Approximations based on known AP coordinates
        if (latitude > 17.0 && latitude < 18.2) {
          detectedDistrict = "Visakhapatnam";
          detectedCity = "Visakhapatnam";
          detectedPincode = "530017";
        } else if (latitude >= 16.0 && latitude <= 17.0 && longitude < 81.0) {
          detectedDistrict = "NTR";
          detectedCity = "Vijayawada";
          detectedPincode = "520001";
        } else if (latitude >= 16.0 && latitude <= 16.6 && longitude >= 80.0 && longitude < 80.8) {
          detectedDistrict = "Guntur";
          detectedCity = "Guntur";
          detectedPincode = "522002";
        } else if (latitude < 14.0) {
          detectedDistrict = "Tirupati";
          detectedCity = "Tirupati";
          detectedPincode = "517501";
        }

        onLocationDetected({
          district: detectedDistrict,
          cityTownVillage: detectedCity,
          state: "Andhra Pradesh",
          pincode: detectedPincode,
          coordinates: { lat: latitude, lng: longitude },
        });

        setIsSuccess(true);
        setStatusMessage(`Location detected: ${detectedCity}, ${detectedDistrict} (AP)`);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        if (error.code === error.PERMISSION_DENIED) {
          setStatusMessage("Location access denied. Please fill in your address manually below.");
        } else {
          setStatusMessage("Could not retrieve GPS pin. Please type your delivery details below.");
        }
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="p-4 rounded-xl bg-surface border border-brandBorder space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gold-100 flex items-center justify-center text-gold-800 shrink-0 mt-0.5">
            <MapPin className="w-4 h-4 text-gold-700" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-burgundy-950">
              Optional Location Assistance
            </h5>
            <p className="text-[11px] text-brandText-secondary leading-relaxed">
              Allow location to auto-detect your district & town in Andhra Pradesh, or fill out the form manually.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={requestGPS}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-burgundy-50 border border-burgundy-200 text-burgundy-900 text-xs font-semibold hover:bg-burgundy-100 transition shrink-0"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Navigation className="w-3.5 h-3.5 text-burgundy-800" />
          )}
          <span>{loading ? "Locating..." : "Auto-Fill"}</span>
        </button>
      </div>

      {statusMessage && (
        <div
          className={`flex items-center gap-2 p-2.5 rounded-lg text-xs ${
            isSuccess
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-canvas text-brandText-secondary border border-brandBorder"
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-gold-600 shrink-0" />
          )}
          <span className="text-[11px]">{statusMessage}</span>
        </div>
      )}
    </div>
  );
}
