---
type: method
interface: IAssemblyDoc
member: DeleteSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [assemblies, core, selections, ui]
---

# IAssemblyDoc.DeleteSelections

Delete either the selected components of a subassembly or the subassembly of the selected component.

## Signature

```csharp
System.Boolean DeleteSelections(System.Int32 DeleteOptions)
```

## Parameters

- `DeleteOptions` (System.Int32): Type of selection to delete as defined in swAssemblyDeleteOptions_e

## Return Value

True if either the selected components of a subassembly are deleted or the subassembly of the selected component is deleted, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Delete Subassemblies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Subassemblies_Example_CSharp.htm)
- [Delete Subassemblies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Subassemblies_Example_VBNET.htm)
- [Delete Subassemblies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Subassemblies_Example_VB.htm)

## See Also

- `IModelDoc2.EditDelete`
- `IModelDocExtension.DeleteSelection2`
