---
type: method
interface: ISplitLineFeatureData
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitLineFeatureData.ISetFaces

Sets the faces split by the split line.

## Signature

```csharp
void ISetFaces(System.Int32 Count, ref Face2 EntIn)
```

## Parameters

- `Count` (System.Int32): Number of faces
- `EntIn` (Face2):

  - in-process, unmanaged C++: Pointer to an array of split faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.GetFacesCount`
- `ISplitLineFeatureData.IGetFaces`
- `ISplitLineFeatureData.Faces`
