import React, { useState, useEffect } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import VirtualCalculator from './VirtualCalculator';
import { isSupabaseConfigured, supabase } from './lib/supabase';

// EXPLICIT 60-DAY CIVIL ENGINEERING COMPLETE TRACKING MATRIX
const civilScheduleData = [
  // --- ENVIRONMENTAL ENGINEERING ---
  {
    day: 1, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-01]",
    chapterDetails: "Chapter 1: Water Demand, Chapter 2: Sources & Conveyances Water, Chapter 3: Quality Control of Water"
  },
  {
    day: 2, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-01]",
    chapterDetails: "Chapter 4: Plain Sedimentation, Chapter 5: Coagulation, Chapter 6: Filtration"
  },
  {
    day: 3, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-01]",
    chapterDetails: "Chapter 7: Disinfection, Chapter 8: Miscellaneous Water Treatment, Chapter 9: Distribution System"
  },
  {
    day: 4, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-01]",
    chapterDetails: "Chapter 10: Design of Sewers & Construction, Chapter 11: Quality characteristics of Sewage, Chapter 12: Treatment of Sewage"
  },
  {
    day: 5, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-01]",
    chapterDetails: "Chapter 13: Activated Sludge Process, Chapter 14: Trickling Filters"
  },
  {
    day: 6, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-02]",
    chapterDetails: "Chapter 15: Sludge Digestion, Chapter 16: Oxidation Ponds"
  },
  {
    day: 7, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-02]",
    chapterDetails: "Chapter 17: Disposing of the Sewage Effluents, Chapter 18: Solid Waste Management"
  },
  {
    day: 8, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-02]",
    chapterDetails: "Chapter 19: Air Pollution, Chapter 20: Noise Pollution"
  },
  {
    day: 9, subject: "Environmental Engineering",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-02]",
    chapterDetails: "Chapter 21: Full Comprehensive Subject Revision Block & Spaced Repetition of Water/Sewage PYQs",
    milestone: "Environmental Engineering Block Completed!"
  },

  // --- TRANSPORTATION ENGINEERING ---
  {
    day: 10, subject: "Transportation Engineering",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-02]",
    chapterDetails: "Chapter 1: Highway Planning & Alignments, Chapter 2: Cross-Sectional Geometric Design Elements"
  },
  {
    day: 11, subject: "Transportation Engineering",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-03]",
    chapterDetails: "Chapter 2: Sight Distance Design Models (SSD, OSD, and Intersecting Sight Distances)"
  },
  {
    day: 12, subject: "Transportation Engineering",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-03]",
    chapterDetails: "Chapter 2: Horizontal Alignment Layouts: Super-elevation, Extra Widening, & Transition Curves"
  },
  {
    day: 13, subject: "Transportation Engineering",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-03]",
    chapterDetails: "Chapter 2: Vertical Alignments: Design Metrics for Summit Curves and Valley Curves"
  },
  {
    day: 14, subject: "Transportation Engineering",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-03]",
    chapterDetails: "Chapter 3: Traffic Engineering: Speed-Flow-Density Relations & Signal Design (Webster's Method)"
  },
  {
    day: 15, subject: "Transportation Engineering",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-03]",
    chapterDetails: "Chapter 4: Pavement Design Materials: CBR Testing, Marshall Stability, & Bitumen Properties"
  },
  {
    day: 16, subject: "Transportation Engineering",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-04]",
    chapterDetails: "Chapter 5: Structural Layer Design of Flexible Pavements, Chapter 6: Rigid Pavement Stress Analysis",
    milestone: "Transportation Engineering Block Completed!"
  },

  // --- SOIL MECHANICS & GEOTECHNICAL ENGINEERING ---
  {
    day: 17, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-04]",
    chapterDetails: "Chapter 1: Three-Phase Soil System Properties & Weight-Volume Relationships"
  },
  {
    day: 18, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-04]",
    chapterDetails: "Chapter 2: Index Properties & Soil Classification Systems (USCS & IS Indian Standard)"
  },
  {
    day: 19, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-04]",
    chapterDetails: "Chapter 3: Soil Permeability, Seepage Analysis, Flow Net Construction & Quicksand Criteria"
  },
  {
    day: 20, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-04]",
    chapterDetails: "Chapter 4: Effective Stress Principle & Stress Distribution (Boussinesq & Westergaard Equations)"
  },
  {
    day: 21, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-05]",
    chapterDetails: "Chapter 5: Soil Compaction Mechanics & Laboratory Evaluation Curves"
  },
  {
    day: 22, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-05]",
    chapterDetails: "Chapter 6: One-Dimensional Consolidation Settlement Theory (Terzaghi's Spring Model Parameters)"
  },
  {
    day: 23, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-05]",
    chapterDetails: "Chapter 7: Shear Strength Evaluation: Mohr-Coulomb Failure Criteria & Triaxial Tests"
  },
  {
    day: 24, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-05]",
    chapterDetails: "Chapter 8: Earth Pressure Theories: Active and Passive Conditions (Rankine & Coulomb Models)"
  },
  {
    day: 25, subject: "Soil Mechanics & Geotechnical Eng",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-05]",
    chapterDetails: "Chapter 9: Shallow Foundation Bearing Capacity Theories, Chapter 10: Deep Foundations & Pile Load Carrying Capacity",
    milestone: "Geotechnical Engineering Core Completed!"
  },

  // --- GEOMATICS ENGINEERING (SURVEYING) ---
  {
    day: 26, subject: "Geomatics Engineering (Surveying)",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-06]",
    chapterDetails: "Chapter 1: Principles of Surveying & Linear Measurement Corrections"
  },
  {
    day: 27, subject: "Geomatics Engineering (Surveying)",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-06]",
    chapterDetails: "Chapter 2: Compass Surveying: Local Attraction Adjustment & Interior Angle Computations"
  },
  {
    day: 28, subject: "Geomatics Engineering (Surveying)",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-06]",
    chapterDetails: "Chapter 3: Theodolite Traversing: Bowditch & Transit Rule Adjustments for Closing Errors"
  },
  {
    day: 29, subject: "Geomatics Engineering (Surveying)",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-06]",
    chapterDetails: "Chapter 4: Levelling Operations: Rise & Fall Methods, Reciprocal Levelling, & Curvature Corrections"
  },
  {
    day: 30, subject: "Geomatics Engineering (Surveying)",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-06]",
    chapterDetails: "Chapter 5: Contouring Features & Tacheometry Systems, Chapter 6: Setting Out Curves Layouts"
  },
  {
    day: 31, subject: "Geomatics Engineering (Surveying)",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-07]",
    chapterDetails: "Chapter 7: Advanced Photogrammetry Calculations, Chapter 8: Remote Sensing, GIS, & GPS Mapping"
  },
  {
    day: 32, subject: "Geomatics Engineering (Surveying)",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-07]",
    chapterDetails: "Chapter 9: Full Traverse Balancing Practice, Error Adjustments, & Levelling Field Notes Review",
    milestone: "Geomatics Engineering Block Completed!"
  },

  // --- SOLID MECHANICS (SOM) ---
  {
    day: 33, subject: "Solid Mechanics (SOM)",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-07]",
    chapterDetails: "Chapter 1: Simple Stress and Strain Relationships, Elastic Constants, & Thermal Expansion Stresses"
  },
  {
    day: 34, subject: "Solid Mechanics (SOM)",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-07]",
    chapterDetails: "Chapter 2: Principal Stresses and Strains Analysis, Analytical & Mohr's Circle Frameworks"
  },
  {
    day: 35, subject: "Solid Mechanics (SOM)",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-07]",
    chapterDetails: "Chapter 3: Shear Force Diagrams (SFD) & Bending Moment Diagrams (BMD) for Determinate Beams"
  },
  {
    day: 36, subject: "Solid Mechanics (SOM)",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-08]",
    chapterDetails: "Chapter 4: Pure Flexural Bending Theory, Beam Section Modulus, & Stress Distribution Profiles"
  },
  {
    day: 37, subject: "Solid Mechanics (SOM)",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-08]",
    chapterDetails: "Chapter 5: Transverse Shear Stress Distribution across Circular, Rectangular, & Structural Flanged Beams"
  },
  {
    day: 38, subject: "Solid Mechanics (SOM)",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-08]",
    chapterDetails: "Chapter 6: Beam Deflections: Double Integration, Macaulay's Method, & Moment-Area Theorems"
  },
  {
    day: 39, subject: "Solid Mechanics (SOM)",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-08]",
    chapterDetails: "Chapter 7: Torsion of Circular Shafts & Springs, Chapter 8: Euler's Column Buckling Load Analysis",
    milestone: "Solid Mechanics Block Completed!"
  },

  // --- STRUCTURAL ANALYSIS (SA) ---
  {
    day: 40, subject: "Structural Analysis (SA)",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-08]",
    chapterDetails: "Chapter 1: Static and Kinematic Indeterminacy of Beams, Trusses, & Rigid Frames"
  },
  {
    day: 41, subject: "Structural Analysis (SA)",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-09]",
    chapterDetails: "Chapter 2: Influence Line Diagrams (ILD) for Determinate Beams and Bridge Trusses"
  },
  {
    day: 42, subject: "Structural Analysis (SA)",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-09]",
    chapterDetails: "Chapter 3: Muller-Breslau Principle for Indeterminate Beam Structure Configurations"
  },
  {
    day: 43, subject: "Structural Analysis (SA)",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-09]",
    chapterDetails: "Chapter 4: Analysis of Two-Hinged Arches, Three-Hinged Arches, & Structural Suspension Cables"
  },
  {
    day: 44, subject: "Structural Analysis (SA)",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-09]",
    chapterDetails: "Chapter 5: Displacement Methods: Slope-Deflection Equations & Moment Distribution Computations"
  },
  {
    day: 45, subject: "Structural Analysis (SA)",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-09]",
    chapterDetails: "Chapter 6: Force Methods of Structural Analysis & Strain Energy Energy Theorems"
  },
  {
    day: 46, subject: "Structural Analysis (SA)",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-10]",
    chapterDetails: "Chapter 7: Matrix Methods of Structural Analysis: Element Stiffness and Flexibility Matrices",
    milestone: "Structural Analysis Block Completed!"
  },

  // --- REINFORCED CEMENT CONCRETE (RCC) ---
  {
    day: 47, subject: "Reinforced Cement Concrete (RCC)",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-10]",
    chapterDetails: "Chapter 1: Design Philosophy Fundamentals: Working Stress Method vs Limit State Design"
  },
  {
    day: 48, subject: "Reinforced Cement Concrete (RCC)",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-10]",
    chapterDetails: "Chapter 2: Limit State Design of Singly Reinforced Rectangular Beams under Flexure"
  },
  {
    day: 49, subject: "Reinforced Cement Concrete (RCC)",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-10]",
    chapterDetails: "Chapter 3: Limit State Design of Doubly Reinforced Beams & Flanged T/L Beam Cross-Sections"
  },
  {
    day: 50, subject: "Reinforced Cement Concrete (RCC)",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-10]",
    chapterDetails: "Chapter 4: Limit State Design for Shear & Torsion: Stirrups & Development Length Layouts"
  },
  {
    day: 51, subject: "Reinforced Cement Concrete (RCC)",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-11]",
    chapterDetails: "Chapter 5: Structural Design of One-Way and Two-Way Solid Floor Slabs"
  },
  {
    day: 52, subject: "Reinforced Cement Concrete (RCC)",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-11]",
    chapterDetails: "Chapter 6: Design of Short Columns under Axially Concentric and Eccentric Compression Loads"
  },
  {
    day: 53, subject: "Reinforced Cement Concrete (RCC)",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-11]",
    chapterDetails: "Chapter 7: Introduction to Prestressed Concrete: Methods, Anchorages, & Immediate/Delayed Losses",
    milestone: "Reinforced Cement Concrete Block Completed!"
  },

  // --- FLUID MECHANICS & HYDRAULICS ---
  {
    day: 54, subject: "Fluid Mechanics & Hydraulics",
    mathTask: "Linear Algebra: Matrix Determinants, Eigenvalues, Eigenvectors & Systems of Equations",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-11]",
    chapterDetails: "Chapter 1: Fluid Properties: Density, Newton's Law of Viscosity, Surface Tension, & Capillarity"
  },
  {
    day: 55, subject: "Fluid Mechanics & Hydraulics",
    mathTask: "Calculus: Limits, Continuity, Partial Derivatives, Maxima/Minima & Definite Integrals",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-11]",
    chapterDetails: "Chapter 2: Fluid Statics: Pressure Measurements, Hydrostatic Forces, & Buoyancy Calculations"
  },
  {
    day: 56, subject: "Fluid Mechanics & Hydraulics",
    mathTask: "Vector Calculus: Gradient, Divergence, Curl, Line/Surface Integrals & Green/Stokes Theorems",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-12]",
    chapterDetails: "Chapter 3: Fluid Kinematics: Continuity Equation, Velocity Potential, & Stream Functions"
  },
  {
    day: 57, subject: "Fluid Mechanics & Hydraulics",
    mathTask: "Differential Equations: First-Order Linear Equations & Higher-Order Constant Coefficient Forms",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-12]",
    chapterDetails: "Chapter 4: Fluid Dynamics: Euler's Equation, Bernoulli's Theorem, Venturimeter & Orifice Meters"
  },
  {
    day: 58, subject: "Fluid Mechanics & Hydraulics",
    mathTask: "Complex Variables: Cauchy-Riemann Equations, Taylor/Laurent Series & Residue Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-12]",
    chapterDetails: "Chapter 5: Flow Through Pipes: Darcy-Weisbach Equation, Friction Factors, Major & Minor Head Losses"
  },
  {
    day: 59, subject: "Fluid Mechanics & Hydraulics",
    mathTask: "Probability & Statistics: Conditional Probability, Mean, Median, Mode & Normal Distributions",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-12]",
    chapterDetails: "Chapter 6: Boundary Layer Theory: Growth, Laminar/Turbulent Separation, & Drag Force Controls"
  },
  {
    day: 60, subject: "Fluid Mechanics & Hydraulics",
    mathTask: "Numerical Methods: Newton-Raphson, Trapezoidal Rule & Simpson's Rule Integration",
    aptitudeTask: "1x Quantitative Target Model, 1x Logical Deduction Target, 1x Spatial Visualization Pattern [Set GA-12]",
    chapterDetails: "Day 60: Final Technical Core Milestone Achieved! Launch Full Test Series Mock Elements Instantly.",
    milestone: "60-Day Technical Core Syllabus Fully Completed!"
  }
];

