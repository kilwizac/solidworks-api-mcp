---
type: method
interface: IMacroFeatureData
member: SetParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.SetParameters

Sets the user-defined parameters.

## Signature

```csharp
void SetParameters(System.Object ParamNames, System.Object ParamTypes, System.Object ParamValues)
```

## Parameters

- `ParamNames` (System.Object): Array of parameter names
- `ParamTypes` (System.Object): Array parameter data types as defined in swMacroFeatureParamType_e
- `ParamValues` (System.Object): Array parameter values

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetStringByName`
