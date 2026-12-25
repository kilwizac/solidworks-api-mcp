---
type: property
interface: IEquationMgr
member: Equation
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
readonly: false
---

# IEquationMgr.Equation

Gets or sets the equation at the specified index.

## Signature

```csharp
System.String Equation(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): 0-based index of the equation

## Return Value

String containing the equation

## Remarks

The string set by this property must be formatted as if entered in the SOLIDWORKS Design user interface; that is, you must embed the names of the dimensions and global variables in double double quotes. To use the following examples to specify Equation, you must replace every double quote with double double quotes, and enclose the entire equation with double quotes.

Global variable assignment:

"B" = 2

Component equation:

"N_SPOKES@CirPattern1" = "BARLENGTH@Sketch2" /10

Dimension equation that uses the Visual Basic IIf function:

"D1@Extrude2" = (("D1@Extrude3">20, 15, 6))+5

Dimension equation that sets a dimension to the current value:

"D1@Extrude2" =

Dimension equation that modifies the right-hand side of an already existing dimension equation:

"D1@Extrude2" = 0.05

NOTE: To set an equation:
- directly to an assembly component's model, you must call IAssemblyDoc::EditPart2 before calling this method.
- for specific configurations in a model with multiple configurations, use IEquationMgr::SetEquationAndConfigurationOption.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Use IIf Function When Adding an Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_IIf_Function_When_Adding_an_Equation_Example_VB.htm)
- [Disable Equation (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Equation_Example_CSharp.htm)
- [Disable Equation (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Equation_Example_VBNET.htm)
- [Disable Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Disable_Equation_Example_VB.htm)
- [Get Equation Values (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_CSharp.htm)
- [Get Equation Values (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VBNET.htm)
- [Get Equation Values (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Equation_Values_Example_VB.htm)

## See Also

- `IEquationMgr.Add2`
- `IEquationMgr.Delete`
- `IEquationMgr.GetCount`
- `IEquationMgr.EvaluateAll`
- `IEquationMgr.Add3`
- `IEquationMgr.Disabled`
- `IEquationMgr.GetDisabledEquationCount`
- `IEquationMgr.GlobalVariable`
- `IEquationMgr.AutomaticSolveOrder`
- `IEquationMgr.AutomaticRebuild`
