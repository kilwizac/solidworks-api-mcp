---
type: method
interface: IOneBendFeatureData
member: IFlatPatternSketchSegments2
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2012 SP2
categories: [features, sketches]
---

# IOneBendFeatureData.IFlatPatternSketchSegments2

Gets the sketch segments and bend lines for this bend.

## Signature

```csharp
SketchSegment IFlatPatternSketchSegments2(System.Int32 SegmentsCount)
```

## Parameters

- `SegmentsCount` (System.Int32): Number of sketch segments (see Remarks)

## Return Value

- in-process, unmanaged C++: Pointer to an array of ISketchSegments
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call

IOneBendFeatureData::GetFlatPatternSketchSegmentCount2 to populate SegmentsCount.

The sketch segments are calculated in the flattened model. Before calling this method, flatten the model either by unsuppressing the flat pattern in the FeatureManager design tree or by calling IModelDoc2::SetBendState to set BendState to swSMBendState_e.swSMBendStateFlattened.

This property returns the bend lines for older parts that do not have flat patterns.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2012 SP02, Revision Number 20.2

## See Also

- `IOneBendFeatureData.FlatPatternSketchSegments2`
