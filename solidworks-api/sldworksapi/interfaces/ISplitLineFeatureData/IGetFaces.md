---
type: method
interface: ISplitLineFeatureData
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitLineFeatureData.IGetFaces

Gets the faces split by the split line.

## Signature

```csharp
Face2 IGetFaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of faces to split

## Return Value

- in-process, unmanaged C++: Pointer to an array of split faces

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISplitLineFeatureData::GetFacesCount to determine the size of the array for this method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ISetFaces`
- `ISplitLineFeatureData.Faces`
