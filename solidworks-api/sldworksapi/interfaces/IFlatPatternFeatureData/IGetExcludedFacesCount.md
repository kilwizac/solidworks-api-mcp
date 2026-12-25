---
type: method
interface: IFlatPatternFeatureData
member: IGetExcludedFacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, geometry]
---

# IFlatPatternFeatureData.IGetExcludedFacesCount

Gets the number of faces that are excluded from this Flat-Pattern feature.

## Signature

```csharp
System.Int32 IGetExcludedFacesCount()
```

## Return Value

Number of excluded faces

## Remarks

Call this method to get the size of the array returned by IFlatPatternFeatureData::IGetExcludedFaces and IFlatPatternFeatureData::ExcludedFaces.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20

## See Also

- `IFlatPatternFeatureData.ISetExcludedFaces`
