---
type: method
interface: ICircularPatternFeatureData
member: ISetPatternFeatureArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ICircularPatternFeatureData.ISetPatternFeatureArray

Sets the seed features to use to create the circular pattern.

## Signature

```csharp
void ISetPatternFeatureArray(System.Int32 FeatCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of seed features to use to create this circular pattern
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of seed features to use to create the circular pattern

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ICircularPatternFeatureData.GetPatternFeatureCount`
- `ICircularPatternFeatureData.IGetPatternFeatureArray`
- `ICircularPatternFeatureData.PatternFeatureArray`
- `ICircularPatternFeatureData.BodyPattern`
