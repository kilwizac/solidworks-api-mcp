---
type: method
interface: IAssemblyDoc
member: SaveIsolate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, file-io, ui]
---

# IAssemblyDoc.SaveIsolate

Saves the display characteristics of the isolated components to a new display state.

## Signature

```csharp
System.Boolean SaveIsolate(System.String Name)
```

## Parameters

- `Name` (System.String): Name of the new display state to which to save the characteristics of the isolated components

## Return Value

True if a new display state of the characteristics of the isolated components is created, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Isolate Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_CSharp.htm)
- [Isolate Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_VBNET.htm)
- [Isolate Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Isolate_Component_Example_VB.htm)

## See Also

- `IAssemblyDoc.ExitIsolate`
- `IAssemblyDoc.SetIsolateVisibility`
