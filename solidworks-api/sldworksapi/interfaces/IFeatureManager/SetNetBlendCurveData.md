---
type: method
interface: IFeatureManager
member: SetNetBlendCurveData
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IFeatureManager.SetNetBlendCurveData

Sets the data for a curve for this boundary feature or boundary surface feature.

## Signature

```csharp
Feature SetNetBlendCurveData(System.Int16 Direction, System.Int16 CurveIndex, System.Int16 TangentType, System.Double SignedDraftAngle, System.Double SignedTangentLength, System.Boolean TangentLengthApplyAll)
```

## Parameters

- `Direction` (System.Int16):

  - 0 = Direction 1
  - 1 = Direction 2
- `CurveIndex` (System.Int16): Index of curve in the specified direction
- `TangentType` (System.Int16): Type of tangency as defined in swTangencyType_e
- `SignedDraftAngle` (System.Double): Draft angle
- `SignedTangentLength` (System.Double): Tangent length
- `TangentLengthApplyAll` (System.Boolean): True if the tangent length applies to all curves, false if not

## Return Value

Feature

## Remarks

You must use this method to set the data for each curve in a boundary feature or boundary surface feature.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Insert Boundary Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Surface_Feature_Example_VB.htm)
- [Insert Boundary Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_CSharp.htm)
- [Insert Boundary Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VBNET.htm)
- [Insert Boundary Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VB.htm)

## See Also

- `IFeatureManager.InsertNetBlend`
- `IFeatureManager.SetNetBlendDirectionData`
