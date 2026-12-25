---
type: property
interface: IDomeFeatureData2
member: Elliptical
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
readonly: false
---

# IDomeFeatureData2.Elliptical

Gets or sets whether this dome is a half ellipsoid, with a height equal to one of the ellipsoid radii.

## Signature

```csharp
System.Boolean Elliptical {get; set;}
```

## Return Value

True if the dome is elliptical, false if it is not

## Remarks

This property does not affect geometry until you call IFeature::ModifyDefinition or IFeature::IModifyDefintion2.

## Examples

- [Change Height of Dome (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Height_of_Dome_Feature_Example_VB.htm)
- [Create and Modify Dome Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_CSharp.htm)
- [Create and Modify Dome Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VBNET.htm)
- [Create and Modify Dome Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VB.htm)
