---
type: method
interface: IDimPatternFeatureData
member: GetControllingDimensionName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions, features]
---

# IDimPatternFeatureData.GetControllingDimensionName

Gets the name of the controlling dimension for the pattern instance at the specified index in this variable pattern feature.

## Signature

```csharp
System.String GetControllingDimensionName(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the controlling dimension pattern (see Remarks)

## Return Value

Name of the controlling dimension of the pattern instance

## Remarks

Use IDimPatternFeatureData::GetControllingDimensionCount to get the number of controlling dimensions.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Insert Variable Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_CSharp.htm)
- [Insert Variable Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VBNET.htm)
- [Insert Variable Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Advanced_Variable_Pattern_Feature_Example_VB.htm)
