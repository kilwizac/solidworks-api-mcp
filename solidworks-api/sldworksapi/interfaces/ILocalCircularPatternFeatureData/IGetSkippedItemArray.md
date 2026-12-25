---
type: method
interface: ILocalCircularPatternFeatureData
member: IGetSkippedItemArray
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# ILocalCircularPatternFeatureData.IGetSkippedItemArray

Gets the list of skipped items in this circular component pattern feature.

## Signature

```csharp
System.Int32 IGetSkippedItemArray()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of long values that represent the skipped items in the pattern

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This is a 0-based array, so if you skipped the third feature and the fifth feature in the pattern, then:
- Array[0] = 3
- Array[1] = 5

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `ILocalCircularPatternFeatureData.GetSkippedItemCount`
- `ILocalCircularPatternFeatureData.ISetSkippedItemArray`
- `ILocalCircularPatternFeatureData.SkippedItemArray`
