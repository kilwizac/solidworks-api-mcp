---
type: method
interface: IDimPatternFeatureData
member: AddInstanceAt
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
---

# IDimPatternFeatureData.AddInstanceAt

Adds a pattern instance to this variable pattern feature.

## Signature

```csharp
System.Boolean AddInstanceAt(System.Boolean IsSuppressed, System.Int32 Index)
```

## Parameters

- `IsSuppressed` (System.Boolean): True to suppress this pattern instance, false to not
- `Index` (System.Int32): 0-based index indicating where to add this pattern instance in the pattern table and pattern; -1 indicates to add this pattern instance to the end of the pattern table and pattern (see Remarks)

## Return Value

True if the pattern instance is added, false if not

## Remarks

Use IDimPatternFeatureData::GetInstanceCount to get the number of pattern instances.

By default, this pattern instance inherits the default values of the parent sketch or feature of the variable pattern feature. Use IDimPatternFeatureData::SetInstanceDimensionValue to modify this pattern instance's values.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Delete and Insert Instances in Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_CSharp.htm)
- [Delete and Insert Instances in Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_VBNET.htm)
- [Delete and Insert Instances in Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_and_Insert_Instances_in_Variable_Pattern_Feature_Example_VB.htm)

## See Also

- `IDimPatternFeatureData.DeleteInstanceAt`
