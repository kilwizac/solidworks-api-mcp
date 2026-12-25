---
type: method
interface: IAssemblyDoc
member: ExitIsolate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ExitIsolate

Exits isolating the selected components and returns the assembly to its original display state.

## Signature

```csharp
System.Boolean ExitIsolate()
```

## Return Value

True if isolating the selected component exits and the assembly returns to its original display state, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Isolate Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_CSharp.htm)
- [Isolate Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_VBNET.htm)
- [Isolate Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_VB.htm)

## See Also

- `IAssemblyDoc.SaveIsolate`
- `IAssemblyDoc.SetIsolateVisibility`
