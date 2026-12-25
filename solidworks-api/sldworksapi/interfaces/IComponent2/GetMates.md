---
type: method
interface: IComponent2
member: GetMates
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies]
---

# IComponent2.GetMates

Gets the mates for this component.

## Signature

```csharp
System.Object GetMates()
```

## Return Value

Array of mates (either IMate2 objects or IMateInPlace objects)

## Remarks

This method eliminates iterating through the list of mates, which can adversely affect performance when the list of mates is long.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Mates (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_VBNET.htm)
- [Get Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_VB.htm)
- [Get Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_CSharp.htm)
