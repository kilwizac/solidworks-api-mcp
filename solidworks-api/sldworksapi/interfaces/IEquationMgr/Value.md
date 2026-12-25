---
type: property
interface: IEquationMgr
member: Value
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
readonly: true
---

# IEquationMgr.Value

Gets the value of the equation at the specified index.

## Signature

```csharp
System.Double Value(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): 0-based index of the equation

## Return Value

Value or -1 if Index is out of range

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Use IIf Function When Adding an Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_IIf_Function_When_Adding_an_Equation_Example_VB.htm)
- [Get Equation Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_CSharp.htm)
- [Get Equation Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VBNET.htm)
- [Get Equation Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VB.htm)

## See Also

- `IEquationMgr.Status`
- `IEquationMgr.GetCount`
- `IEquationMgr.Equation`
- `IEquationMgr.GlobalVariable`
