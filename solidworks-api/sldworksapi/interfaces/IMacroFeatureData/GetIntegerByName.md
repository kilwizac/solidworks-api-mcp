---
type: method
interface: IMacroFeatureData
member: GetIntegerByName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.GetIntegerByName

Gets an integer value by parameter name.

## Signature

```csharp
void GetIntegerByName(System.String ParamName, out System.Int32 ParamValue)
```

## Parameters

- `ParamName` (System.String): Name of the parameter
- `ParamValue` (System.Int32): Integer value

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.ISetParameters`
- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.SetStringByName`
