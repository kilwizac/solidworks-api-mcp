---
type: method
interface: ILinearPatternFeatureData
member: ISetSkippedItemArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
---

# ILinearPatternFeatureData.ISetSkippedItemArray

Sets the list of items skipped for this linear pattern feature.

## Signature

```csharp
void ISetSkippedItemArray(System.Int32 FeatCount, ref System.Int32 ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of instances to skip
- `ArrayDataIn` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of skipped instances of size FeatCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ILinearPatternFeatureData.GetSkippedItemCount`
- `ILinearPatternFeatureData.IGetSkippedItemArray`
- `ILinearPatternFeatureData.SkippedItemArray`
