---
type: method
interface: IComponent2
member: MakeVirtual2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [assemblies]
---

# IComponent2.MakeVirtual2

Makes this component and optionally its child components virtual by saving them in the current assembly.

## Signature

```csharp
System.Boolean MakeVirtual2(System.Boolean AlsoChildVirtual)
```

## Parameters

- `AlsoChildVirtual` (System.Boolean): True to make child components of this component virtual, false to keep the child components linked to external files

## Return Value

True if this component and optionally its child components are saved in an assembly, false if not

## Remarks

This method breaks the link to the external component file and optionally the links to any of its child component files. Existing references are ignored, and the component and optionally any of its child components are renamed.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Add Component and Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_CSharp.htm)
- [Add Component and Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VBNET.htm)
- [Add Component and Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Component_and_Mate_Example_VB.htm)

## See Also

- `IComponent2.IsVirtual`
- `IComponent2.SaveVirtualComponent`
- `IAssemblyDoc.InsertNewVirtualAssembly`
- `IAssemblyDoc.InsertNewVirtualPart`
- `IModelDocExtension.IsVirtualComponent3`
