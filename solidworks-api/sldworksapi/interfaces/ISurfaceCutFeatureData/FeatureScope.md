---
type: property
interface: ISurfaceCutFeatureData
member: FeatureScope
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [features]
readonly: false
---

# ISurfaceCutFeatureData.FeatureScope

Gets or sets whether to use scope for the surface-cut feature in a multibody part.

## Signature

```csharp
System.Boolean FeatureScope {get; set;}
```

## Return Value

When:
- true, only the specified bodies in a multibody part are affected by the surface-cut feature
- false, all of the bodies in a multibody part are affected by the surface-cut feature

## Remarks

To access this interface, you must declare it as SurfCutFeatureData or ISurfCutFeatureData.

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
- `ISurfaceCutFeatureData.ISetFeatureScopeBodies`
- `ISurfaceCutFeatureData.AutoSelect`
- `ISurfaceCutFeatureData.FeatureScopeBodies`
