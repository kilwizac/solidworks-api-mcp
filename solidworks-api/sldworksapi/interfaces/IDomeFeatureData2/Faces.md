---
type: property
interface: IDomeFeatureData2
member: Faces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
readonly: false
---

# IDomeFeatureData2.Faces

Gets or sets the planar or non-planar faces of this dome feature.

## Signature

```csharp
System.Object Faces {get; set;}
```

## Return Value

Array of planar or non-planar faces of this dome feature

## Remarks

This property does not affect geometry until you call IFeature::ModifyDefinition or IFeature::IModifyDefintion2.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create and Modify Dome Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_CSharp.htm)
- [Create and Modify Dome Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VBNET.htm)
- [Create and Modify Dome Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Dome_Feature_Example_VB.htm)

## See Also

- `IDomeFeatureData2.IGetFaces`
- `IDomeFeatureData2.ISetFaces`
- `IDomeFeatureData2.GetFaceCount`
