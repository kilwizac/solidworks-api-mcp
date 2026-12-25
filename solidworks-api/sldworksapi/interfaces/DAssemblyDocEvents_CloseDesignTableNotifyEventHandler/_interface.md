---
type: event
interface: DAssemblyDocEvents_CloseDesignTableNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP4
categories: [assemblies]
---

# DAssemblyDocEvents_CloseDesignTableNotifyEventHandler

Pre-notifies your application that a design table that was being edited is about to be closed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_CloseDesignTableNotifyEventHandler(System.Object DesignTable)
```

## Parameters

- `DesignTable` (System.Object): Design table

## Remarks

The IAssemblyDoc event OpenDesignTableNotify post-notifies your application that a design table has just been opened for editing.

If developing a C++ application, use swAssemblyCloseDesignTableNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP4, Revision Number 15.4
