---
type: method
interface: IEquationMgr
member: Delete
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IEquationMgr.Delete

Deletes the equation at the specified index.

## Signature

```csharp
System.Int32 Delete(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of the equation to delete

## Return Value

0 if the equation is deleted; -1 if there was an error

## Remarks

When you delete an equation, you are removing it from the list of relations. Thus, do not delete an equation while traversing the equations in a model, because SOLIDWORKS could crash.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Equation and Evalute All (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Equation_And_Evaluate_All_Example_CSharp.htm)
- [Add Equation and Evalute All (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Equation_And_Evaluate_All_Example_VBNET.htm)
- [Add Equation and Evalute All (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Equation_And_Evaluate_All_Example_VB.htm)

## See Also

- `IEquationMgr.Add2`
- `IEquationMgr.Add3`
- `IEquationMgr.GetCount`
- `IEquationMgr.Equation`
- `IEquationMgr.Disabled`
- `IEquationMgr.GetDisabledEquationCount`
