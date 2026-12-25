---
type: method
interface: ISurfaceCutFeatureData
member: GetFeatureScopeBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [features]
---

# ISurfaceCutFeatureData.GetFeatureScopeBodiesCount

Gets the number of bodies affected by this surface-cut feature.

## Signature

```csharp
System.Int32 GetFeatureScopeBodiesCount()
```

## Return Value

Number of bodies affected by this surface-cut feature

## Remarks

To access this interface, you must declare it as SurfCutFeatureData or ISurfCutFeatureData.

Call this method before calling ISurfaceCutFeatureData::IGetFeatureScopeBodies to determine the size of the array for that method.

If ISurfaceCutFeatureData::FeatureScope is false, then this method's return value is 0.

## Availability

SOLIDWORKS 2013 SP1, Revision Number 21.1

## Examples

- [Insert Surface-cut Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_CSharp.htm)
- [Insert Surface-cut Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_VBNET.htm)
- [Insert Surface-cut Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_VB.htm)

## See Also

- `ISurfaceCutFeatureData.ISetFeatureScopeBodies`
- `ISurfaceCutFeatureData.FeatureScopeBodies`
- `ISurfaceCutFeatureData.AutoSelect`
