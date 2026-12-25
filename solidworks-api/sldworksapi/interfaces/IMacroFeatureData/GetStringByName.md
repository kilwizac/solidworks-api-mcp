---
type: method
interface: IMacroFeatureData
member: GetStringByName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.GetStringByName

Gets a string value by the name of the parameter for the macro feature.

## Signature

```csharp
void GetStringByName(System.String ParamName, out System.String ParamValue)
```

## Parameters

- `ParamName` (System.String): Name of the parameter
- `ParamValue` (System.String): String value

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetStringByName`
