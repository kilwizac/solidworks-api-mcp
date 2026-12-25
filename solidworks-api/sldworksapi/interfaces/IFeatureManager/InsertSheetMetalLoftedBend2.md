---
type: method
interface: IFeatureManager
member: InsertSheetMetalLoftedBend2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IFeatureManager.InsertSheetMetalLoftedBend2

Inserts a lofted bend in a sheet metal part.

## Signature

```csharp
Feature InsertSheetMetalLoftedBend2(System.Int32 ThickDirType, System.Double Thickness, System.Boolean BFormed, System.Double DRadius, System.Boolean BReferToEndPoint, System.Int32 EFacetOption, System.Double DChordTol, System.Int32 INumBends, System.Double DSegLength, System.Double DSegAngle)
```

## Parameters

- `ThickDirType` (System.Int32):

  Toggles the thickening direction:
  - 0 = outside
  - 1 = inside (default value)
- `Thickness` (System.Double): Thickness of the bend
- `BFormed` (System.Boolean): True to insert a formed lofted bend; false to insert a bent lofted bend (default)
- `DRadius` (System.Double): Bend radius; valid only if BFormed is false
- `BReferToEndPoint` (System.Boolean): True to calculate facet transitions using theoretical vertexes, false to calculate facet transitions using the smallest possible arcs that avoid interference between bend areas; valid only if BFormed is false
- `EFacetOption` (System.Int32): Faceting option as defined in swLoftedBendFacetOptions_e; valid only if BFormed is false
- `DChordTol` (System.Double): Chord tolerance or maximum distance between the arc and linear segment of a chord; valid only if EFacetOption is set to swLoftedBendFacetOptions_e.swChordTolerance and BFormed is false
- `INumBends` (System.Int32): Maximum number of bends per transition segment; valid only if EFacetOption is set to swLoftedBendFacetOptions_e.swBendsPerTransitionSegment and BFormed is false
- `DSegLength` (System.Double): Maximum length of the linear segment; valid only if EFacetOption is set to swLoftedBendFacetOptions_e.swSegmentLength and BFormed is false
- `DSegAngle` (System.Double): Maximum angle between adjacent linear segments; valid only if EFacetOption is set to swLoftedBendFacetOptions_e.swSegmentAngle and BFormed is false

## Return Value

IFeature

## Remarks

Before calling this method, you must select at least two sketch profiles that are on parallel planes. You can either multi-select them in the graphics area or call IModelDocExtension::SelectByID2 with Mark = 1 for each sketch profile you want to select.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Insert Lofted Bend Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Lofted_Bend_Feature_Example_VB.htm)
- [Insert Lofted Bend Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Lofted_Bend_Feature_Example_VBNET.htm)
- [Insert Lofted Bend Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Lofted_Bend_Feature_Example_CSharp.htm)

## See Also

- `ILoftedBendsFeatureData`
- `ILoftFeatureData`
- `ISheetMetalFeatureData`
