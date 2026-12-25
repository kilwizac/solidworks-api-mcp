---
type: method
interface: IFeatureManager
member: PreTrimSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.PreTrimSurface

Sets the trimming options before trimming a surface.

## Signature

```csharp
System.Boolean PreTrimSurface(System.Boolean BMutualTrimIn, System.Boolean BSplitSystemIn, System.Boolean BSplitLinearIn, System.Boolean BRemovePickedIn)
```

## Parameters

- `BMutualTrimIn` (System.Boolean): True to use the selected intersecting surfaces as the trimming surfaces (mutual), false to use the selected surface, plane, or sketch as the trim tool (standard)
- `BSplitSystemIn` (System.Boolean): True to let the SOLIDWORKS Design application determine which surfaces to trim, false to trim all possible surfaces
- `BSplitLinearIn` (System.Boolean): False to naturally extend any trims along the intersecting surfaces, true to extend any trims linearly along the intersecting surfaces
- `BRemovePickedIn` (System.Boolean): True to remove the selected surfaces, false to keep the selected surfaces

## Return Value

True if successful, false if not

## Remarks

After calling this method:
1. Select the trimming surfaces or trim tool.
2. Optionally, call IFeatureManager::SolidForTrim.
3. Call IFeatureManager::PostTrimSurface.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Create Trimmed Surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Trimmed_Surface_Feature_Example_CSharp.htm)
- [Create Trimmed Surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Trimmed_Surface_Feature_Example_VBNET.htm)
- [Create Trimmed Surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Trimmed_Surface_Feature_Example_VB.htm)
- [Create Solid Body Surface Trim Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Solid_Body_Surface_Trim_Feature_Example_CSharp.htm)
- [Create Solid Body Surface Trim Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Solid_Body_Surface_Trim_Feature_Example_VBNET.htm)
- [Create Solid Body Surface Trim Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Solid_Body_Surface_Trim_Feature_Example_VB.htm)

## See Also

- `ISurfaceTrimFeatureData`
