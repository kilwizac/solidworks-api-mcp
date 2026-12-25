---
type: method
interface: IOneBendFeatureData
member: GetFlatPatternSketchSegmentCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP2
categories: [features, sketches]
---

# IOneBendFeatureData.GetFlatPatternSketchSegmentCount2

Gets the number of sketch segments, including bend lines, in this bend.

## Signature

```csharp
System.Int32 GetFlatPatternSketchSegmentCount2()
```

## Return Value

Number of sketch segments in this bend

## Remarks

Call this method to populate SegmentsCount in IOneBendFeatureData::IFlatPatternSketchSegments2.

## Availability

SOLIDWORKS 2012 SP02, Revision Number 20.2

## Examples

- [Get Names of Sketch Segments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Sketch_Segments_Example_VB.htm)

## See Also

- `IOneBendFeatureData.FlatPatternSketchSegments2`
