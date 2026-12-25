---
type: interface
interface: ICalloutStringVariable
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# ICalloutStringVariable

Allows access to a string variable in a hole callout.

## Remarks

To access a CalloutStringVariable object:
1. Call IDisplayDimension::GetHoleCalloutVariables.
2. Iterate through the CalloutVariable objects returned by IDisplayDimension::GetHoleCalloutVariables and call ICalloutVariable::Type.

If the type of hole callout equals swCalloutVariableType_e.swCalloutVariable_String, then that object is a CalloutStringVariable object.

## Availability

Listed as new in SOLIDWORKS 2016 SP0 by the release notes.

## Examples

- [Get and Set Hole Callout Variables (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_CSharp.htm)
- [Get and Set Hole Callout Variables (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VBNET.htm)
- [Get and Set Hole Callout Variables (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VB.htm)

## See Also

- `ICalloutAngleVariable`
- `ICalloutLengthVariable`
