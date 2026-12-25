---
type: method
interface: IBrokenOutSectionFeatureData
member: IGetSketchSegment
returns: SketchSegment
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [features, sketches]
---

# IBrokenOutSectionFeatureData.IGetSketchSegment

Gets the sketch segments that form the border of this broken-out section feature.

## Signature

```csharp
SketchSegment IGetSketchSegment(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sketch segments

## Return Value

- In-process, unmanaged C++: Pointer to an array of ISketchSegments
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

To get the sketch segments that form the border of this broken-out section feature:
1. Set the property IBrokenOutSectionFeatureData::EditSketch to true.
2. Call IBrokenOutSectionFeatureData::GetSketchSegmentCount to set the value of this method's Count parameter.
3. Call this method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IBrokenOutSectionFeatureData.SketchSegment`
