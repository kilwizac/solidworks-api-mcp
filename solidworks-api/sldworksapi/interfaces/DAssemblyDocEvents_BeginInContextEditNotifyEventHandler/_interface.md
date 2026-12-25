---
type: event
interface: DAssemblyDocEvents_BeginInContextEditNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_BeginInContextEditNotifyEventHandler

Notifies the application that the user is starting to edit an assembly component within the context of the assembly (inside the assembly document window).

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_BeginInContextEditNotifyEventHandler(System.Object docBeingEdited, System.Int32 DocType)
```

## Parameters

- `docBeingEdited` (System.Object): File name of the component document
- `DocType` (System.Int32): Type of component document as defined in swDocumentTypes_e

## Remarks

If developing a C++ application, use swAssemblyBeginInContextEditNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
