---
type: method
interface: IDimPatternFeatureData
member: GetInstanceNameByIndex
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IDimPatternFeatureData.GetInstanceNameByIndex

Gets the name of the pattern instance at the specified index in the pattern table in this variable pattern feature.

## Signature

```csharp
System.String GetInstanceNameByIndex(System.Int32 TableRowIndex)
```

## Parameters

- `TableRowIndex` (System.Int32): 1-based index of the pattern instance in the pattern table (see Remarks)

## Return Value

Name of the pattern instance

## Remarks

Use IDimPatternFeatureData::GetInstanceCount to get TableRowIndex.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Insert Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_CSharp.htm)
- [Insert Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VBNET.htm)
- [Insert Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VB.htm)
