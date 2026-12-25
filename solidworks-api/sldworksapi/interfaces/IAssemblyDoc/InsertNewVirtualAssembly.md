---
type: method
interface: IAssemblyDoc
member: InsertNewVirtualAssembly
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.InsertNewVirtualAssembly

Creates a new assembly from this assembly and saves it internally as a virtual component.

## Signature

```csharp
System.Int32 InsertNewVirtualAssembly(out Component2 InsertedComponent)
```

## Parameters

- `InsertedComponent` (Component2): New assembly inserted as virtual component

## Return Value

Error code as defined by swInsertNewPartErrorCode_e

## Remarks

If nothing is pre-selected, this method inserts the virtual assembly into the main assembly. If a sub-assembly is pre-selected, it inserts the virtual assembly into the sub-assembly.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert New Virtual Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Assembly_Example_VB.htm)
- [Insert New Virtual Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Assembly_Example_VBNET.htm)
- [Insert New Virtual Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Assembly_Example_CSharp.htm)

## See Also

- `IAssemblyDoc.InsertNewVirtualPart`
- `IComponent2.IsVirtual`
- `IModelDocExtension.IsVirtualComponent3`
- `IAssemblyDoc.InsertNewAssembly`
- `IComponent2.MakeVirtual`
