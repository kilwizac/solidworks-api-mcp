---
type: interface
interface: ICalloutVariable
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# ICalloutVariable

Allows access to a hole callout.

## Remarks

These interfaces inherit from the ICalloutVariable interface:
- ICalloutAngleVariable
- ICalloutLengthVariable
- ICalloutStringVariable

## Availability

Listed as new in SOLIDWORKS 2016 SP0 by the release notes.

## Examples

- [Get and Set Hole Callout Variables (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_CSharp.htm)
- [Get and Set Hole Callout Variables (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VBNET.htm)
- [Get and Set Hole Callout Variables (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VB.htm)

## See Also

- `IDisplayDimension.IsHoleCallout`
- `IDrawingDoc.AddHoleCallout2`
- `IDrawingDoc.IAddHoleCallout2`

## Accessors

- `IDisplayDimension.GetHoleCalloutVariables`
