---
type: method
interface: IAssemblyDoc
member: InsertNewVirtualPart
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies, core, parts, ui]
---

# IAssemblyDoc.InsertNewVirtualPart

Creates a new part in the context of an assembly and saves the part internally in the assembly file as a virtual component.

## Signature

```csharp
System.Int32 InsertNewVirtualPart(System.Object FaceOrPlaneToSelect, out Component2 InsertedComponent)
```

## Parameters

- `FaceOrPlaneToSelect` (System.Object): Plane or planar face
- `InsertedComponent` (Component2): New part inserted as virtual component

## Return Value

Error as defined by swInsertNewPartErrorCode_e

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert New Virtual Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_VBNET.htm)
- [Insert New Virtual Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_VB.htm)
- [Insert New Virtual Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_CSharp.htm)
- [Insert New Instance of Virtual Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Instance_of_Virtual_Component_Example_VB.htm)
- [Insert New Instance of Virtual Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Instance_of_Virtual_Component_Example_VBNET.htm)
- [Insert New Instance of Virtual Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Instance_of_Virtual_Component_Example_CSharp.htm)

## See Also

- `IComponent2.IsVirtual`
- `IModelDocExtension.IsVirtualComponent3`
- `IAssemblyDoc.InsertNewVirtualAssembly`
- `IAssemblyDoc.InsertNewAssembly`
- `IComponent2.MakeVirtual`
