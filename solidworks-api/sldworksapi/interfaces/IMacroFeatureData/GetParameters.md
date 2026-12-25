---
type: method
interface: IMacroFeatureData
member: GetParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.GetParameters

Gets the user-defined parameters.

## Signature

```csharp
void GetParameters(out System.Object ParamNames, out System.Object ParamTypes, out System.Object ParamValues)
```

## Parameters

- `ParamNames` (System.Object): Array of parameter names
- `ParamTypes` (System.Object): Array of parameter data types as defined in swMacroFeatureParamType_e
- `ParamValues` (System.Object): Array of the parameter values

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.ISetParameters`
- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetStringByName`
