---
type: method
interface: IDimPatternFeatureData
member: GetInstanceDimensionName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions, features]
---

# IDimPatternFeatureData.GetInstanceDimensionName

Gets the name of the pattern dimension for the pattern instance in this variable pattern feature.

## Signature

```csharp
System.String GetInstanceDimensionName(System.String InstanceName, System.String ControllingDimName)
```

## Parameters

- `InstanceName` (System.String): Name of the pattern instance (see Remarks)
- `ControllingDimName` (System.String): Controlling dimension of the pattern instance (see Remarks)

## Return Value

Name of the pattern dimension

## Remarks

| Use.. | To get... |
|---|---|
| IDimPatternFeatureData::GetInstanceNameByIndex | InstanceName |
| IDimPatternFeatureData::GetControllingDimensionName | ControllingDimName |

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Insert Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_CSharp.htm)
- [Insert Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VBNET.htm)
- [Insert Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VB.htm)

## See Also

- `IDimPatternFeatureData.SetInstanceDimensionValue`
