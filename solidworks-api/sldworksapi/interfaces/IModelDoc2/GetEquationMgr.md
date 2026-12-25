---
type: method
interface: IModelDoc2
member: GetEquationMgr
returns: EquationMgr
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetEquationMgr

Gets the equation manager.

## Signature

```csharp
EquationMgr GetEquationMgr()
```

## Return Value

Equation manager

## Remarks

Use the equation manager to work with the existing equations in a model and modify a specific equation.

The IEquationMgr object is associated with the configuration that was active at the time it was acquired. If you change the active configuration while holding an IEquationMgr object reference, release it and reacquire it if it is needed.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Use IIf Function When Adding an Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_IIf_Function_When_Adding_an_Equation_Example_VB.htm)
- [Automatically Solve Equations in Sequence (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Automatically_Solve_Equations_in_Sequence_Example_CSharp.htm)
- [Automatically Solve Equations in Sequence (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Automatically_Solve_Equations_in_Sequence_Example_VBNET.htm)
- [Automatically Solve Equations in Sequence (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Automatically_Solve_Equations_in_Sequence_Example_VB.htm)
- [Get Equation Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_CSharp.htm)
- [Get Equation Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VBNET.htm)
- [Get Equation Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VB.htm)
