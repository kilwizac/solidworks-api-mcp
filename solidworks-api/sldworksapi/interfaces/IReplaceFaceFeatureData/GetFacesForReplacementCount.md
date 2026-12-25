---
type: method
interface: IReplaceFaceFeatureData
member: GetFacesForReplacementCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IReplaceFaceFeatureData.GetFacesForReplacementCount

Gets the number of faces to replace in this feature.

## Signature

```csharp
System.Int32 GetFacesForReplacementCount()
```

## Return Value

Number of faces to replace

## Remarks

Call this method before calling IReplaceFaceFeatureData::IGetFacesForReplacement.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IReplaceFaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IReplaceFaceFeatureData.html)

## See Also

- `IReplaceFaceFeatureData.ISetFacesForReplacement`
- `IReplaceFaceFeatureData.FacesForReplacement`
