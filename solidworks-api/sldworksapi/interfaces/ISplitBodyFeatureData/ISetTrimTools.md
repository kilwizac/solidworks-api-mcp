---
type: method
interface: ISplitBodyFeatureData
member: ISetTrimTools
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitBodyFeatureData.ISetTrimTools

Gets the trimming surfaces used as trim tools in this Split feature.

## Signature

```csharp
void ISetTrimTools(System.Int32 Count, ref System.Object DispArr)
```

## Parameters

- `Count` (System.Int32): Number of trimming surfaces used as trim tools
- `DispArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of trimming surfaces used as trim tools:
    - Planar and non-planar faces
    - Reference planes
    - Reference surfaces
    - Sketches
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.GetTrimToolsCount`
- `ISplitBodyFeatureData.IGetTrimTools`
- `ISplitBodyFeatureData.TrimTools`
