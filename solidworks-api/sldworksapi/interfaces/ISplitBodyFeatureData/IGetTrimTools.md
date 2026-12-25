---
type: method
interface: ISplitBodyFeatureData
member: IGetTrimTools
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitBodyFeatureData.IGetTrimTools

Gets the trimming surfaces used as trim tools in this Split feature.

## Signature

```csharp
System.Object IGetTrimTools(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of trimming surfaces used as trim tools in this Split feature

## Return Value

- in-process, unmanaged C++: Pointer to an array of trimming surfaces used as trim tools:
  - Planar and non-planar faces
  - Reference planes
  - Reference surfaces
  - Sketches
- VBA, VB.NET, C#, and C++/CLI: Not supported
- See In-process Methods for details about this type of method.

## Remarks

Call ISplitBodyFeatureData::GetTrimToolsCount before calling this method to determine the size of the array.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.TrimTools`
- `ISplitBodyFeatureData.ISetTrimTools`