const defaultDayLogs = {
  watchedVideos: false,
  shortNotes: false,
  pyqsDone: false,
  remarks: ''
};

const normalizeProgress = (value) => {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.min(60, Math.max(1, Math.floor(value)));
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsedValue = Number(value);
    if (Number.isFinite(parsedValue)) {
      return Math.min(60, Math.max(1, Math.floor(parsedValue)));
    }
  }

  return 1;
};

const normalizeUser = (user, index) => ({
  ...user,
  username: user?.username || `student${index + 1}`,
  password: user?.password || '',
  name: user?.name || user?.username || `Student ${index + 1}`,
  progress: normalizeProgress(user?.progress),
  journeyStarted: Boolean(user?.journeyStarted),
  startDate: user?.startDate || '',
  selectedDay: normalizeProgress(user?.selectedDay || user?.progress)
});

export default function App() {
  const [screen, setScreen] = useState('intro'); // intro -> auth -> dashboard -> admin
  const [isRegisteredMode, setIsRegisteredMode] = useState(true);

  const [users, setUsers] = useState(() => {
    if (typeof window === 'undefined') {
      return [
        { username: 'student1', password: 'password123', name: 'Student One', progress: 12 },
        { username: 'student2', password: 'password456', name: 'Student Two', progress: 42 }
      ];
    }

    try {
      const savedUsers = window.localStorage.getItem('gate_tracker_users');
      if (savedUsers) {
        const parsedUsers = JSON.parse(savedUsers);
        if (Array.isArray(parsedUsers) && parsedUsers.length > 0) {
          return parsedUsers.map((user, index) => normalizeUser(user, index));
        }
      }

      const legacyUsers = window.localStorage.getItem('gateTrackerAccounts');
      if (legacyUsers) {
        const parsedLegacyUsers = JSON.parse(legacyUsers);
        if (Array.isArray(parsedLegacyUsers) && parsedLegacyUsers.length > 0) {
          return parsedLegacyUsers.map((user, index) => normalizeUser(user, index));
        }
      }
    } catch (error) {
      console.error('Unable to load saved users:', error);
    }

    return [
      { username: 'student1', password: 'password123', name: 'Student One', progress: 12 },
      { username: 'student2', password: 'password456', name: 'Student Two', progress: 42 }
    ];
  });

  const accounts = users;
  const setAccounts = setUsers;
  
  const [currentUser, setCurrentUser] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authNotification, setAuthNotification] = useState('');
  const [adminNotification, setAdminNotification] = useState('');
  const [newAccountUsername, setNewAccountUsername] = useState('');
  const [newAccountPassword, setNewAccountPassword] = useState('');

  const [startDate, setStartDate] = useState('');
  const [journeyStarted, setJourneyStarted] = useState(false);
  const [selectedDay, setSelectedDay] = useState(1);
  const [sessionReady, setSessionReady] = useState(false);
  const [hasPersistentSession, setHasPersistentSession] = useState(false);
  
  const [logs, setLogs] = useState(defaultDayLogs);
  const [countdownString, setCountdownString] = useState('');
  const [landingTimerText, setLandingTimerText] = useState('');
  const [focusTimerVisible, setFocusTimerVisible] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(25);

  const persistAccounts = async (nextAccounts) => {
    if (typeof window === 'undefined') return;

    try {
      const normalizedAccounts = nextAccounts.map((account, index) => normalizeUser(account, index));
      window.localStorage.setItem('gate_tracker_users', JSON.stringify(normalizedAccounts));
      window.localStorage.setItem('gateTrackerAccounts', JSON.stringify(normalizedAccounts));

      // ONLY Sync to cloud if Supabase is connected AND a user is actually logged in
      if (isSupabaseConfigured && supabase && currentUser) {
        const activeAccount = normalizedAccounts.find(acc => acc.username === currentUser);
        
        if (activeAccount) {
          const { error } = await supabase.from('users').upsert(
            {
              username: activeAccount.username,
              password: activeAccount.password,
              name: activeAccount.name,
              progress: activeAccount.progress,
              journey_started: Boolean(activeAccount.journeyStarted),
              start_date: activeAccount.startDate || null,
              selected_day: activeAccount.selectedDay || 1,
              day_logs: activeAccount.dayLogs || {} // Saves logs cleanly as a native JSON structure
            },
            { onConflict: 'username' }
          );

          if (error) {
            console.error('Supabase cloud sync failed:', error);
          }
        }
      }

        if (error) {
          console.error('Unable to sync accounts with Supabase:', error);
        }
      }
    } catch (error) {
      console.error('Unable to save accounts:', error);
    }
  };
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [focusTimeLeft, setFocusTimeLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const savedUsers = window.localStorage.getItem('gate_tracker_users');
      let resolvedAccounts = [
        { username: 'student1', password: 'password123', name: 'Student One', progress: 12, journeyStarted: false, startDate: '', selectedDay: 1 },
        { username: 'student2', password: 'password456', name: 'Student Two', progress: 42, journeyStarted: false, startDate: '', selectedDay: 1 }
      ];

      if (savedUsers) {
        const parsedUsers = JSON.parse(savedUsers);
        if (Array.isArray(parsedUsers) && parsedUsers.length > 0) {
          resolvedAccounts = parsedUsers;
        }
      } else {
        const legacyUsers = window.localStorage.getItem('gateTrackerAccounts');
        if (legacyUsers) {
          const parsedLegacyUsers = JSON.parse(legacyUsers);
          if (Array.isArray(parsedLegacyUsers) && parsedLegacyUsers.length > 0) {
            resolvedAccounts = parsedLegacyUsers;
          }
        }
      }

      setAccounts(resolvedAccounts);
      persistAccounts(resolvedAccounts);

      const savedSession = window.localStorage.getItem('gateTrackerSession');
      if (savedSession) {
        const parsedSession = JSON.parse(savedSession);

        if (parsedSession?.currentUser) {
          const storedAccount = resolvedAccounts.find(account => account.username === parsedSession.currentUser);
          setCurrentUser(parsedSession.currentUser);
          
          const targetDay = normalizeProgress(storedAccount?.selectedDay || parsedSession.selectedDay || 1);
          setSelectedDay(targetDay);
          setStartDate(storedAccount?.startDate || '');
          setJourneyStarted(Boolean(storedAccount?.journeyStarted));
          
          if (storedAccount?.dayLogs?.[targetDay]) {
            setLogs(storedAccount.dayLogs[targetDay]);
          } else {
            setLogs(defaultDayLogs);
          }

          setHasPersistentSession(true);
          setScreen('dashboard');
        }
      }
      setSessionReady(true);
    } catch (error) {
      console.error('Application hydration failed:', error);
      setSessionReady(true);
    }
  }, []);
        

  useEffect(() => {
    if (typeof window === 'undefined') return;
    persistAccounts(accounts);
  }, [accounts]);

  useEffect(() => {
    if (typeof window === 'undefined' || !sessionReady) return;
    if (screen !== 'intro') return;
    if (hasPersistentSession) return;

    const timer = setTimeout(() => setScreen('auth'), 4000);
    return () => clearTimeout(timer);
  }, [screen, sessionReady, hasPersistentSession]);

  useEffect(() => {
    if (typeof window === 'undefined' || !sessionReady) return;

    const sessionPayload = {
      currentUser,
      screen,
      selectedDay,
      startDate,
      journeyStarted,
      timestamp: Date.now()
    };

    if (!currentUser) {
      window.localStorage.removeItem('gateTrackerSession');
      return;
    }

    window.localStorage.setItem('gateTrackerSession', JSON.stringify({
      ...sessionPayload,
      role: currentUser === 'Administrator Node' ? 'admin' : 'student'
    }));
  }, [currentUser, screen, selectedDay, startDate, journeyStarted, sessionReady]);

  useEffect(() => {
    const clock = setInterval(() => {
      const difference = new Date('2027-02-14T00:00:00') - new Date();
      if (difference <= 0) {
        setCountdownString("EXAM RUNNING LIVE");
        setLandingTimerText('GATE LIVE NOW');
        clearInterval(clock);
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((difference / (1000 * 60)) % 60);
        const secs = Math.floor((difference / 1000) % 60);
        setCountdownString(`${days} Days, ${hours} Hours, ${mins} Minutes, ${secs} Seconds Remaining`);
        setLandingTimerText(`${days}d ${hours}h ${mins}m ${secs}s`);
      }
    }, 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    if (!currentUser || currentUser === 'Administrator Node') {
      setLogs(defaultDayLogs);
      return;
    }

    const matchingAccount = accounts.find(acc => acc.username === currentUser);
    const savedLogs = matchingAccount?.dayLogs?.[selectedDay] || defaultDayLogs;
    setLogs(prev => JSON.stringify(prev) === JSON.stringify(savedLogs) ? prev : savedLogs);
  }, [currentUser, selectedDay]);

  useEffect(() => {
    if (!focusTimerVisible || !timerRunning || focusTimeLeft <= 0) {
      if (focusTimeLeft <= 0 && focusTimerVisible) {
        setTimerRunning(false);
      }
      return;
    }

    const intervalId = window.setInterval(() => {
      setFocusTimeLeft(prev => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [focusTimerVisible, timerRunning, focusTimeLeft]);

  const handleLogout = () => {
    setCurrentUser('');
    setScreen('auth');
    setUsernameInput('');
    setPasswordInput('');
    setAuthNotification('');
    setHasPersistentSession(false);
  };

  const handleRegister = (newUsername, newPassword, newName) => {
    if (users.some(u => u.username === newUsername)) {
      alert('Username already exists!');
      return;
    }

    const newUser = {
      username: newUsername,
      password: newPassword,
      name: newName,
      progress: 1,
      journeyStarted: false,
      startDate: '',
      selectedDay: 1
    };

    setUsers(prev => {
      const updatedUsers = [...prev, newUser];
      persistAccounts(updatedUsers);
      return updatedUsers;
    });
    alert('Registration successful! You can now log in.');
  };

  const executeAuthentication = () => {
    setAuthNotification('');
    const normalizedUsername = usernameInput.trim();
    const normalizedPassword = passwordInput.trim();

    if (!normalizedUsername || !normalizedPassword) {
      setAuthNotification('Please complete all entry fields.');
      return;
    }

    if (normalizedUsername.toLowerCase() === 'admin' && normalizedPassword === '1221') {
      setCurrentUser('Administrator Node');
      setScreen('admin');
      setHasPersistentSession(true);
      setUsernameInput('');
      setPasswordInput('');
      return;
    }

    if (!isRegisteredMode) {
      if (accounts.some(acc => acc.username.toLowerCase() === normalizedUsername.toLowerCase())) {
        setAuthNotification('Username already taken. Please choose another.');
        return;
      }
      handleRegister(normalizedUsername, normalizedPassword, normalizedUsername);
      setIsRegisteredMode(true);
      setAuthNotification('Account created successfully! Please log in below.');
      setUsernameInput('');
      setPasswordInput('');
    } else {
      const match = accounts.find(acc => acc.username.toLowerCase() === normalizedUsername.toLowerCase() && acc.password === normalizedPassword);
      if (match) {
        const nextSelectedDay = normalizeProgress(match.selectedDay || match.progress || 1);
        setCurrentUser(match.username);
        setSelectedDay(nextSelectedDay);
        setStartDate(match.startDate || '');
        setJourneyStarted(Boolean(match.journeyStarted));
        setHasPersistentSession(true);
        setScreen('dashboard');
        setAccounts(prev => {
          const nextAccounts = prev.map(acc => acc.username === match.username ? {
            ...acc,
            progress: normalizeProgress(acc.progress),
            selectedDay: nextSelectedDay,
            journeyStarted: Boolean(acc.journeyStarted),
            startDate: acc.startDate || ''
          } : acc);
          persistAccounts(nextAccounts);
          return nextAccounts;
        });
      } else {
        setAuthNotification('Invalid username or password credentials.');
      }
    }
  };

  const createStudentAccount = () => {
    const trimmedUsername = newAccountUsername.trim();
    const trimmedPassword = newAccountPassword.trim();

    if (!trimmedUsername || !trimmedPassword) {
      setAdminNotification('Please provide both a username and password.');
      return;
    }

    if (trimmedUsername.toLowerCase() === 'admin') {
      setAdminNotification('The admin account is reserved and cannot be created here.');
      return;
    }

    if (accounts.some(acc => acc.username.toLowerCase() === trimmedUsername.toLowerCase())) {
      setAdminNotification('That username already exists.');
      return;
    }

    setAccounts(prev => {
      const nextAccounts = [...prev, { username: trimmedUsername, password: trimmedPassword, name: trimmedUsername, progress: 1, journeyStarted: false, startDate: '', selectedDay: 1 }];
      persistAccounts(nextAccounts);
      return nextAccounts;
    });
    setNewAccountUsername('');
    setNewAccountPassword('');
    setAdminNotification(`User account created for ${trimmedUsername}.`);
  };

  const deleteStudentAccount = (targetUsername) => {
    setAccounts(prev => {
      const nextAccounts = prev.filter(acc => acc.username !== targetUsername);
      persistAccounts(nextAccounts);
      return nextAccounts;
    });
  };

  const updateStudentProgress = (targetUsername, newDay) => {
    setAccounts(prev => {
      const nextAccounts = prev.map(acc => {
        if (acc.username === targetUsername) {
          return { ...acc, progress: Math.min(60, Math.max(1, Number(newDay))) };
        }
        return acc;
      });
      persistAccounts(nextAccounts);
      return nextAccounts;
    });
  };

  const saveCurrentDayLogs = (updatedLogs) => {
    setLogs(updatedLogs);

    if (!currentUser || currentUser === 'Administrator Node') {
      return;
    }

    setAccounts(prev => {
      const nextAccounts = prev.map(acc => {
        if (acc.username === currentUser) {
          const nextDayLogs = { ...(acc.dayLogs || {}), [selectedDay]: updatedLogs };
          return { ...acc, dayLogs: nextDayLogs, progress: Math.max(acc.progress, selectedDay) };
        }
        return acc;
      });
      persistAccounts(nextAccounts);
      return nextAccounts;
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const startFocusTimer = () => {
    const customSeconds = Math.max(1, Number(timerMinutes || 0) * 60 + Number(timerSeconds || 0));
    setFocusTimeLeft(customSeconds);
    setTimerRunning(true);
    setFocusTimerVisible(true);
  };

  const pauseResumeFocusTimer = () => {
    setTimerRunning(prev => !prev);
  };

  const resetFocusTimer = () => {
    const customSeconds = Math.max(1, Number(timerMinutes || 0) * 60 + Number(timerSeconds || 0));
    setFocusTimeLeft(customSeconds);
    setTimerRunning(false);
  };

  const closeFocusTimer = () => {
    setFocusTimerVisible(false);
    setTimerRunning(false);
    setFocusTimeLeft(0);
  };

  const activePlan = civilScheduleData.find(d => d.day === Number(selectedDay)) || civilScheduleData[0];
  const checkedMetricsCount = [logs.watchedVideos, logs.shortNotes, logs.pyqsDone].filter(Boolean).length;
  const horizontalFillPercent = journeyStarted ? `${(selectedDay / 60) * 100}%` : '0%';
  const currentUserAccount = accounts.find(acc => acc.username === currentUser) || null;
  const remarksEntries = civilScheduleData
    .map(day => {
      const dayLogs = currentUserAccount?.dayLogs?.[day.day] || defaultDayLogs;
      const remark = typeof dayLogs.remarks === 'string' ? dayLogs.remarks.trim() : '';
      return { day: day.day, subject: day.subject, remark, hasRemark: Boolean(remark) };
    })
    .filter(entry => entry.hasRemark)
    .sort((a, b) => a.day - b.day);
  const chartData = civilScheduleData.map(day => {
    const dayLogs = currentUserAccount?.dayLogs?.[day.day] || defaultDayLogs;
    const completedTasks = [dayLogs.watchedVideos, dayLogs.shortNotes, dayLogs.pyqsDone].filter(Boolean).length;
    return { day: day.day, progress: Math.round((completedTasks / 3) * 100) };
  });

  return (
    <div className="premium-civil-layout">
      <style>{`
        .premium-civil-layout {
          min-height: 100vh;
          background: radial-gradient(circle at 50% 50%, #0a0f1d 0%, #020408 100%);
          color: #f1f5f9;
          font-family: system-ui, -apple-system, sans-serif;
          margin: 0; padding: 0; box-sizing: border-box;
        }

        .glass-card {
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(59, 130, 246, 0.12);
          border-radius: 14px;
          backdrop-filter: blur(20px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .glass-card:hover {
          border-color: rgba(59, 130, 246, 0.35);
          box-shadow: 0 12px 35px rgba(59, 130, 246, 0.12);
          transform: translateY(-2px);
        }

        .intro-overlay {
          position: fixed; inset: 0; background: #020408;
          display: flex; align-items: center; justify-content: center; z-index: 9999;
        }
        .intro-title-pulse {
          font-size: 3.2rem; font-weight: 900; letter-spacing: -0.03em;
          background: linear-gradient(135deg, #60a5fa 0%, #2563eb 50%, #1d4ed8 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          animation: smoothGlow 2s infinite alternate ease-in-out;
        }
        .intro-text-row {
          margin-top: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;
          font-weight: 700; font-size: 1.15rem; letter-spacing: 0.2em;
        }
        .intro-fade-item {
          opacity: 0; transform: translateY(10px);
          animation: fadeSlideUp 0.4s ease forwards;
        }

        .auth-center-flex {
          min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1.5rem;
        }
        .auth-card-sizing {
          width: 100%; max-width: 420px; padding: 2.5rem; text-align: center;
          animation: fadeSlideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .auth-badge-label {
          display: inline-block; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.1em;
          color: #3b82f6; background: rgba(59, 130, 246, 0.08);
          padding: 0.3rem 0.85rem; border-radius: 9999px; margin-bottom: 0.75rem;
        }
        .form-group-block { text-align: left; margin-bottom: 1.25rem; }
        .label-text-style { display: block; font-size: 0.72rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 0.4rem; }
        
        .clean-input-field {
          width: 100%; background: rgba(2, 4, 8, 0.7); border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 0.8rem 1rem; border-radius: 8px; color: #fff; font-size: 0.95rem;
          transition: all 0.25s ease; box-sizing: border-box;
        }
        .clean-input-field:focus {
          outline: none; border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
        }

        .action-button-core {
          width: 100%; background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff; font-weight: 700; font-size: 0.95rem; padding: 0.85rem;
          border: none; border-radius: 8px; cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .action-button-core:hover {
          transform: translateY(-1px); box-shadow: 0 5px 15px rgba(37, 99, 235, 0.3);
        }
        .danger-action-btn {
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          color: #fff; padding: 0.4rem 0.8rem; font-size: 0.8rem; font-weight: 600;
          border: none; border-radius: 6px; cursor: pointer; transition: all 0.2s;
        }
        .danger-action-btn:hover { background: #991b1b; }

        .notification-banner-error {
          background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.2);
          color: #f87171; border-radius: 6px; padding: 0.75rem; font-size: 0.8rem;
          margin-bottom: 1.25rem; text-align: left;
        }

        .dashboard-header-nav {
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(2, 4, 8, 0.6); backdrop-filter: blur(10px);
          padding: 1.2rem 2.5rem; display: flex; justify-content: space-between; align-items: center;
          gap: 1rem;
        }
        .user-status-badge {
          font-size: 0.75rem; font-weight: 700; color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.25); background: rgba(16, 185, 129, 0.05);
          padding: 0.4rem 0.9rem; border-radius: 6px;
        }

        .dashboard-main-layout-grid {
          max-width: 1400px; margin: 2rem auto; padding: 0 1.5rem;
          display: grid; grid-template-columns: 2.2fr 1fr; gap: 2rem;
        }
        @media (max-width: 1024px) {
          .dashboard-main-layout-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .auth-card-sizing { padding: 1.25rem; }
          .intro-title-pulse { font-size: 2rem; }
          .intro-text-row { font-size: 0.95rem; gap: 0.45rem; }
          .dashboard-header-nav { padding: 1rem; flex-direction: column; align-items: flex-start; }
          .dashboard-main-layout-grid { margin: 1rem auto; padding: 0 0.9rem; gap: 1rem; }
          .inner-content-padding { padding: 1rem; }
          .action-button-core { padding: 0.9rem; }
          .focus-timer-buttons { flex-direction: column; }
          .focus-timer-button { width: 100%; }
        }

        .inner-content-padding { padding: 2rem; }

        .notes-list {
          display: grid; gap: 0.75rem; margin-top: 1rem;
        }
        .notes-item {
          width: 100%; text-align: left; border: 1px solid rgba(255,255,255,0.08);
          background: rgba(2, 4, 8, 0.35); border-radius: 10px; padding: 0.8rem 0.95rem;
          color: #e2e8f0; cursor: pointer; transition: all 0.2s ease;
        }
        .notes-item:hover {
          border-color: rgba(59, 130, 246, 0.35); transform: translateY(-1px);
        }
        .notes-item-active {
          border-color: rgba(59, 130, 246, 0.45); background: rgba(59, 130, 246, 0.12);
        }
        .notes-item-header {
          display: flex; justify-content: space-between; gap: 0.75rem; margin-bottom: 0.35rem;
          font-size: 0.72rem; color: #93c5fd; font-weight: 700; text-transform: uppercase;
        }
        .notes-item-text {
          font-size: 0.84rem; color: #f8fafc; line-height: 1.45; overflow-wrap: anywhere;
        }
        .notes-empty {
          margin-top: 1rem; padding: 0.85rem 1rem; border-radius: 8px;
          background: rgba(2, 4, 8, 0.28); color: #94a3b8; font-size: 0.84rem;
        }

        .landing-tool-card {
          margin-top: 1.25rem; padding: 1rem; border-radius: 12px;
          background: rgba(2, 4, 8, 0.72); border: 1px solid rgba(59, 130, 246, 0.2);
        }
        .landing-timer-pill {
          display: inline-block; padding: 0.35rem 0.75rem; border-radius: 999px;
          background: rgba(16, 185, 129, 0.12); color: #34d399; font-weight: 800;
          font-size: 0.78rem; letter-spacing: 0.08em; margin-bottom: 0.75rem;
        }
        .timer-controls-row {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6rem; margin-top: 0.75rem;
        }
        .focus-timer-overlay {
          position: fixed; inset: 0; background: rgba(0, 0, 0, 0.98); z-index: 99999;
          display: flex; align-items: center; justify-content: center; padding: 1rem;
        }
        .focus-timer-card {
          width: min(100%, 420px); padding: 1.5rem; border-radius: 18px;
          background: rgba(15, 23, 42, 0.95); border: 1px solid rgba(255,255,255,0.08);
          text-align: center;
        }
        .focus-timer-display {
          font-size: clamp(3rem, 8vw, 5rem); font-weight: 900; color: #fff; letter-spacing: 0.08em;
          margin: 0.4rem 0 1rem;
        }
        .focus-timer-buttons {
          display: flex; flex-wrap: wrap; gap: 0.6rem; justify-content: center; margin-top: 0.8rem;
        }
        .focus-timer-button {
          border: none; border-radius: 8px; padding: 0.7rem 1rem; font-weight: 700; cursor: pointer;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: #fff;
        }
        .focus-timer-button-secondary {
          background: rgba(255,255,255,0.08); color: #e2e8f0;
        }
        .time-marquee-container {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.8) 0%, rgba(2, 4, 8, 0.9) 100%);
          border: 1px solid rgba(59, 130, 246, 0.2); margin-bottom: 1.75rem;
        }
        
        .flex-row-header-distribution {
          display: flex; justify-content: space-between; align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          padding-bottom: 1rem; margin-bottom: 1.75rem;
        }

        .parallel-split-columns {
          display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;
        }
        @media (max-width: 640px) {
          .parallel-split-columns { grid-template-columns: 1fr; }
          .dashboard-header-nav { padding: 1rem; flex-direction: column; align-items: flex-start; }
          .dashboard-main-layout-grid { padding: 0 0.85rem; margin: 1rem auto; gap: 1rem; }
          .inner-content-padding { padding: 1.1rem; }
          .flex-row-header-distribution { flex-direction: column; align-items: flex-start; gap: 0.75rem; }
          .curriculum-slot-box { padding: 1rem; }
          .checkbox-label-wrapper { padding: 0.85rem; }
          .auth-center-flex { padding: 1rem; }
          .auth-card-sizing { padding: 1.5rem; }
        }

        @media (max-width: 480px) {
          .dashboard-main-layout-grid { padding: 0 0.7rem; }
          .inner-content-padding { padding: 0.9rem; }
          .auth-card-sizing { padding: 1.2rem; }
          .notes-item-header { flex-direction: column; gap: 0.2rem; }
          .intro-title-pulse { font-size: 2.2rem; }
        }
        
        .curriculum-slot-box {
          background: rgba(2, 4, 8, 0.35); border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 10px; padding: 1.5rem; position: relative;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .curriculum-slot-box:hover {
          transform: scale(1.02);
        }
        .curriculum-slot-box::before {
          content: ''; position: absolute; top: 0; left: 0; width: 4px; height: 100%; border-radius: 4px 0 0 4px;
        }
        .accent-green::before { background: #10b981; }
        .accent-blue::before { background: #3b82f6; }

        .slot-pill-tag {
          display: inline-block; font-size: 0.65rem; font-weight: 800;
          padding: 0.2rem 0.55rem; border-radius: 4px; text-transform: uppercase;
        }
        .tag-green-style { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .tag-blue-style { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }

        .log-verification-zone {
          margin-top: 2rem; border-top: 1px solid rgba(255, 255, 255, 0.06); padding-top: 1.75rem;
        }
        .checkbox-flex-container {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem; margin-top: 1rem;
        }
        .checkbox-label-wrapper {
          display: flex; align-items: center; gap: 0.85rem;
          background: rgba(2, 4, 8, 0.25); border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 1rem; border-radius: 8px; font-size: 0.88rem; cursor: pointer;
          transition: all 0.2s ease;
        }
        .checkbox-label-wrapper:hover { 
          background: rgba(59, 130, 246, 0.06);
          border-color: rgba(59, 130, 246, 0.3);
        }

        .radial-flex-housing {
          height: 150px; display: flex; align-items: center; justify-content: center; margin: 1.5rem 0;
        }
        .circular-progress-frame {
          width: 110px; height: 110px; border-radius: 50%;
          border: 5px solid rgba(255, 255, 255, 0.03);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          position: relative;
        }
        .circular-frame-active {
          border-color: #10b981; 
          animation: pulseGlowCircle 2s infinite alternate ease-in-out;
        }

        .linear-rail-bar {
          width: 100%; height: 0.4rem; background: rgba(255, 255, 255, 0.03);
          border-radius: 9999px; margin-top: 1rem; overflow: hidden;
        }
        .linear-fill-bar {
          height: 100%; background: linear-gradient(90deg, #3b82f6 0%, #4f46e5 100%);
          border-radius: 9999px; transition: width 0.4s ease;
        }

        .milestone-strip {
          background: rgba(245, 158, 11, 0.06); border-left: 3px solid #f59e0b;
          padding: 0.85rem 1.25rem; border-radius: 0 6px 6px 0; margin-bottom: 1.5rem;
          font-size: 0.85rem; color: #f59e0b; font-weight: 700;
        }

        .admin-table-container {
          width: 100%; overflow-x: auto; margin-top: 1.5rem;
        }
        .admin-table {
          width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;
        }
        .admin-table th {
          background: rgba(255, 255, 255, 0.05); color: #94a3b8; padding: 0.75rem 1rem;
          font-weight: 700; text-transform: uppercase; font-size: 0.72rem;
        }
        .admin-table td {
          padding: 0.85rem 1rem; border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        @keyframes smoothGlow {
          0% { filter: drop-shadow(0 0 2px rgba(59,130,246,0.15)); }
          100% { filter: drop-shadow(0 0 15px rgba(59,130,246,0.4)); }
        }
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlowCircle {
          0% { box-shadow: 0 0 5px rgba(16, 185, 129, 0.2); }
          100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.5); }
        }
      `}</style>

      {focusTimerVisible && (
        <div className="focus-timer-overlay">
          <div className="focus-timer-card">
            <div className="landing-timer-pill">FOCUS SESSION</div>
            <div className="focus-timer-display">{formatTime(focusTimeLeft)}</div>
            <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Stay locked in. The screen is now in full focus mode.</div>
            <div className="focus-timer-buttons">
              <button type="button" className="focus-timer-button" onClick={pauseResumeFocusTimer}>{timerRunning ? 'Pause' : 'Resume'}</button>
              <button type="button" className="focus-timer-button focus-timer-button-secondary" onClick={resetFocusTimer}>Reset</button>
              <button type="button" className="focus-timer-button focus-timer-button-secondary" onClick={closeFocusTimer}>Close</button>
            </div>
          </div>
        </div>
      )}

      {isCalculatorOpen && (
        <div className="focus-timer-overlay">
          <div className="focus-timer-card" style={{ maxWidth: '340px', padding: '1.2rem' }}>
            <div className="landing-timer-pill">VIRTUAL GATE CALCULATOR</div>
            <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'center' }}>
              <VirtualCalculator onClose={() => setIsCalculatorOpen(false)} />
            </div>
            <button type="button" className="focus-timer-button focus-timer-button-secondary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setIsCalculatorOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* STAGE 1: CINEMATIC ANIMATION COVER */}
      {screen === 'intro' && (
        <div className="intro-overlay">
          <div style={{ textAlign: 'center' }}>
            <h1 className="intro-title-pulse">GATE CIVIL ENGINEERING 2027</h1>
            <div className="intro-text-row">
              <span className="intro-fade-item" style={{ animationDelay: '0.5s', color: '#10b981' }}>MONEY</span>
              <span className="intro-fade-item" style={{ animationDelay: '1.2s', color: '#3b82f6' }}>PATIENCE</span>
              <span className="intro-fade-item" style={{ animationDelay: '1.9s', color: '#f59e0b' }}>HARD WORK</span>
              <span className="intro-fade-item" style={{ animationDelay: '2.8s', color: '#fff', fontSize: '1.2rem', marginTop: '0.75rem' }}>BELIEVE IN THE PROCESS</span>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: CLEAN LOG IN & REGISTRATION PORTAL */}
      {screen === 'auth' && (
        <div className="auth-center-flex">
          <div className="glass-card auth-card-sizing">
            <span className="auth-badge-label">Civil Engineering Gateway</span>
            <h2 style={{ fontSize: '1.6rem', color: '#fff', margin: '0 0 1.5rem 0', fontWeight: '800' }}>
              {isRegisteredMode ? "Account Login" : "Create Account"}
            </h2>
            
            {authNotification && <div className="notification-banner-error">{authNotification}</div>}

            <div className="landing-tool-card">
              <div className="landing-timer-pill">CUSTOM FOCUS TIMER</div>
              <div style={{ fontSize: '1rem', fontWeight: '700', color: '#fff' }}>{landingTimerText || 'Loading countdown...'}</div>
              <div className="timer-controls-row">
                <input type="number" min="0" max="180" value={timerMinutes} onChange={(e) => setTimerMinutes(e.target.value)} className="clean-input-field" placeholder="Minutes" />
                <input type="number" min="0" max="59" value={timerSeconds} onChange={(e) => setTimerSeconds(e.target.value)} className="clean-input-field" placeholder="Seconds" />
              </div>
              <button onClick={startFocusTimer} className="action-button-core" style={{ marginTop: '0.75rem' }}>Start Full-Screen Timer</button>
              <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: '#94a3b8' }}>Click the button to make the whole screen go black and run your custom timer.</div>

              <button type="button" onClick={() => setIsCalculatorOpen(true)} className="action-button-core" style={{ marginTop: '0.9rem' }}>
                Open Virtual GATE Calculator
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); executeAuthentication(); }}>
              <div className="form-group-block">
                <span className="label-text-style">Username</span>
                <select
                  value={usernameInput}
                  onChange={(e) => {
                    const selectedUsername = e.target.value;
                    setUsernameInput(selectedUsername);
                    const selectedAccount = accounts.find(acc => acc.username.toLowerCase() === selectedUsername.toLowerCase());
                    if (selectedAccount) {
                      setPasswordInput(selectedAccount.password || '');
                    } else {
                      setPasswordInput('');
                    }
                  }}
                  className="clean-input-field"
                >
                  <option value="">Select saved student</option>
                  {accounts.map(account => (
                    <option key={account.username} value={account.username}>{account.username}</option>
                  ))}
                </select>
              </div>

              <div className="form-group-block">
                <span className="label-text-style">Password</span>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  onInput={(e) => setPasswordInput(e.target.value)}
                  className="clean-input-field"
                  placeholder="Enter password"
                />
              </div>

              <button type="submit" className="action-button-core">
                {isRegisteredMode ? "Log In ➔" : "Create Account"}
              </button>
            </form>

            <span onClick={() => { setIsRegisteredMode(!isRegisteredMode); setAuthNotification(''); }} style={{ display: 'block', marginTop: '1.25rem', fontSize: '0.78rem', color: '#64748b', cursor: 'pointer', textDecoration: 'underline' }}>
              {isRegisteredMode ? "Don't have an account? Create one here" : "Already have an account? Go to Login"}
            </span>

            <div style={{ marginTop: '1.1rem', fontSize: '0.76rem', color: '#64748b' }}>
              Created by ANIL KUMAR MAILAPALLI
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: STUDENT METRIC TRACKING BOARD */}
      {screen === 'dashboard' && (
        <>
          <nav className="dashboard-header-nav">
            <span style={{ fontWeight: '800', letterSpacing: '0.5px', fontSize: '1.1rem' }}>🏗️ GATE 2027 CIVIL TRACKER</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className="user-status-badge">Student: {currentUser}</span>
              <button onClick={handleLogout} className="danger-action-btn" style={{ padding: '0.35rem 0.75rem' }}>Logout</button>
            </div>
          </nav>

          <div className="dashboard-main-layout-grid">
            {/* LEFT MAIN GRID MODULES */}
            <div>
              <div className="glass-card time-marquee-container inner-content-padding">
                <span style={{ fontSize: '0.65rem', color: '#3b82f6', fontWeight: '800', letterSpacing: '0.05em' }}>GATE EXAM COUNTDOWN</span>
                <div style={{ fontSize: '1.4rem', fontWeight: '800', fontFamily: 'monospace', color: '#fff', marginTop: '0.4rem' }}>{countdownString || "Loading Time Indexes..."}</div>
              </div>

              <div className="glass-card inner-content-padding">
                {!journeyStarted ? (
                  <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📅</div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>Initialize Study Schedule</h3>
                    <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '1.5rem' }}>Select your baseline alignment calendar date to immediately launch the full 60-day tracking split.</p>
                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="clean-input-field" style={{ maxWidth: '260px', display: 'block', margin: '0 auto 1.25rem auto', textAlign: 'center' }} /><br />
                    <button onClick={() => {
                      if (startDate) {
                        setJourneyStarted(true);
                        setSelectedDay(1);
                        setAccounts(prev => {
                          const nextAccounts = prev.map(acc => acc.username === currentUser ? { ...acc, journeyStarted: true, startDate, selectedDay: 1 } : acc);
                          persistAccounts(nextAccounts);
                          return nextAccounts;
                        });
                      } else {
                        setAuthNotification('Please pick a valid start calendar index.');
                      }
                    }} className="action-button-core" style={{ maxWidth: '300px' }}>
                      🚀 Start Journey Instantly
                    </button>
                  </div>
                ) : (
                  <div>
                    {activePlan.milestone && (
                      <div className="milestone-strip">
                        🎉 Milestone Reached: {activePlan.milestone}
                      </div>
                    )}

                    <div className="flex-row-header-distribution">
                      <div>
                        <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>Daily Syllabus Content</h3>
                        <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Journey Started On: {startDate}</span>
                      </div>
                      <select value={selectedDay} onChange={(e) => setSelectedDay(Number(e.target.value))} className="clean-input-field" style={{ maxWidth: '180px', padding: '0.5rem' }}>
                        {civilScheduleData.map(d => <option key={d.day} value={d.day}>Day Matrix {d.day}</option>)}
                      </select>
                    </div>

                    <div className="parallel-split-columns">
                      <div className="curriculum-slot-box accent-green">
                        <span className="slot-pill-tag tag-green-style">🌅 Morning Session</span>
                        <h4 style={{ fontSize: '1rem', fontWeight: '800', margin: '0.75rem 0 0.4rem 0', color: '#fff' }}>Engineering Mathematics</h4>
                        <p style={{ fontSize: '0.85rem', color: '#e2e8f0', margin: '0 0 0.5rem 0', lineHeight: '1.4' }}>{activePlan.mathTask}</p>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>🧠 General Aptitude: {activePlan.aptitudeTask}</span>
                      </div>

                      <div className="curriculum-slot-box accent-blue">
                        <span className="slot-pill-tag tag-blue-style">🏗️ Afternoon Session</span>
                        <h4 style={{ fontSize: '1rem', fontWeight: '800', margin: '0.75rem 0 0.4rem 0', color: '#3b82f6' }}>{activePlan.subject}</h4>
                        <p style={{ fontSize: '0.85rem', color: '#f3f4f6', margin: 0, lineHeight: '1.5' }}>{activePlan.chapterDetails}</p>
                      </div>
                    </div>

                    <div className="log-verification-zone">
                      <span className="label-text-style" style={{ color: '#3b82f6' }}>Daily Progress Verification</span>
                      <div className="checkbox-flex-container">
                        <label className="checkbox-label-wrapper">
                          <input type="checkbox" checked={logs.watchedVideos} onChange={(e) => saveCurrentDayLogs({ ...logs, watchedVideos: e.target.checked })} className="clean-input-field" style={{ width: '1.1rem', height: '1.1rem', margin: 0 }} />
                          <span>Video Classes Completed</span>
                        </label>
                        <label className="checkbox-label-wrapper">
                          <input type="checkbox" checked={logs.shortNotes} onChange={(e) => saveCurrentDayLogs({ ...logs, shortNotes: e.target.checked })} className="clean-input-field" style={{ width: '1.1rem', height: '1.1rem', margin: 0 }} />
                          <span>Short Notes Prepared</span>
                        </label>
                        <label className="checkbox-label-wrapper">
                          <input type="checkbox" checked={logs.pyqsDone} onChange={(e) => saveCurrentDayLogs({ ...logs, pyqsDone: e.target.checked })} className="clean-input-field" style={{ width: '1.1rem', height: '1.1rem', margin: 0 }} />
                          <span>Solved Target GATE PYQs</span>
                        </label>
                      </div>
                      <div style={{ marginTop: '1.5rem' }}>
                        <span className="label-text-style">Performance Remarks / Focus Areas</span>
                        <input type="text" value={logs.remarks} onChange={(e) => saveCurrentDayLogs({ ...logs, remarks: e.target.value })} className="clean-input-field" placeholder="Enter special formulas or logic errors encountered today..." />
                        <div style={{ marginTop: '0.45rem', fontSize: '0.73rem', color: '#60a5fa' }}>Auto-saved for this day and remembered in your browser.</div>
                        <div style={{ marginTop: '0.5rem', fontSize: '0.78rem', color: '#94a3b8' }}>Selected day note: Day {selectedDay} — {logs.remarks ? 'saved' : 'empty'}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT SIDEBAR MODULES */}
            <div>
              <div className="glass-card inner-content-padding" style={{ marginBottom: '1.5rem' }}>
                <span className="label-text-style">Track Velocity</span>
                <div className="radial-flex-housing">
                  <div className={`circular-progress-frame ${journeyStarted ? 'circular-frame-active' : ''}`}>
                    <span style={{ fontSize: '1.6rem', fontWeight: '900', color: '#fff', fontFamily: 'monospace' }}>
                      {journeyStarted ? `${Math.round(((selectedDay - 1 + (checkedMetricsCount / 3)) / 60) * 100)}%` : '0%'}
                    </span>
                    <span style={{ fontSize: '0.6rem', color: '#64748b', fontWeight: '700', marginTop: '2px' }}>COMPLETE</span>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#94a3b8' }}>
                  <span>Day Position: {journeyStarted ? selectedDay : 0} / 60</span>
                  <span>Tasks: {checkedMetricsCount}/3</span>
                </div>
              </div>

              <div className="glass-card inner-content-padding" style={{ marginBottom: '1.5rem' }}>
                <span className="label-text-style" style={{ color: '#6366f1' }}>Daily Progress Snapshot</span>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: '1.5', marginTop: '0.4rem' }}>
                  {journeyStarted ? "Your checklist completion is saved for each day and shown here visually." : "Start your journey to see the progress graph."}
                </p>
                <div style={{ width: '100%', height: '220px', marginTop: '1rem' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} barCategoryGap="10%">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                      <XAxis dataKey="day" stroke="#64748b" tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" tickLine={false} axisLine={false} domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ background: 'rgba(2, 4, 8, 0.95)', border: '1px solid rgba(59, 130, 246, 0.25)', borderRadius: '8px' }}
                        formatter={(value) => [`${value}%`, 'Completion']}
                      />
                      <Bar dataKey="progress" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="glass-card inner-content-padding">
                <span className="label-text-style" style={{ color: '#f59e0b' }}>All Remarks Overview</span>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: '1.5', marginTop: '0.4rem' }}>
                  View every saved remark in one place and tap any day to open that day&apos;s note instantly.
                </p>
                {remarksEntries.length > 0 ? (
                  <div className="notes-list">
                    {remarksEntries.map(entry => (
                      <button key={entry.day} type="button" className={`notes-item ${selectedDay === entry.day ? 'notes-item-active' : ''}`} onClick={() => setSelectedDay(entry.day)}>
                        <div className="notes-item-header">
                          <span>Day {entry.day}</span>
                          <span>{entry.subject}</span>
                        </div>
                        <div className="notes-item-text">{entry.remark}</div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="notes-empty">No remarks recorded yet. Type one in the daily notes box and it will appear here.</div>
                )}
              </div>

              <div className="glass-card inner-content-padding">
                <span className="label-text-style" style={{ color: '#6366f1' }}>Overall Syllabus Proximity</span>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: '1.5', marginTop: '0.4rem' }}>
                  {journeyStarted ? "Linear curriculum track rendering smoothly below:" : "Awaiting calendar date confirmation..."}
                </p>
                <div className="linear-rail-bar">
                  <div className="linear-fill-bar" style={{ width: horizontalFillPercent }} />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* STAGE 4: ADVANCED ADMINISTRATIVE TERMINAL MANAGEMENT */}
      {screen === 'admin' && (
        <div style={{ padding: '3rem max(2rem, 5vw)' }}>
          <div className="glass-card inner-content-padding">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
              <div>
                <h2 style={{ margin: 0, color: '#fff', fontWeight: '800' }}>Admin Central Dashboard</h2>
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>System Terminal Account Control Protocol</span>
              </div>
              <button onClick={() => setScreen('auth')} className="danger-action-btn">Exit Admin Panel</button>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <h3 style={{ margin: 0, color: '#fff', fontWeight: '800' }}>Create New User Account</h3>
                  <p style={{ margin: '0.35rem 0 0', color: '#94a3b8', fontSize: '0.85rem' }}>Use this panel to add student accounts quickly from the admin terminal.</p>
                </div>
                <button onClick={createStudentAccount} className="action-button-core" style={{ width: 'auto', padding: '0.7rem 1rem', minWidth: '180px' }}>Create User</button>
              </div>

              {adminNotification && <div className="notification-banner-error" style={{ marginTop: '1rem' }}>{adminNotification}</div>}

              <div className="parallel-split-columns" style={{ marginTop: '1rem' }}>
                <div className="form-group-block" style={{ marginBottom: 0 }}>
                  <span className="label-text-style">Username</span>
                  <input type="text" value={newAccountUsername} onChange={(e) => setNewAccountUsername(e.target.value)} className="clean-input-field" placeholder="Enter student username" />
                </div>
                <div className="form-group-block" style={{ marginBottom: 0 }}>
                  <span className="label-text-style">Password</span>
                  <input type="text" value={newAccountPassword} onChange={(e) => setNewAccountPassword(e.target.value)} className="clean-input-field" placeholder="Enter student password" />
                </div>
              </div>
            </div>

            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Security Key</th>
                    <th>Active Progress Position</th>
                    <th>Modify Index Location</th>
                    <th>Terminal Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.map(acc => (
                    <tr key={acc.username}>
                      <td style={{ fontWeight: '700', color: '#3b82f6' }}>{acc.username}</td>
                      <td style={{ fontFamily: 'monospace', color: '#94a3b8' }}>{acc.password}</td>
                      <td><span style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700' }}>Day {acc.progress} / 60</span></td>
                      <td>
                        <input type="number" min="1" max="60" value={acc.progress} onChange={(e) => updateStudentProgress(acc.username, e.target.value)} className="clean-input-field" style={{ maxWidth: '80px', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }} />
                      </td>
                      <td>
                        <button onClick={() => deleteStudentAccount(acc.username)} className="danger-action-btn">Delete Account</button>
                      </td>
                    </tr>
                  ))}
                  {accounts.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>No student database logs currently active inside registry.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
