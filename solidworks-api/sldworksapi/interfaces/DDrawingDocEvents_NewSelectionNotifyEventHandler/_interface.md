---
type: event
interface: DDrawingDocEvents_NewSelectionNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings, selections]
---

# DDrawingDocEvents_NewSelectionNotifyEventHandler

Post-notifies the user program when the selection list has changed.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_NewSelectionNotifyEventHandler()
```

## Remarks

This notification is generated when items are added, removed, or reordered in the selection list.

If developing a C++ application, use swDrawingNewSelectionNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
