---
type: event
interface: DAssemblyDocEvents_DeleteSelectionPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, selections]
---

# DAssemblyDocEvents_DeleteSelectionPreNotifyEventHandler

Pre-notifies the user program when the selection is deleted.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DeleteSelectionPreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyDeleteSelectionPreNotify to register for this notification.

Returning S_false from your notification handler prevents deletion of the selected item.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
