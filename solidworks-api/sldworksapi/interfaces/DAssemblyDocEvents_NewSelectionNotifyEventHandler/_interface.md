---
type: event
interface: DAssemblyDocEvents_NewSelectionNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, selections]
---

# DAssemblyDocEvents_NewSelectionNotifyEventHandler

Post-notifies the user program when the selection list has changed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_NewSelectionNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyNewSelectionNotify to register for this notification.

This notification is generated when items are added, removed, or reordered in the selection list.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
