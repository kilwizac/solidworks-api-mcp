---
type: method
interface: ITablePatternFeatureData
member: ISetSkippedItemArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# ITablePatternFeatureData.ISetSkippedItemArray

Sets the skipped items in this table-driven pattern feature.

## Signature

```csharp
void ISetSkippedItemArray(System.Int32 Count, ref System.Int32 ArrayDataIn)
```

## Parameters

- `Count` (System.Int32): Number of skipped items
- `ArrayDataIn` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of skipped items

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITablePatternFeatureData.GetSkippedItemCount`
- `ITablePatternFeatureData.IGetSkippedItemArray`
- `ITablePatternFeatureData.SkippedItemArray`
