---
type: property
interface: IEquationMgr
member: AutomaticSolveOrder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP5
categories: [documents]
readonly: false
---

# IEquationMgr.AutomaticSolveOrder

Gets or sets whether to automatically sequence equations in an order determined by SOLIDWORKS to produce accurate results.

## Signature

```csharp
System.Boolean AutomaticSolveOrder {get; set;}
```

## Return Value

True to automatically sequence equations in an order determined by SOLIDWORKS to produce accurate results and to prevent changing the order in which equations are solved, false to solve equations in the order in which they appear in the equation's Ordered View and to allow changing the order in which equations are solved

## Availability

SOLIDWORKS 2012 SP5, Revision 20.5

## Examples

- [Automatically Solve Equations in Sequence (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Automatically_Solve_Equations_in_Sequence_Example_CSharp.htm)
- [Automatically Solve Equations in Sequence (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Automatically_Solve_Equations_in_Sequence_Example_VBNET.htm)
- [Automatically Solve Equations in Sequence (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Automatically_Solve_Equations_in_Sequence_Example_VB.htm)

## See Also

- `IEquationMgr.Equation`
