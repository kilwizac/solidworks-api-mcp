---
type: property
interface: IEquationMgr
member: Status
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
readonly: true
---

# IEquationMgr.Status

Gets the status of the last equation that was executed.

## Signature

```csharp
System.Int32 Status {get;}
```

## Return Value

0-based index of the last equation to successfully execute; -1 if there was an error (see Remarks)

## Remarks

If you call an IEquationMgr method or property that takes the index of an equation as an argument (e.g., IEquationMgr::Value) and call IEquationMgr::Status, then the return value is:
- index of the equation if the call is successful.
- -1 if there is an error.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Equation Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_CSharp.htm)
- [Get Equation Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VBNET.htm)
- [Get Equation Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VB.htm)

## See Also

- `IEquationMgr.Add2`
- `IEquationMgr.ChangeSuppressionForAllConfigurations`
- `IEquationMgr.ChangeSuppressionForConfiguration`
- `IEquationMgr.Delete`
- `IEquationMgr.Equation`
- `IEquationMgr.EvaluateAll`
- `IEquationMgr.Add3`
- `IEquationMgr.GetCount`
