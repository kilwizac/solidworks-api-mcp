---
type: method
interface: IFeatureManager
member: InsertConvertToSheetMetal
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [features]
---

# IFeatureManager.InsertConvertToSheetMetal

Obsolete. Superseded by IFeatureManager::InsertConvertToSheetMetal2.

## Signature

```csharp
System.Boolean InsertConvertToSheetMetal(System.Double Thickness, System.Boolean ReverseThickDir, System.Boolean FindBends, System.Double Radius, System.Double Gap, System.Int32 ReliefType, System.Double ReliefRatio)
```

## Parameters

- `Thickness` (System.Double): Sheet thickness
- `ReverseThickDir` (System.Boolean): True to reverse the direction of the sheet thickness, false to not
- `FindBends` (System.Boolean): True to find pre-made bends and part thickness, false to not
- `Radius` (System.Double): Radius for the bends
- `Gap` (System.Double): Gap for all rips
- `ReliefType` (System.Int32): Relief type as defined by swSheetMetalReliefTypes_e
- `ReliefRatio` (System.Double): Relief ratio

## Return Value

True if a Convert-Solid sheet metal feature is created, false if not

## Availability

SolidwWorks 2009 FCS, Revision Number 17.0
