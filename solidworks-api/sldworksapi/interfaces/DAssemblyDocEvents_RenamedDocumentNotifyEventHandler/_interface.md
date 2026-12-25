---
type: event
interface: DAssemblyDocEvents_RenamedDocumentNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_RenamedDocumentNotifyEventHandler

Fired when saving an assembly document in which a renamed component file is referenced by other assembly documents.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_RenamedDocumentNotifyEventHandler(ref System.Object RenamedDocumentInterface)
```

## Parameters

- `RenamedDocumentInterface` (System.Object): RenamedDocumentReferences object

## Remarks

If developing a C++ application, use swAssemblyRenamedDocumentNotify to register for this notification.

| To... | Use... |
|---|---|
| Rename a component file | IModelDocExtension::RenameDocument |
| Get whether an assembly document has renamed components | IModelDocExtension::HasRenamedDocuments |

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Rename Component and Update References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_CSharp.htm)
- [Rename Component and Update References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VBNET.htm)
- [Rename Component and Update References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VB.htm)
