---
type: method
interface: IEquationMgr
member: GetConfigurationOption
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [documents]
---

# IEquationMgr.GetConfigurationOption

Gets the configuration option for the equation at the specified index.

## Signature

```csharp
System.Int32 GetConfigurationOption(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of equation for which to get the configuration option

## Return Value

Configuration option as defined in swInConfigurationOpts_e

## Remarks

This method only works for documents created in SOLIDWORKS 2014 or later.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IEquationMgr.Add3`
- `IEquationMgr.IAdd3`
- `IEquationMgr.Equation`
