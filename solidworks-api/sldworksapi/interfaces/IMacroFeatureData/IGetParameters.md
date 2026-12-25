---
type: method
interface: IMacroFeatureData
member: IGetParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMacroFeatureData.IGetParameters

Gets the user-defined parameters.

## Signature

```csharp
void IGetParameters(System.Int32 ParamCount, out System.String ParamNames, out System.Int32 ParamTypes, out System.String ParamValues)
```

## Parameters

- `ParamCount` (System.Int32): Number of user-defined parameters
- `ParamNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of parameter names of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `ParamTypes` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of parameter data types of size paramCount as defined in swMacroFeatureParamType_e

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `ParamValues` (System.String):

  - in-process, unmanaged C++: Pointer to an array of parameter values of size ParamCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IMacroFeatureData::GetParameterCount to determine the size of the arrays.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetDoubleByName`
- `IMacroFeatureData.GetIntegerByName`
- `IMacroFeatureData.GetParameters`
- `IMacroFeatureData.GetStringByName`
- `IMacroFeatureData.ISetParameters`
- `IMacroFeatureData.SetParameters`
- `IMacroFeatureData.SetStringByName`
