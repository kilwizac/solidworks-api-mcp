---
type: property
interface: IComponent2
member: Solving
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: true
---

# IComponent2.Solving

Gets the Solve as option (rigid or flexible) of this component.

## Signature

```csharp
System.Int32 Solving {get;}
```

## Return Value

Solve as option as defined in swComponentSolvingOption_e

## Remarks

You can also use IAssemblyDoc::CompConfigProperties4 to set the Solve as state of a component.

This property only applies to subassembly components, not part components. If you try to get the Solve as option of a part component, this property returns -1.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Component State (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_State_Example_CSharp.htm)
- [Get Component State (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_State_Example_VBNET.htm)
- [Get Component State (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_State_Example_VB.htm)

## See Also

- `IAssemblyDoc.CompConfigProperties5`
