---
type: method
interface: IEquationMgr
member: EvaluateAll
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IEquationMgr.EvaluateAll

Evaluates all equations.

## Signature

```csharp
System.Int32 EvaluateAll()
```

## Return Value

-1 for both success and failure

## Remarks

Use this method to solve all equations that were added by IEquationMgr::Add2 or IEquationMgr::Add3 where Solve is set to false.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Use IIf Function When Adding an Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_IIf_Function_When_Adding_an_Equation_Example_VB.htm)
- [Add Equation and Evaluate All (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Equation_And_Evaluate_All_Example_VB.htm)
- [Add Equation and Evaluate All (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Equation_And_Evaluate_All_Example_VBNET.htm)
- [Add Equation and Evaluate All (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Equation_And_Evaluate_All_Example_CSharp.htm)

## See Also

- `IEquationMgr.GetCount`
- `IEquationMgr.Equation`
- `IEquationMgr.Status`
