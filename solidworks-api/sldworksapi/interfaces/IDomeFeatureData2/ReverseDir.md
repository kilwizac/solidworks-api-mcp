---
type: property
interface: IDomeFeatureData2
member: ReverseDir
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
readonly: false
---

# IDomeFeatureData2.ReverseDir

Gets or sets whether this dome is convex or concave.

## Signature

```csharp
System.Boolean ReverseDir {get; set;}
```

## Return Value

True for concave domes, false for convex domes

## Remarks

This property does not affect geometry until you call IFeature::ModifyDefinition or IFeature::IModifyDefintion2.

## Examples

- [Change Height of Dome Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Height_of_Dome_Feature_Example_VB.htm)
- [Create and Modify Dome Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_CSharp.htm)
- [Create and Modify Dome Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VBNET.htm)
- [Create and Modify Dome Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VB.htm)
