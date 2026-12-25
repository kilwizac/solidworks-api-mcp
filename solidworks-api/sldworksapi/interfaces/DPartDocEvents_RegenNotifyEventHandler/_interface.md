---
type: event
interface: DPartDocEvents_RegenNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_RegenNotifyEventHandler

Pre-notifies the user program when a part document is about to be rebuilt.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_RegenNotifyEventHandler()
```

## Remarks

You can also use IModelDoc2::GetUpdateStamp to determine when changes have taken place in this document.

Return S_FALSE to stop from proceeding with the action that caused the notification.

If developing a C++ application, use swPartRegenNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
