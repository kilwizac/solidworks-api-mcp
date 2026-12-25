---
type: method
interface: IDimPatternFeatureData
member: GetInstanceSuppressStateByIndex
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IDimPatternFeatureData.GetInstanceSuppressStateByIndex

Gets whether the pattern instance at the specified index in the pattern table is suppressed in this variable pattern feature.

## Signature

```csharp
System.Boolean GetInstanceSuppressStateByIndex(System.Int32 TableRowIndex)
```

## Parameters

- `TableRowIndex` (System.Int32): Index of the pattern instance in the pattern table (see Remarks)

## Return Value

True if the pattern instance is suppressed, false if not

## Remarks

Use IDimPatternFeatureData::GetTableRowIndex to get TableRowIndex.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Insert Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_CSharp.htm)
- [Insert Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VBNET.htm)
- [Insert Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VB.htm)

## See Also

- `IDimPatternFeatureData.SetInstanceSuppressStateByIndex`
- `IDimPatternFeatureData.GetInstanceSuppressStateByName`
- `IDimPatternFeatureData.SetInstanceSuppressStateByName`
