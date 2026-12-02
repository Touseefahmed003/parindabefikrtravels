import React, { useState } from "react";
import { TourPackage } from "../types";

import {
  X,
  Clock,
  Users,
  MapPin,
  Calendar,
  Star,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Send,
  Car,
  Hotel,
  Utensils,
  Mountain,
  Backpack,
  ShieldCheck,
  Camera,
  Heart,
  Share2
} from "lucide-react";

interface PackageDetailModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
  onBookNow: (pkgId: string) => void;
}

const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  pkg,
  onClose,
  onBookNow,
}) => {

  const [activeTab, setActiveTab] = useState<
    "overview" |
    "itinerary" |
    "destinations" |
    "gallery" |
    "included"
  >("overview");

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!pkg) return null;

  return (

<div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex justify-center items-center p-4">

<div className="relative w-full max-w-7xl h-[95vh] overflow-hidden rounded-[30px] bg-white dark:bg-slate-950 shadow-[0_30px_80px_rgba(0,0,0,.45)] flex flex-col">

{/* ===========================================
 HERO
=========================================== */}

<div className="relative h-[150px] md:h-[170px] overflow-hidden">

  {/* Background Image */}
  <img
    src={pkg.image}
    alt={pkg.title}
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/20" />

  {/* Close Button */}
  <button
    onClick={onClose}
    className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-red-600 transition"
  >
    <X className="w-5 h-5" />
  </button>

  {/* Hero Content */}
  <div className="absolute top-3 left-5 right-16 z-20 text-white">

    {/* Destination & Difficulty */}
    <div className="flex flex-wrap gap-2">

      <span className="px-3 py-1 rounded-full bg-red-600 text-xs font-semibold">
        {pkg.destination}
      </span>

      <span className="px-3 py-1 rounded-full bg-yellow-400 text-black text-xs font-bold">
        {pkg.difficulty}
      </span>

    </div>

    {/* Package Title */}
    <h1 className="mt-3 text-2xl md:text-3xl lg:text-4xl font-black leading-tight max-w-4xl">
      {pkg.title}
    </h1>

    {/* Package Stats */}
    <div className="flex flex-wrap items-center gap-5 mt-4 text-sm">

      <div className="flex items-center gap-2">
        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        <span>{pkg.rating}</span>
      </div>

      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <span>{pkg.duration}</span>
      </div>

      <div className="flex items-center gap-2">
        <Users className="w-4 h-4" />
        <span>{pkg.groupSize}</span>
      </div>

      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4" />
        <span> Next Departure {pkg.nextDeparture}</span>
      </div>

    </div>

  </div>

</div>

{/* ===========================================
 QUICK INFO
=========================================== */}

<div className="px-3 -mt-3 relative z-20">

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1.5">

    {/* Transport */}
    <div className="rounded-md bg-white dark:bg-slate-900 shadow-sm px-2 py-2 text-center">
      <Car className="w-3.5 h-3.5 mx-auto text-red-600 mb-0.5" />
      <h4 className="font-semibold text-[10px] leading-none">
        Transport
      </h4>
      <p className="text-[10px] leading-3 text-slate-500 mt-0.5">
        {pkg.transport}
      </p>
    </div>

    {/* Hotel */}
    <div className="rounded-md bg-white dark:bg-slate-900 shadow-sm px-2 py-2 text-center">
      <Hotel className="w-3.5 h-3.5 mx-auto text-red-600 mb-0.5" />
      <h4 className="font-semibold text-[10px] leading-none">
        Hotel
      </h4>
      <p className="text-[10px] leading-3 text-slate-500 mt-0.5">
        {pkg.accommodation}
      </p>
    </div>

    {/* Meals */}
    <div className="rounded-md bg-white dark:bg-slate-900 shadow-sm px-2 py-2 text-center">
      <Utensils className="w-3.5 h-3.5 mx-auto text-red-600 mb-0.5" />
      <h4 className="font-semibold text-[10px] leading-none">
        Meals
      </h4>
      <p className="text-[10px] leading-3 text-slate-500 mt-0.5">
        {pkg.meals}
      </p>
    </div>

    {/* Elevation */}
    <div className="rounded-md bg-white dark:bg-slate-900 shadow-sm px-2 py-2 text-center">
      <Mountain className="w-3.5 h-3.5 mx-auto text-red-600 mb-0.5" />
      <h4 className="font-semibold text-[10px] leading-none">
        Elevation
      </h4>
      <p className="text-[10px] leading-3 text-slate-500 mt-0.5">
        {pkg.elevation}
      </p>
    </div>

    {/* Best Season */}
    <div className="rounded-md bg-white dark:bg-slate-900 shadow-sm px-2 py-2 text-center">
      <Calendar className="w-3.5 h-3.5 mx-auto text-red-600 mb-0.5" />
      <h4 className="font-semibold text-[10px] leading-none">
        Best Season
      </h4>
      <p className="text-[10px] leading-3 text-slate-500 mt-0.5">
        {pkg.bestSeason}
      </p>
    </div>

    {/* Group Size */}
    <div className="rounded-md bg-white dark:bg-slate-900 shadow-sm px-2 py-2 text-center">
      <Users className="w-3.5 h-3.5 mx-auto text-red-600 mb-0.5" />
      <h4 className="font-semibold text-[10px] leading-none">
        Group Size
      </h4>
      <p className="text-[10px] leading-3 text-slate-500 mt-0.5">
        {pkg.groupSize}
      </p>
    </div>

  </div>

</div>

{/* ===========================================
 TABS
=========================================== */}

<div className="sticky top-0 mt-3 bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800 z-20">

  <div className="flex overflow-x-auto scrollbar-hide">

    {["overview", "itinerary", "destinations", "gallery", "included"].map((tab) => (

      <button
        key={tab}
        onClick={() => setActiveTab(tab as any)}
        className={`flex-1 py-3 text-sm lg:text-base font-semibold capitalize border-b-2 whitespace-nowrap transition-all duration-200 ${
          activeTab === tab
            ? "border-red-600 text-red-600"
            : "border-transparent text-slate-600 dark:text-slate-300 hover:text-red-600"
        }`}
      >
        {tab}
      </button>

    ))}

  </div>

</div>

{/* ===========================================
 BODY
=========================================== */}

<div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">

{/* ===========================================
 OVERVIEW
=========================================== */}

{activeTab === "overview" && (
  <div className="space-y-5">

    {/* About */}
    <div>
      <h2 className="text-xl font-semibold mb-3">
        About This Tour
      </h2>

      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
        {pkg.description}
      </p>
    </div>

    {/* Tour Highlights */}
    <div>
      <h2 className="text-xl font-semibold mb-5">
        Tour Highlights
      </h2>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">

        {pkg.highlights.map((item, index) => (

          <div
            key={index}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-md hover:shadow-lg transition p-4"
          >

            <CheckCircle2 className="w-6 h-6 text-red-600 mb-3"/>

            <h3 className="font-semibold text-base leading-6">
              {item}
            </h3>

          </div>

        ))}

      </div>

    </div>

  </div>
)}

{/* ===========================================
 ITINERARY
=========================================== */}

{activeTab === "itinerary" && (

<div className="space-y-4">

  <div>

    <h2 className="text-xl font-semibold mb-2">
      Day by Day Itinerary
    </h2>

    <p className="text-sm text-slate-500">
      A carefully planned journey for an unforgettable experience.
    </p>

  </div>

  <div className="relative">

    {/* Timeline */}
    <div className="absolute left-5 top-0 bottom-0 w-0.5 rounded-full bg-red-200" />

    <div className="space-y-4">

      {pkg.itinerary.map((day) => (

        <div
          key={day.day}
          className="relative flex gap-5"
        >

          {/* Day Circle */}
          <div className="relative z-10">

            <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
              {day.day}
            </div>

          </div>

          {/* Card */}
          <div className="flex-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 shadow hover:shadow-lg transition">

            <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold mb-3">
              DAY {day.day}
            </span>

            <h3 className="text-lg font-semibold mb-2">
              {day.title}
            </h3>

            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
              {day.description}
            </p>

          </div>

        </div>

      ))}

    </div>

  </div>

</div>

)}

{/* ===========================================
 DESTINATIONS
=========================================== */}

{activeTab === "destinations" && (

<div className="space-y-4">

  <div>

    <h2 className="text-xl font-semibold mb-2">
      Major Destinations
    </h2>

    <p className="text-sm text-slate-500">
      Explore the breathtaking locations included in this adventure.
    </p>

  </div>

  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

    {pkg.destinationGallery?.map((place) => (

      <div
        key={place.id}
        className="group rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow hover:shadow-xl transition-all duration-300"
      >

        {/* Image */}
        <div className="relative h-36 md:h-40 overflow-hidden">

          <img
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"/>

          <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-red-600 hover:text-white flex items-center justify-center transition">

            <Heart className="w-4 h-4"/>

          </button>

          <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs flex items-center gap-1">

            <Camera className="w-3 h-3"/>

            Scenic Spot

          </div>

        </div>

        {/* Content */}
        <div className="p-3">

          <h3 className="text-base font-semibold leading-5">
            {place.name}
          </h3>

          <p className="text-xs text-slate-500 mt-1 leading-5">
            {place.shortDescription}
          </p>

          <button className="mt-3 w-full rounded-md bg-gradient-to-r from-red-600 to-amber-500 text-white py-2 text-xs font-medium">

            Explore Destination

          </button>

        </div>

      </div>

    ))}

  </div>

</div>

)}

{/* ===========================================
 GALLERY
=========================================== */}

{activeTab === "gallery" && (

<div className="space-y-4">

  <div>

    <h2 className="text-xl font-semibold mb-2">
      Travel Gallery
    </h2>

    <p className="text-sm text-slate-500">
      A glimpse of the unforgettable experiences waiting for you.
    </p>

  </div>

  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">

    {pkg.gallery.map((img, index) => (

      <div
        key={index}
        onClick={() => setSelectedImage(img)}
        className="group relative overflow-hidden rounded-xl shadow cursor-pointer"
      >

        <img
          src={img}
          alt={`${pkg.title}-${index}`}
          className="w-full h-33 object-cover group-hover:scale-105 transition duration-500"
        />

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-300"/>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">

          <div className="bg-white rounded-full p-2.5 shadow-lg">

            <Camera className="w-5 h-5 text-red-600"/>

          </div>

        </div>

      </div>

    ))}

  </div>

</div>

)}

{/* ===========================================
 IMAGE LIGHTBOX
=========================================== */}

{selectedImage && (

<div
  onClick={() => setSelectedImage(null)}
  className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
>

  <button
    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white hover:bg-red-600 hover:text-white transition"
  >
    <X className="w-5 h-5 mx-auto"/>
  </button>

  <img
    src={selectedImage}
    className="max-w-[92%] max-h-[88%] rounded-xl shadow-2xl"
  />

</div>

)}

{/* ===========================================
 INCLUDED
=========================================== */}

{activeTab === "included" && (

<div className="space-y-4">

  <div>

    <h2 className="text-xl font-semibold">
      What's Included
    </h2>

    <p className="text-sm text-slate-500 mt-1">
      Everything covered in your package.
    </p>

  </div>

  <div className="grid lg:grid-cols-2 gap-5">

    {/* INCLUDED */}

    <div className="rounded-xl border border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-white dark:from-green-950 dark:to-slate-900 p-5 shadow">

      <div className="flex items-center gap-2 mb-5">

        <CheckCircle2 className="w-6 h-6 text-green-600"/>

        <h3 className="text-xl font-bold">
          Included
        </h3>

      </div>

      <div className="space-y-3">

        {pkg.includedServices.map((item, index) => (

          <div
            key={index}
            className="flex items-start gap-3"
          >

            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"/>

            <span className="text-sm text-slate-700 dark:text-slate-300">
              {item}
            </span>

          </div>

        ))}

      </div>

    </div>

{/* EXCLUDED */}

<div className="rounded-xl border border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-white dark:from-red-950 dark:to-slate-900 p-5 shadow">

  <div className="flex items-center gap-2 mb-5">

    <XCircle className="w-6 h-6 text-red-600"/>

    <h3 className="text-xl font-bold">
      Excluded
    </h3>

  </div>

  <div className="space-y-3">

    {pkg.excludedServices.map((item, index) => (

      <div
        key={index}
        className="flex items-start gap-3"
      >

        <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"/>

        <span className="text-sm text-slate-700 dark:text-slate-300">
          {item}
        </span>

      </div>

    ))}

  </div>

</div>

</div>

{/* ===========================================
 THINGS TO CARRY
=========================================== */}

<div>

  <h2 className="text-xl font-semibold mb-5">
    Things To Carry
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">

    {pkg.thingsToCarry?.map((item, index) => (

      <div
        key={index}
        className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow p-4 text-center hover:shadow-lg transition"
      >

        <Backpack className="w-7 h-7 mx-auto text-red-600 mb-2"/>

        <p className="text-sm font-medium">
          {item}
        </p>

      </div>

    ))}

  </div>

</div>

{/* ===========================================
 CANCELLATION POLICY
=========================================== */}

<div className="rounded-xl bg-blue-50 dark:bg-slate-900 border border-blue-200 dark:border-slate-700 p-5 shadow">

  <div className="flex gap-3">

    <ShieldCheck className="w-8 h-8 text-blue-600 flex-shrink-0"/>

    <div>

      <h3 className="text-xl font-bold mb-2">
        Cancellation Policy
      </h3>

      <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
        {pkg.cancellationPolicy}
      </p>

    </div>

  </div>

</div>

</div>

)}

</div>

{/* ===========================================
 STICKY FOOTER
=========================================== */}

<div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-1.5">

  <div className="flex items-center justify-between gap-2 flex-wrap">

    {/* Price */}
    <div>

      <p className="text-[9px] text-slate-500">
        Starting From
      </p>

      <div className="flex items-center gap-1.5">

        <h2 className="text-xl font-extrabold text-red-600 leading-none">
          PKR {pkg.pricePKR.toLocaleString()}
        </h2>

        {pkg.origPricePKR && (
          <span className="line-through text-[10px] text-slate-400">
            PKR {pkg.origPricePKR.toLocaleString()}
          </span>
        )}

      </div>

      <div className="flex items-center gap-1 mt-0.5">

        

      </div>

    </div>

    {/* Buttons */}
    <div className="flex items-center gap-1.5">

      <button className="w-8 h-8 rounded-md border border-slate-300 dark:border-slate-700 flex items-center justify-center hover:bg-red-600 hover:text-white transition">
        <Heart className="w-3.5 h-3.5"/>
      </button>

      <button className="w-8 h-8 rounded-md border border-slate-300 dark:border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:text-white transition">
        <Share2 className="w-3.5 h-3.5"/>
      </button>

      <a
        href={`https://wa.me/923417451712?text=Hello! I want to book ${pkg.title}`}
        target="_blank"
        rel="noreferrer"
        className="px-3 h-8 rounded-md bg-green-600 hover:bg-green-700 text-white flex items-center gap-1 text-[11px] font-medium"
      >
        <Send className="w-3 h-3"/>
        WhatsApp
      </a>

      <button
        onClick={() => onBookNow(pkg.id)}
        className="px-4 h-8 rounded-md bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white text-[11px] font-semibold hover:scale-105 transition"
      >
        BOOK NOW
      </button>

    </div>

  </div>

</div>

</div>

</div>

);

};

export default PackageDetailModal;