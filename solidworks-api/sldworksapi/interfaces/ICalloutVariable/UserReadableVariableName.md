---
type: property
interface: ICalloutVariable
member: UserReadableVariableName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions, ui]
readonly: true
---

# ICalloutVariable.UserReadableVariableName

Gets the name of the hole callout variable as it appears in the Dimension PropertyManager page in the Callout value drop-down list box.

## Signature

```csharp
System.String UserReadableVariableName {get;}
```

## Return Value

Name of the hole callout variable as it appears in the Dimension PropertyManager page in Callout value drop-down list box

## Remarks

Call ICalloutVariable::VariableName to get the name of the hole callout variable as it appears in the Dimension PropertyManager page in the Dimension Text box.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get and Set Hole Callout Variables (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_CSharp.htm)
- [Get and Set Hole Callout Variables (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VBNET.htm)
- [Get and Set Hole Callout Variables (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VB.htm)
