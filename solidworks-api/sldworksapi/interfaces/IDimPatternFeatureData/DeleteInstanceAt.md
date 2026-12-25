---
type: method
interface: IDimPatternFeatureData
member: DeleteInstanceAt
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
---

# IDimPatternFeatureData.DeleteInstanceAt

Deletes the specified pattern instance in this variable pattern feature.

## Signature

```csharp
System.Boolean DeleteInstanceAt(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index indicating where to delete this pattern instance in the pattern table and pattern; -1 indicates to delete this pattern instance at the end of the pattern table and pattern (see Remarks)

## Return Value

True if the pattern instance is deleted, false if not

## Remarks

Use IDimPatternFeatureData::GetInstanceCount to get the number of pattern instances.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Delete Instances and Dimensions in Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Instances_and_Dimensions_in_Variable_Pattern_Feature_Example_CSharp.htm)
- [Delete Instances and Dimensions in Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Instances_and_Dimensions_in_Variable_Pattern_Feature_Example_VBNET.htm)
- [Delete Instances and Dimensions in Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Instances_and_Dimensions_in_Variable_Pattern_Feature_Example_VB.htm)

## See Also

- `IDimPatternFeatureData.AddInstanceAt`
