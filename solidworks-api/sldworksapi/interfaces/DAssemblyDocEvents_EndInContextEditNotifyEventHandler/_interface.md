---
type: event
interface: DAssemblyDocEvents_EndInContextEditNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_EndInContextEditNotifyEventHandler

Notifies the application that the user is done editing an assembly component within the context of the assembly (inside the assembly document window).

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_EndInContextEditNotifyEventHandler(System.Object docBeingEdited, System.Int32 DocType)
```

## Parameters

- `docBeingEdited` (System.Object): File name of the component document being edited
- `DocType` (System.Int32): Type of component document as defined in swDocumentTypes_e

## Remarks

If developing a C++ application, use swAssemblyEndInContextEditNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
