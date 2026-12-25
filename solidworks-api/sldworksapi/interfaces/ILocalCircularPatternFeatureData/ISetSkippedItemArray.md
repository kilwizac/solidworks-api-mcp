---
type: method
interface: ILocalCircularPatternFeatureData
member: ISetSkippedItemArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# ILocalCircularPatternFeatureData.ISetSkippedItemArray

Sets the list of skipped items for this circular component pattern feature.

## Signature

```csharp
void ISetSkippedItemArray(System.Int32 FeatCount, ref System.Int32 ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of skipped items
- `ArrayDataIn` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of skipped items

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `ILocalCircularPatternFeatureData.GetSkippedItemCount`
- `ILocalCircularPatternFeatureData.IGetSkippedItemArray`
- `ILocalCircularPatternFeatureData.SkippedItemArray`
