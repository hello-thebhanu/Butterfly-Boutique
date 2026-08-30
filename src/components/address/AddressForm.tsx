"use client";

import React, { useState } from "react";
import { User, Phone, MapPin, Building, Home, CheckCircle2 } from "lucide-react";
import { CustomerAddress, CustomerProfile } from "@/types";
import { ANDHRA_PRADESH_DISTRICTS } from "@/lib/constants";
import { validateIndianPhone, validatePincode } from "@/lib/utils";
import LocationPicker from "./LocationPicker";

interface AddressFormProps {
  profile: CustomerProfile | null;
  onSave: (data: {
    fullName: string;
    primaryPhone: string;
    alternativePhone1?: string;
    alternativePhone2?: string;
    address: CustomerAddress;
  }) => void;
  submitButtonText?: string;
}

export default function AddressForm({
  profile,
  onSave,
  submitButtonText = "Save & Proceed",
}: AddressFormProps) {
  const [fullName, setFullName] = useState(profile?.fullName || "");
  const [primaryPhone, setPrimaryPhone] = useState(
    profile?.primaryPhone || ""
  );
  const [altPhone1, setAltPhone1] = useState(
    profile?.alternativePhone1 || ""
  );
  const [altPhone2, setAltPhone2] = useState(
    profile?.alternativePhone2 || ""
  );

  const [houseFlat, setHouseFlat] = useState(
    profile?.address?.houseFlat || ""
  );
  const [street, setStreet] = useState(profile?.address?.street || "");
  const [area, setArea] = useState(profile?.address?.area || "");
  const [cityTownVillage, setCityTownVillage] = useState(
    profile?.address?.cityTownVillage || "Visakhapatnam"
  );
  const [district, setDistrict] = useState(
    profile?.address?.district || "Visakhapatnam"
  );
  const [state, setState] = useState(
    profile?.address?.state || "Andhra Pradesh"
  );
  const [pincode, setPincode] = useState(
    profile?.address?.pincode || "530017"
  );
  const [landmark, setLandmark] = useState(
    profile?.address?.landmark || ""
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleLocationDetected = (detected: Partial<CustomerAddress>) => {
    if (detected.district) setDistrict(detected.district);
    if (detected.cityTownVillage) setCityTownVillage(detected.cityTownVillage);
    if (detected.state) setState(detected.state);
    if (detected.pincode) setPincode(detected.pincode);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!primaryPhone.trim() || !validateIndianPhone(primaryPhone)) {
      newErrors.primaryPhone = "Please enter a valid 10-digit Indian phone number";
    }
    if (altPhone1 && !validateIndianPhone(altPhone1)) {
      newErrors.altPhone1 = "Invalid 10-digit alternative phone number";
    }
    if (altPhone2 && !validateIndianPhone(altPhone2)) {
      newErrors.altPhone2 = "Invalid 10-digit alternative phone number";
    }
    if (!houseFlat.trim()) newErrors.houseFlat = "Door/Flat/House number is required";
    if (!street.trim()) newErrors.street = "Street / Road name is required";
    if (!cityTownVillage.trim()) newErrors.cityTownVillage = "City/Town/Village is required";
    if (!district.trim()) newErrors.district = "District is required";
    if (!pincode.trim() || !validatePincode(pincode)) {
      newErrors.pincode = "Enter a valid 6-digit Indian pincode";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSave({
      fullName: fullName.trim(),
      primaryPhone: primaryPhone.trim(),
      alternativePhone1: altPhone1.trim() || undefined,
      alternativePhone2: altPhone2.trim() || undefined,
      address: {
        houseFlat: houseFlat.trim(),
        street: street.trim(),
        area: area.trim(),
        cityTownVillage: cityTownVillage.trim(),
        district,
        state,
        pincode: pincode.trim(),
        landmark: landmark.trim() || undefined,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* GPS Location Assistance */}
      <LocationPicker onLocationDetected={handleLocationDetected} />

      {/* Customer Contact Information */}
      <div className="bg-surface p-5 rounded-2xl border border-brandBorder space-y-4">
        <h4 className="font-serif text-sm font-bold text-burgundy-950 flex items-center gap-2">
          <User className="w-4 h-4 text-burgundy-800" />
          <span>Customer & Phone Details</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Name */}
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary">
              Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. S. Bhanu / Priya Sharma"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-canvas border text-xs focus:outline-none focus:border-burgundy-800 ${
                errors.fullName ? "border-rose-400" : "border-brandBorder"
              }`}
            />
            {errors.fullName && (
              <p className="text-[11px] text-rose-600">{errors.fullName}</p>
            )}
          </div>

          {/* Primary Phone */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary flex items-center justify-between">
              <span>Primary Phone (10-Digit) <span className="text-rose-600">*</span></span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-xs text-brandText-muted font-mono">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                value={primaryPhone}
                onChange={(e) => setPrimaryPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="9876543210"
                className={`w-full pl-12 pr-3.5 py-2.5 rounded-xl bg-canvas border text-xs font-mono focus:outline-none focus:border-burgundy-800 ${
                  errors.primaryPhone ? "border-rose-400" : "border-brandBorder"
                }`}
              />
            </div>
            {errors.primaryPhone && (
              <p className="text-[11px] text-rose-600">{errors.primaryPhone}</p>
            )}
          </div>

          {/* Alternative Phone 1 */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-secondary">
              Alternative Phone 1 (Optional)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-xs text-brandText-muted font-mono">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                value={altPhone1}
                onChange={(e) => setAltPhone1(e.target.value.replace(/\D/g, ""))}
                placeholder="Secondary contact"
                className={`w-full pl-12 pr-3.5 py-2.5 rounded-xl bg-canvas border text-xs font-mono focus:outline-none focus:border-burgundy-800 ${
                  errors.altPhone1 ? "border-rose-400" : "border-brandBorder"
                }`}
              />
            </div>
            {errors.altPhone1 && (
              <p className="text-[11px] text-rose-600">{errors.altPhone1}</p>
            )}
          </div>

          {/* Alternative Phone 2 */}
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-brandText-secondary">
              Alternative Phone 2 (Optional for backup delivery contact)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-xs text-brandText-muted font-mono">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                value={altPhone2}
                onChange={(e) => setAltPhone2(e.target.value.replace(/\D/g, ""))}
                placeholder="Emergency / Family phone"
                className={`w-full pl-12 pr-3.5 py-2.5 rounded-xl bg-canvas border text-xs font-mono focus:outline-none focus:border-burgundy-800 ${
                  errors.altPhone2 ? "border-rose-400" : "border-brandBorder"
                }`}
              />
            </div>
            {errors.altPhone2 && (
              <p className="text-[11px] text-rose-600">{errors.altPhone2}</p>
            )}
          </div>
        </div>
      </div>

      {/* Andhra Pradesh Delivery Address */}
      <div className="bg-surface p-5 rounded-2xl border border-brandBorder space-y-4">
        <h4 className="font-serif text-sm font-bold text-burgundy-950 flex items-center gap-2">
          <Home className="w-4 h-4 text-burgundy-800" />
          <span>Delivery Address (Andhra Pradesh)</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* House / Flat / Door No. */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary">
              House / Flat / Door No. <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              value={houseFlat}
              onChange={(e) => setHouseFlat(e.target.value)}
              placeholder="e.g. Flat 302, Sai Nilayam / D.No: 12-4-5"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-canvas border text-xs focus:outline-none focus:border-burgundy-800 ${
                errors.houseFlat ? "border-rose-400" : "border-brandBorder"
              }`}
            />
            {errors.houseFlat && (
              <p className="text-[11px] text-rose-600">{errors.houseFlat}</p>
            )}
          </div>

          {/* Street / Road */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary">
              Street / Road / Main Road <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="e.g. Beach Road / Gandhi Marg"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-canvas border text-xs focus:outline-none focus:border-burgundy-800 ${
                errors.street ? "border-rose-400" : "border-brandBorder"
              }`}
            />
            {errors.street && (
              <p className="text-[11px] text-rose-600">{errors.street}</p>
            )}
          </div>

          {/* Area / Colony / Village */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary">
              Area / Locality / Colony
            </label>
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. MVP Colony Sector 4"
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            />
          </div>

          {/* City / Town / Village */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary">
              City / Town / Village <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              value={cityTownVillage}
              onChange={(e) => setCityTownVillage(e.target.value)}
              placeholder="e.g. Visakhapatnam, Vijayawada, Guntur"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-canvas border text-xs focus:outline-none focus:border-burgundy-800 ${
                errors.cityTownVillage ? "border-rose-400" : "border-brandBorder"
              }`}
            />
            {errors.cityTownVillage && (
              <p className="text-[11px] text-rose-600">{errors.cityTownVillage}</p>
            )}
          </div>

          {/* District Dropdown (26 AP Districts) */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary">
              District (Andhra Pradesh) <span className="text-rose-600">*</span>
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800 text-brandText-primary"
            >
              {ANDHRA_PRADESH_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Pincode */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brandText-primary">
              Pincode (6-Digit) <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
              placeholder="530017"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-canvas border text-xs font-mono focus:outline-none focus:border-burgundy-800 ${
                errors.pincode ? "border-rose-400" : "border-brandBorder"
              }`}
            />
            {errors.pincode && (
              <p className="text-[11px] text-rose-600">{errors.pincode}</p>
            )}
          </div>

          {/* Landmark */}
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold text-brandText-secondary">
              Landmark (Optional, for easier delivery)
            </label>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g. Near AS Raja Grounds / Opposite SBI ATM"
              className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-brandBorder text-xs focus:outline-none focus:border-burgundy-800"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        type="submit"
        className="w-full py-3.5 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs sm:text-sm font-semibold hover:bg-burgundy-800 transition shadow-sm flex items-center justify-center gap-2"
      >
        <CheckCircle2 className="w-4 h-4 text-gold-400" />
        <span>{submitButtonText}</span>
      </button>
    </form>
  );
}
