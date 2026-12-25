---
type: property
interface: IEquationMgr
member: Disabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents]
readonly: false
---

# IEquationMgr.Disabled

Gets or sets whether to disable the specified equation in the model.

## Signature

```csharp
System.Boolean Disabled(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): 0-based index of the equation

## Return Value

True to disable the specified equation, false to not

## Remarks

When you disable an equation, you are removing it from the list of relations. Thus, do not disable an equation while traversing the equations in a model, because SOLIDWORKS could crash.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Disable Equation (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Equation_Example_CSharp.htm)
- [Disable Equation (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Equation_Example_VBNET.htm)
- [Disable Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Equation_Example_VB.htm)

## See Also

- `IEquationMgr.Add2`
- `IEquationMgr.Add3`
- `IEquationMgr.Delete`
- `IEquationMgr.GetCount`
- `IEquationMgr.GetDisabledEquationCount`
- `IEquationMgr.Equation`
