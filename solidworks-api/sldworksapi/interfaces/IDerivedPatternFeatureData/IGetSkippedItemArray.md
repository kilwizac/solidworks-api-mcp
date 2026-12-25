---
type: method
interface: IDerivedPatternFeatureData
member: IGetSkippedItemArray
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
---

# IDerivedPatternFeatureData.IGetSkippedItemArray

Gets the list of skipped items for this derived pattern feature.

## Signature

```csharp
System.Int32 IGetSkippedItemArray()
```

## Return Value

- in-process, unmanaged C++:: Pointer to an array of longs of the items skipped

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `IDerivedPatternFeatureData.GetSkippedItemCount`
- `IDerivedPatternFeatureData.ISetSkippedItemArray`
- `IDerivedPatternFeatureData.SkippedItemArray`
