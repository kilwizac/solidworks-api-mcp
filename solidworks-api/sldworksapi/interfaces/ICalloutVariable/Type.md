---
type: property
interface: ICalloutVariable
member: Type
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: true
---

# ICalloutVariable.Type

Gets the type of general hole callout variable.

## Signature

```csharp
System.Int32 Type {get;}
```

## Return Value

Type of general hole callout variable as defined in swCalloutVariableType_e

## Remarks

Use ICalloutVariable::VariableType to get the type of specific callout variable.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get and Set Hole Callout Variables (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_CSharp.htm)
- [Get and Set Hole Callout Variables (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VBNET.htm)
- [Get and Set Hole Callout Variables (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Hole_Callout_Variables_Example_VB.htm)

## See Also

- `ICalloutAngleVariable`
- `ICalloutLengthVariable`
- `ICalloutStringVariable`
