---
type: method
interface: IModelDocExtension
member: GetCalloutVariableString
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, ui]
---

# IModelDocExtension.GetCalloutVariableString

Gets the string for the specified callout variable.

## Signature

```csharp
System.String GetCalloutVariableString(System.Int32 Variable)
```

## Parameters

- `Variable` (System.Int32): Callout variable as defined in swCalloutVariable_e

## Return Value

Callout variable string

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Create Advanced Hole (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VB.htm)
- [Create Advanced Hole (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VBNET.htm)
- [Create Advanced Hole (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_CSharp.htm)

## See Also

- `IAdvancedHoleElementData.CalloutString`
