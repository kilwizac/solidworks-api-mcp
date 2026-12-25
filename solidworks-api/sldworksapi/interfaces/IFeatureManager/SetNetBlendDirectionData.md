---
type: method
interface: IFeatureManager
member: SetNetBlendDirectionData
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IFeatureManager.SetNetBlendDirectionData

Sets the curve set data (one for each of the two directions) for this boundary feature or boundary surface feature.

## Signature

```csharp
Feature SetNetBlendDirectionData(System.Int16 Direction, System.Int16 InfluenceType, System.Int16 TrimCurves, System.Boolean BlendClosed, System.Boolean SplitSurfaces)
```

## Parameters

- `Direction` (System.Int16):

  - 0 = Direction 1
  - 1 = Direction 2
- `InfluenceType` (System.Int16):

  - 0 = Global
  - 1 = To Next Curve
  - 2 = To Next Sharp
  - 3 = To Next Edge
- `TrimCurves` (System.Int16):

  - 0 = False to trim curves
  - 1 = True to trim curves
- `BlendClosed` (System.Boolean): True closes this boundary feature or boundary surface feature, false leaves this boundary feature or boundary surface feature open
- `SplitSurfaces` (System.Boolean): Not used

## Return Value

Feature

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Insert Boundary Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Surface_Feature_Example_VB.htm)
- [Insert Boundary Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_CSharp.htm)
- [Insert Boundary Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VBNET.htm)
- [Insert Boundary Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VB.htm)

## See Also

- `IFeatureManager.InsertNetBlend`
- `IFeatureManager.SetNetBlendCurveData`
