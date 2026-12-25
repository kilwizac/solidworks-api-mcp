---
type: method
interface: IMacroFeatureData
member: SetDoubleByName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.SetDoubleByName

Sets a double value by parameter name for the macro feature.

## Signature

```csharp
void SetDoubleByName(System.String ParamName, System.Double ParamValue)
```

## Parameters

- `ParamName` (System.String): Name of the parameter
- `ParamValue` (System.Double): New double value

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.ISetParameters`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetStringByName`
