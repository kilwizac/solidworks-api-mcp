---
type: method
interface: IFeatureManager
member: InsertEndCapFeature3
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.InsertEndCapFeature3

Inserts an end cap feature for one or more pre-selected open ends of a structural member.

## Signature

```csharp
Feature InsertEndCapFeature3(System.Double Depth, System.Boolean BIsGivenOffset, System.Boolean BIsChamfer, System.Double OffsetValue, System.Double WallThicknessRatio, System.Double ChamferValue, System.Boolean BIsCornerTreatment, System.Double DepthOffset, System.Boolean BIsReverse, System.Int32 BIsEndCapInward)
```

## Parameters

- `Depth` (System.Double): Thickness of the end cap
- `BIsGivenOffset` (System.Boolean): True to provide an offset value, false to provide a thickness ratio
- `BIsChamfer` (System.Boolean): True if end cap feature is chamfered, false if end cap is filleted
- `OffsetValue` (System.Double): Edge offset value; valid only if BIsGivenOffset is true
- `WallThicknessRatio` (System.Double): Wall thickness ratio; valid only if BIsGivenOffset is false
- `ChamferValue` (System.Double): Chamfer distance if BIsChamfer is true, fillet radius if BIsChamfer is false
- `BIsCornerTreatment` (System.Boolean): True to chamfer or fillet the end cap corners, false to not; valid only if BIsGivenOffset is false
- `DepthOffset` (System.Double): Inset distance; valid only if BIsEndCapInward = 2
- `BIsReverse` (System.Boolean): True to reverse the offset or thickness ratio, false to not
- `BIsEndCapInward` (System.Int32): Thickness direction as defined in swEndCapThicknessDirection_e

## Return Value

IFeature

## Remarks

Before calling this method, select one or more end faces of a structural member in the graphics area.

Instead of using this method, you can pass the faces in an argument array of IFeatureManager::InsertEndCapFeature2.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Insert Weldment End Cap (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_End_Cap_Example_VB.htm)
- [Insert Weldment End Cap (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_End_Cap_Example_VBNET.htm)
- [Insert Weldment End Cap (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_End_Cap_Example_CSharp.htm)

## See Also

- `IEndCapFeatureData`
