---
type: method
interface: IFeatureManager
member: InsertEndCapFeature2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertEndCapFeature2

Inserts an end cap feature using the specified end faces of a structural member.

## Signature

```csharp
Feature InsertEndCapFeature2(System.Double Depth, System.Boolean BIsGivenOffset, System.Boolean BIsChamfer, System.Double OffsetValue, System.Double WallThicknessRatio, System.Double ChamferValue, System.Object Faces)
```

## Parameters

- `Depth` (System.Double): Depth of the end cap
- `BIsGivenOffset` (System.Boolean): True if end cap is offset, false if not
- `BIsChamfer` (System.Boolean): True if end cap feature is chamfered, false If not
- `OffsetValue` (System.Double): Value by which to offset the end cap
- `WallThicknessRatio` (System.Double): Wall thickness ratio
- `ChamferValue` (System.Double): Angle of the chamfer
- `Faces` (System.Object): Array of Face2 objects

## Return Value

IFeature

## Remarks

Call IFeatureManager::InsertEndCapFeature3 if you want to pre-select the faces to end-cap in the graphics area.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Weldment Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VB.htm)
- [Insert Weldment Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VBNET.htm)
- [Insert Weldment Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_CSharp.htm)

## See Also

- `IEndCapFeatureData`
