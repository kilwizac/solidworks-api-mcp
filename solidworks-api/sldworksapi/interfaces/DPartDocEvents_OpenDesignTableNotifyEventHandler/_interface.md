---
type: event
interface: DPartDocEvents_OpenDesignTableNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [file-io, parts]
---

# DPartDocEvents_OpenDesignTableNotifyEventHandler

Post-notifies your application that a design table has been opened for editing.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_OpenDesignTableNotifyEventHandler(System.Object DesignTable)
```

## Parameters

- `DesignTable` (System.Object): Design table

## Remarks

The IPartDoc event CloseDesignTableNotify pre-notifies your application that a design table that was opened for editing is about to be closed.

If developing a C++ application, use swPartOpenDesignTableNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
