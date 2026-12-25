---
type: property
interface: IFlatPatternFeatureData
member: ExcludedFaces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, geometry]
readonly: false
---

# IFlatPatternFeatureData.ExcludedFaces

Gets and sets the faces to exclude from this Flat-Pattern feature.

## Signature

```csharp
System.Object ExcludedFaces {get; set;}
```

## Return Value

Array of IFace2s

## Remarks

To get the size of the array returned by this method, call IFlatPatternFeatureData::IGetExcludedFacesCount.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20

## Examples

- [Exclude Faces Before Flattening (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Exclude_Faces_Before_Flattening_Example_VB.htm)
- [Exclude Faces Before Flattening (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Exclude_Faces_Before_Flattening_Example_VBNET.htm)
- [Exclude Faces Before Flattening (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Exclude_Faces_Before_Flattening_Example_CSharp.htm)

## See Also

- `IFlatPatternFeatureData.IGetExcludedFaces`
- `IFlatPatternFeatureData.ISetExcludedFaces`
