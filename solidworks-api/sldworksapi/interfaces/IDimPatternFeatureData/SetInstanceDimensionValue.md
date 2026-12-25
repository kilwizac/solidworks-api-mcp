---
type: method
interface: IDimPatternFeatureData
member: SetInstanceDimensionValue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions, features]
---

# IDimPatternFeatureData.SetInstanceDimensionValue

Sets a new value for the pattern dimension of the specified pattern instance in this variable pattern feature.

## Signature

```csharp
System.String SetInstanceDimensionValue(System.Int32 TableRowIndex, System.String ControlDimName, System.Double NewValue)
```

## Parameters

- `TableRowIndex` (System.Int32): Index of the pattern instance in the pattern table (see Remarks)
- `ControlDimName` (System.String): Name of the controlling dimension of the pattern instance (see Remarks)
- `NewValue` (System.Double): New value for the pattern dimension

## Return Value

| If a new value for the pattern dimension is... | Then Return Value is an... |
|---|---|
| Set | Empty string indicating success |
| Not set | Error string |

## Remarks

Use:
- IDimPatternFeatureData::GetTableRowIndex to get TableRowIndex.
- IDimPatternFeatureData::GetControllingDimensionName to get ControlDimName.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Delete and Insert Instances in Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_CSharp.htm)
- [Delete and Insert Instances in Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_VBNET.htm)
- [Delete and Insert Instances in Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_VB.htm)

## See Also

- `IDimPatternFeatureData.GetInstanceDimensionName`
