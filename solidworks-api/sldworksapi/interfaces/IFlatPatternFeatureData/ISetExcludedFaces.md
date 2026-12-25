---
type: method
interface: IFlatPatternFeatureData
member: ISetExcludedFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, geometry]
---

# IFlatPatternFeatureData.ISetExcludedFaces

Sets the faces to exclude from this Flat-Pattern feature.

## Signature

```csharp
void ISetExcludedFaces(System.Int32 FaceCount, ref System.Object FaceArray)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces to exclude
- `FaceArray` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of IFace2s to exclude
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20

## See Also

- `IFlatPatternFeatureData.IGetExcludedFaces`
- `IFlatPatternFeatureData.IGetExcludedFacesCount`
- `IFlatPatternFeatureData.ExcludedFaces`
