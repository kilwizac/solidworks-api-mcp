---
type: property
interface: ISurfaceCutFeatureData
member: AutoSelect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [features, selections]
readonly: false
---

# ISurfaceCutFeatureData.AutoSelect

Gets or sets whether to automatically select all or only specific bodies for the surface-cut feature to affect in a multibody part.

## Signature

```csharp
System.Boolean AutoSelect {get; set;}
```

## Return Value

True to automatically select all bodies, false to select specific bodies for ISurfaceCutFeatureData::FeatureScopeBodies or ISurfaceCutFeatureData::ISetFeatureScopeBodies

## Remarks

To access this interface, you must declare it as SurfCutFeatureData or ISurfCutFeatureData.

This property is only available when ISurfaceCutFeatureData::FeatureScope is true.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2013 SP1, Revision Number 21.1

## Examples

- [Insert Surface-cut Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_CSharp.htm)
- [Insert Surface-cut Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_VBNET.htm)
- [Insert Surface-cut Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_VB.htm)

## See Also

- `ISurfaceCutFeatureData.GetFeatureScopeBodiesCount`
- `ISurfaceCutFeatureData.IGetFeatureScopeBodies`
