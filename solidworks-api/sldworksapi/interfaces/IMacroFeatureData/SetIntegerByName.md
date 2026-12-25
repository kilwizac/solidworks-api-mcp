---
type: method
interface: IMacroFeatureData
member: SetIntegerByName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.SetIntegerByName

Sets an integer value by parameter name.

## Signature

```csharp
void SetIntegerByName(System.String ParamName, System.Int32 ParamValue)
```

## Parameters

- `ParamName` (System.String): Name of the parameter
- `ParamValue` (System.Int32): New integer value

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.ISetParameters`
- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.SetStringByName`
