---
type: event
interface: DPartDocEvents_CloseDesignTableNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [parts]
---

# DPartDocEvents_CloseDesignTableNotifyEventHandler

Pre-notifies your application that a design table that was opened for editing is about to be closed.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_CloseDesignTableNotifyEventHandler(System.Object DesignTable)
```

## Parameters

- `DesignTable` (System.Object): Design table

## Remarks

The IPartDoc event OpenDesignTableNotify post-notifies when a design table has been opened for editing.

If developing a C++ application, use swPartOpenDesignTableNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
