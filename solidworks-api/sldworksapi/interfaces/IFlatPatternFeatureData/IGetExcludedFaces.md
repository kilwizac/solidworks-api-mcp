---
type: method
interface: IFlatPatternFeatureData
member: IGetExcludedFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, geometry]
---

# IFlatPatternFeatureData.IGetExcludedFaces

Gets the faces that are excluded from this Flat-Pattern feature.

## Signature

```csharp
System.Object IGetExcludedFaces()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of IFace2s
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

To get the size of the array returned by this method, call IFlatPatternFeatureData::IGetExcludedFacesCount.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20

## See Also

- `IFlatPatternFeatureData.ExcludedFaces`
- `IFlatPatternFeatureData.ISetExcludedFaces`
