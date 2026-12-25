---
type: method
interface: IDimension
member: GetSystemChamferValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP1
categories: [dimensions, documents]
---

# IDimension.GetSystemChamferValues

Gets the chamfer dimension values in system units.

## Signature

```csharp
System.Boolean GetSystemChamferValues(ref System.Double Length, ref System.Double Angle)
```

The help page gives `Angle` and `Length` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Length` (System.Double): Length of chamfer
- `Angle` (System.Double): Angle of chamfer

## Return Value

True if the dimension is a chamfer dimension, false if not

## Remarks

Unlike most other types of dimensions, the values returned for a chamfer dimension are not necessarily the values seen by the user in the displayed dimension text. The display dimension interprets these values and considers the type of chamfer display requested by the user and then creates an appropriate output string.

## Availability

SOLIDWORKS 2006 SP1, Revision Number 14.1

## Examples

- [Get Chamfer Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Dimension_Example_CSharp.htm)
- [Get Chamfer Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Dimension_Example_VBNET.htm)
- [Get Chamfer Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Chamfer_Dimension_Example_VB.htm)

## See Also

- `IDrawingDoc.AddChamferDim`
- `IDrawingDoc.IAddChamferDim`
