---
type: method
interface: IFeatureManager
member: InsertConvertToSheetMetal2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2011 SP0
categories: [features]
---

# IFeatureManager.InsertConvertToSheetMetal2

Obsolete. Superseded by IFeatureManager::CreateDefinition and IFeatureManager::CreateFeature.

## Signature

```csharp
System.Boolean InsertConvertToSheetMetal2(System.Double Thickness, System.Boolean ReverseThickDir, System.Boolean FindBends, System.Double Radius, System.Double Gap, System.Int32 ReliefType, System.Double ReliefRatio, System.Int32 OverlapType, System.Double OverlapRatio, System.Boolean KeepBody)
```

## Parameters

- `Thickness` (System.Double): Sheet thickness
- `ReverseThickDir` (System.Boolean): True to reverse the direction of the sheet thickness, false to not
- `FindBends` (System.Boolean): True to find pre-made bends and part thickness, false to not
- `Radius` (System.Double): Radius for the bends
- `Gap` (System.Double): Gap for all rips
- `ReliefType` (System.Int32): Relief type as defined by swSheetMetalReliefTypes_e
- `ReliefRatio` (System.Double): Relief ratio
- `OverlapType` (System.Int32):

  Overlap type for all rips

  - 1=Open butt
  - 2=Overlap
  - 3=Underlap
- `OverlapRatio` (System.Double): Overlap ratio for all rips
- `KeepBody` (System.Boolean): True to keep bodies, false to not

## Return Value

True if a Convert-Solid sheet metal feature is created, false if not

## Remarks

Read the SOLIDWORKS Help to learn more about converting to sheet metal.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0
