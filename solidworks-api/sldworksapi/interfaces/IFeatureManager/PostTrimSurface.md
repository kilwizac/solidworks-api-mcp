---
type: method
interface: IFeatureManager
member: PostTrimSurface
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.PostTrimSurface

Sets whether to sew the resulting trimmed surfaces.

## Signature

```csharp
Feature PostTrimSurface(System.Boolean BSewSurfaceIn)
```

## Parameters

- `BSewSurfaceIn` (System.Boolean): True to sew the resulting trimmed surfaces, false to not

## Return Value

Feature

## Remarks

Before calling this method:
1. Call IFeatureManager::PreTrimSurface.
2. Select the trimming surfaces or trim tool.
3. Optionally, call IFeatureManager::SolidForTrim.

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
