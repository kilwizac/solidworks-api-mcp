---
type: property
interface: IComponent2
member: IsVirtual
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [assemblies]
readonly: false
---

# IComponent2.IsVirtual

Gets whether this component is a virtual component.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Boolean IsVirtual {get; set;}
```

## Return Value

True if the component is a virtual component, false if not

## Remarks

When you create components in the context of an assembly, the software can save them inside the assembly file, and you can immediately begin modeling. Later, you can save the components to external files or delete them. Also, no In-Place mate is created, so you can position and constrain the component however you want.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Insert New Virtual Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_VBNET.htm)
- [Insert New Virtual Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_CSharp.htm)
- [Insert New Virtual Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_New_Virtual_Component_Example_VB.htm)

## See Also

- `IAssemblyDoc.InsertNewVirtualAssembly`
- `IAssemblyDoc.InsertNewAssembly`
- `IComponent2.SaveVirtualComponent`
- `IComponent2.MakeVirtual`
