---
type: method
interface: IReplaceFaceFeatureData
member: ISetFacesForReplacement
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IReplaceFaceFeatureData.ISetFacesForReplacement

Sets the faces to replace for this feature.

## Signature

```csharp
void ISetFacesForReplacement(System.Int32 Count, ref Face2 SurfDisp)
```

## Parameters

- `Count` (System.Int32): Number of faces to replace
- `SurfDisp` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces to replace of size Count
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IReplaceFaceFeatureData.GetReplacementSurfacesCount`
- `IReplaceFaceFeatureData.IGetReplacementSurfaces`
- `IReplaceFaceFeatureData.ReplacementSurfaces`
