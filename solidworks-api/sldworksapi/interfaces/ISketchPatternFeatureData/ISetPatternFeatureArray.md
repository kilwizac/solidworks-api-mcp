---
type: method
interface: ISketchPatternFeatureData
member: ISetPatternFeatureArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, sketches]
---

# ISketchPatternFeatureData.ISetPatternFeatureArray

Sets the seed features for the sketch pattern feature.

## Signature

```csharp
void ISetPatternFeatureArray(System.Int32 FeatCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of seed features used to create this sketch pattern feature
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C+:: Pointer to an array of seed features
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ISketchPatternFeatureData.GetPatternFeatureCount`
- `ISketchPatternFeatureData.IGetPatternFeatureArray`
- `ISketchPatternFeatureData.PatternFeatureArray`
- `ISketchPatternFeatureData.BodyPattern`
