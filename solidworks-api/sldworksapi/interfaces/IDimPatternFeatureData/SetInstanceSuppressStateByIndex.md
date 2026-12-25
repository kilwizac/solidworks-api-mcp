---
type: method
interface: IDimPatternFeatureData
member: SetInstanceSuppressStateByIndex
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IDimPatternFeatureData.SetInstanceSuppressStateByIndex

Sets whether the pattern instance with the specified index in the pattern table is suppressed in this variable pattern feature.

## Signature

```csharp
System.String SetInstanceSuppressStateByIndex(System.Int32 TableRowIndex, System.Boolean SuppressState)
```

## Parameters

- `TableRowIndex` (System.Int32): Index of the pattern instance in the pattern table to suppress (see Remarks)
- `SuppressState` (System.Boolean): True to suppress the pattern instance, false to not

## Return Value

| If the pattern instance is... | Then Return Value is an... |
|---|---|
| Suppressed | Empty string indicating success |
| Not suppressed | Error string |

## Remarks

Use IDimPatternFeatureData::GetTableRowIndex to get TableRowIndex.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IDimPatternFeatureData.GetInstanceSuppressStateByIndex`
- `IDimPatternFeatureData.GetInstanceSuppressStateByName`
- `IDimPatternFeatureData.SetInstanceSuppressStateByName`
