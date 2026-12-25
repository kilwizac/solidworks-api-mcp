---
type: method
interface: IAssemblyDoc
member: ReplaceComponents2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ReplaceComponents2

Replaces one or more selected components with another model.

## Signature

```csharp
System.Boolean ReplaceComponents2(System.String FileName, System.String ConfigName, System.Boolean ReplaceAllInstance, System.Int32 UseConfigChoice, System.Boolean ReAttachMates)
```

## Parameters

- `FileName` (System.String): Path and file name of the replacement component
- `ConfigName` (System.String): Name of a configuration in the replacement component; an empty string indicates the default configuration of the replacement component
- `ReplaceAllInstance` (System.Boolean): True to replace all instances of the selected components with the replacement component, false to not
- `UseConfigChoice` (System.Int32): Configuration to use as defined in swReplaceComponentsConfiguration_e
- `ReAttachMates` (System.Boolean): True to reattach existing mates to the replacement component, false to not

## Return Value

True if the selected components are replaced, false if not

## Remarks

You cannot replace a selected component with a component of the same name even if the components reside in different folders.

The component must be a top-level component. It cannot be a component of a sub-assembly. If your application needs to replace a component of a sub-assembly, then your application must open the sub-assembly and get the component from that assembly.

This method closes any component files when called in an assembly. If components were modified, then those modifications are not automatically saved. You must save any modifications before closing the files.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Replace Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Component_Example_CSharp.htm)
- [Replace Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Component_Example_VBNET.htm)
- [Replace Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Component_Example_VB.htm)

## See Also

- `IModelDoc2.ReloadOrReplace`
