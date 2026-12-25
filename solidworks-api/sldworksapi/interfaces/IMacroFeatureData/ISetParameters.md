---
type: method
interface: IMacroFeatureData
member: ISetParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.ISetParameters

Sets the user-defined parameters.

## Signature

```csharp
void ISetParameters(System.Int32 ParamCount, ref System.String ParamNames, ref System.Int32 ParamTypes, ref System.String ParamValues)
```

## Parameters

- `ParamCount` (System.Int32): Number of parameters
- `ParamNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of parameter names of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `ParamTypes` (System.Int32):

  - in-process, unmanaged C++: Pointer to an arrayparameter data types of size ParamCount as defined in swMacroFeatureParamType_e

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `ParamValues` (System.String):

  - in-process, unmanaged C++: Pointer to an array parameter values of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameterCount`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.IGetParameters`
- `IMacroFeatureData.SetParameters`
- `IMacroFeatureData.SetDoubleByName`
- `IMacroFeatureData.SetIntegerByName`
- `IMacroFeatureData.SetStringByName`
