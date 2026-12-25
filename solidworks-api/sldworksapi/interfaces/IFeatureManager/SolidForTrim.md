---
type: property
interface: IFeatureManager
member: SolidForTrim
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IFeatureManager.SolidForTrim

Gets or sets whether a surface trim feature is a solid body or a surface body.

## Signature

```csharp
System.Boolean SolidForTrim {get; set;}
```

## Return Value

True if a solid body, false if a surface body (see Remarks)

## Remarks

This property is only available when creating a surface trim feature. Call this property:
- after calling IFeatureManager::PreTrimSurface
- before calling IFeatureManager::PostTrimSurface.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Create Solid Body Surface Trim Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Solid_Body_Surface_Trim_Feature_Example_CSharp.htm)
- [Create Solid Body Surface Trim Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Solid_Body_Surface_Trim_Feature_Example_VBNET.htm)
- [Create Solid Body Surface Trim Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Solid_Body_Surface_Trim_Feature_Example_VB.htm)
