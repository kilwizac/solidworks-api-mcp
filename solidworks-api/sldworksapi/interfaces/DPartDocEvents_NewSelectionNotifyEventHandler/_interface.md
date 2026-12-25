---
type: event
interface: DPartDocEvents_NewSelectionNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [parts, selections]
---

# DPartDocEvents_NewSelectionNotifyEventHandler

Post-notifies the user program when the selection list has changed.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_NewSelectionNotifyEventHandler()
```

## Remarks

This notification is generated when items are added, removed, or reordered in the selection list.

If developing a C++ application, use swPartNewSelectionNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
