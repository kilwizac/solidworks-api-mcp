---
type: method
interface: IDerivedPatternFeatureData
member: ISetSkippedItemArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# IDerivedPatternFeatureData.ISetSkippedItemArray

Sets the list of items to skip for this derived pattern feature.

## Signature

```csharp
void ISetSkippedItemArray(System.Int32 FeatCount, ref System.Int32 ArrayDataIn)
```

## Parameters

- `FeatCount` (System.Int32): Number of items to skip
- `ArrayDataIn` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of longs of the items to skip

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IDerivedPatternFeatureData.GetSkippedItemCount`
- `IDerivedPatternFeatureData.IGetSkippedItemArray`
- `IDerivedPatternFeatureData.SkippedItemArray`
