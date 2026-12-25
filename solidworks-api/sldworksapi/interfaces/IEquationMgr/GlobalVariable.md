---
type: property
interface: IEquationMgr
member: GlobalVariable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP4
categories: [documents]
readonly: true
---

# IEquationMgr.GlobalVariable

Gets whether the equation at the specified index is a global variable.

## Signature

```csharp
System.Boolean GlobalVariable(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): 0-based index of the equation

## Return Value

True if the equation at the specified index is a global variable, false if not

## Availability

SOLIDWORKS 2016 SP4, Revision Number 24.4

## Examples

- [Get Equation Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_CSharp.htm)
- [Get Equation Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VBNET.htm)
- [Get Equation Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VB.htm)

## See Also

- `IEquationMgr.GetCount`
- `IEquationMgr.Equation`
- `IEquationMgr.Value`
