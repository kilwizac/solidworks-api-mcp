---
type: method
interface: IFeatureManager
member: InsertSheetMetalCornerTrim
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFeatureManager.InsertSheetMetalCornerTrim

Inserts a break corner trim in the sheet metal part.

## Signature

```csharp
Feature InsertSheetMetalCornerTrim(System.Int32 InternalCornerFlag, System.Int32 BreakType, System.Double BreakDist, System.Int32 ReliefType, System.Double Param)
```

## Parameters

- `InternalCornerFlag` (System.Int32): Do internal corners only
- `BreakType` (System.Int32): Type of break as defined in swBreakCornerTypes_e
- `BreakDist` (System.Double): Distance to break from corner
- `ReliefType` (System.Int32):

  Type of relief:
  - 0 = circular
  - 1 = square
  - 2 = bend-waist
- `Param` (System.Double):

  ReliefType dependent:
  - circular, its diameter
  - square, its side length
  - bend-waist, its radius

## Return Value

Pointer to the break corner trim feature in the sheet metal part

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IBreakCornerFeatureData`
- `ISheetMetalFeatureData`
